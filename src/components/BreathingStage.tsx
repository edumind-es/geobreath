/*
 * Copyright (C) 2024-2026 Luis Vilela Acuña <contacto@edumind.es>
 * Author: Luis Vilela Acuña
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    buildSchedule,
    easeBreath,
    geoBreathSequence,
    getPointAtLapFraction,
    getPolygonPoints,
    Phase,
    PhaseStep,
    stepAtTime,
} from "@/lib/geoLogic";

const STAGE_SIZE = 320;
const CENTER = STAGE_SIZE / 2;
const RADIUS = 118;

// Paleta de fase — Cinco Mundos en su variante noche (legible sobre oscuro, calmada)
const PHASE_COLOR: Record<Phase, string> = {
    I: "#6aa3bf", // mental — inspira (sereno)
    H: "#f2bc55", // social — aguanta (atención cálida)
    E: "#8cc26a", // emocional — exhala (soltar)
};

// Misma lógica de color en alto contraste: ≥12:1 sobre negro.
const PHASE_COLOR_CONTRASTE: Record<Phase, string> = {
    I: "#7fd8ff",
    H: "#ffe14d",
    E: "#b6ff8a",
};

/**
 * Símbolo de fase. La fase nunca se comunica solo con el color: flecha arriba
 * (inspira), flecha abajo (exhala) y dos barras (aguanta) la distinguen también
 * para quien no percibe los colores.
 */
function SimboloFase({ fase, x, y, tam, color }: { fase: Phase; x: number; y: number; tam: number; color: string }) {
    if (fase === "I") {
        return <path d={`M ${x} ${y - tam} L ${x + tam} ${y + tam * 0.7} L ${x - tam} ${y + tam * 0.7} Z`} fill={color} />;
    }
    if (fase === "E") {
        return <path d={`M ${x} ${y + tam} L ${x + tam} ${y - tam * 0.7} L ${x - tam} ${y - tam * 0.7} Z`} fill={color} />;
    }
    return (
        <g fill={color}>
            <rect x={x - tam * 0.85} y={y - tam * 0.85} width={tam * 0.6} height={tam * 1.7} />
            <rect x={x + tam * 0.25} y={y - tam * 0.85} width={tam * 0.6} height={tam * 1.7} />
        </g>
    );
}

// Respiración de escala del conjunto: se abre al inspirar, se recoge al exhalar
const PHASE_SCALE: Record<Phase, number> = { I: 1.06, H: 1.0, E: 0.93 };

// Nº de destellos que forman la estela tipo cometa detrás del punto guía
const TRAIL_STEPS = 6;
const TRAIL_GAP = 0.014; // fracción de vuelta entre destellos

// Tope de avance por frame (s). Evita el salto al volver de segundo plano.
const MAX_FRAME_DELTA = 0.25;

interface BreathingStageTranslations {
    inspire: string;
    exhale: string;
    hold: string;
}

interface BreathingStageProps {
    n: number;
    secPerPhase: number;
    isPlaying: boolean;
    onPhaseChange?: (phase: Phase) => void;
    onCycleComplete?: () => void;
    translations?: BreathingStageTranslations;
    // Patrón con tiempos por fase (opcional). Si se pasa, manda sobre n/secPerPhase.
    pattern?: PhaseStep[];
    /** Si se pasa, toda la escena es un botón que inicia o pausa la respiración. */
    onToggle?: () => void;
    /** Nombre accesible de ese botón («Empezar» / «Pausar»). */
    etiquetaToggle?: string;
    /** «pleno»: sin fondo ni marco propios, ocupa todo el hueco que le den. */
    variante?: "tarjeta" | "pleno";
    /** Ajustes de accesibilidad que afectan al dibujo. Todos opcionales. */
    altoContraste?: boolean;
    textoGrande?: boolean;
    avisoVisual?: boolean;
    cuentaSegundos?: boolean;
    menosMovimiento?: boolean;
}

export default function BreathingStage({
    n,
    secPerPhase,
    isPlaying,
    onPhaseChange,
    onCycleComplete,
    translations,
    pattern,
    onToggle,
    etiquetaToggle,
    variante = "tarjeta",
    altoContraste = false,
    textoGrande = false,
    avisoVisual = false,
    cuentaSegundos = false,
    menosMovimiento = false,
}: BreathingStageProps) {
    const validSides = typeof n === "number" && !Number.isNaN(n) && n >= 2 ? n : 3;
    const t = translations ?? { inspire: "Inspira", exhale: "Exhala", hold: "Aguanta" };

    // Pasos del ciclo: patrón con tiempos por fase, o ritmo uniforme (portada).
    const steps: PhaseStep[] =
        pattern && pattern.length >= 2
            ? pattern
            : geoBreathSequence(validSides).map((ph) => ({ phase: ph, seconds: secPerPhase }));
    const sides = steps.length;
    const isCircle = sides === 2;

    const [phase, setPhase] = useState<Phase>(() => steps[0]?.phase ?? "I");
    // Fracción global de la vuelta (0→1). De ella derivamos punto, estela y progreso.
    const [lapFraction, setLapFraction] = useState(0);
    const [reduceMotion, setReduceMotion] = useState(false);
    // Segundos que quedan del paso en curso (para la cuenta atrás opcional).
    const [restante, setRestante] = useState(() => Math.ceil(steps[0]?.seconds ?? 0));
    // Sube en cada cambio de paso: dispara el aviso visual.
    const [pulso, setPulso] = useState(0);

    const phaseRef = useRef<Phase>(steps[0]?.phase ?? "I");
    const indiceRef = useRef(0);
    const restanteRef = useRef(restante);
    const pauseOffsetRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    // Callbacks en refs: SessionRunner pasa una arrow inline a onPhaseChange y
    // los handlers de la portada se recrean en cada render. Sin esto, el efecto
    // del rAF se destruía y recreaba en cada cambio de fase.
    const onPhaseChangeRef = useRef(onPhaseChange);
    const onCycleCompleteRef = useRef(onCycleComplete);
    const patternRef = useRef(pattern);

    // Las refs se refrescan en un efecto, no durante el render: escribir en
    // `.current` mientras se renderiza no está permitido. Este efecto no lleva
    // lista de dependencias a propósito —corre tras cada render— y va antes que
    // el del bucle, así que cuando aquel arranca ya tiene los valores frescos.
    useEffect(() => {
        onPhaseChangeRef.current = onPhaseChange;
        onCycleCompleteRef.current = onCycleComplete;
        patternRef.current = pattern;
    });

    // El patrón llega como array nuevo en cada render. Comparamos por contenido
    // (fase + segundos) para no reiniciar la animación sin motivo.
    const patternKey =
        pattern && pattern.length >= 2 ? pattern.map((step) => `${step.phase}:${step.seconds}`).join("|") : "";

    // Respeto a la preferencia de movimiento reducido
    useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduceMotion(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    const points = getPolygonPoints(sides, CENTER, CENTER, RADIUS);

    // Camino de la figura (polígono o círculo) — empieza arriba, sentido horario
    const figurePath = isCircle
        ? `M ${CENTER},${CENTER - RADIUS} A ${RADIUS},${RADIUS} 0 1 1 ${CENTER},${CENTER + RADIUS} A ${RADIUS},${RADIUS} 0 1 1 ${CENTER},${CENTER - RADIUS}`
        : points.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ") + " Z";

    useEffect(() => {
        if (!isPlaying) {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
            onPhaseChangeRef.current?.(phaseRef.current);
            return;
        }

        // Reconstruye los pasos y los tiempos de inicio acumulados de cada fase
        const activePattern = patternRef.current;
        const activeSteps: PhaseStep[] =
            activePattern && activePattern.length >= 2
                ? activePattern
                : geoBreathSequence(validSides).map((ph) => ({ phase: ph, seconds: secPerPhase }));
        const sidesN = activeSteps.length;
        const schedule = buildSchedule(activeSteps);
        const total = schedule.total;
        if (total <= 0) return;

        let lastFrameTime = performance.now();
        let accumulated = pauseOffsetRef.current % total;

        const animate = (time: number) => {
            // Con la pestaña oculta o la pantalla apagada el rAF deja de emitir
            // frames. Al volver, el delta sería de minutos y el guía saltaría
            // varios ciclos de golpe. Lo acotamos: la respiración se queda donde
            // el usuario la dejó en vez de avanzar sin él.
            const deltaSeconds = Math.min((time - lastFrameTime) / 1000, MAX_FRAME_DELTA);
            lastFrameTime = time;
            accumulated += deltaSeconds;

            if (accumulated >= total) {
                accumulated %= total;
                onCycleCompleteRef.current?.();
            }

            // Paso activo según el tiempo acumulado y su progreso local (0→1)
            const { index: idx, phase: nextPhase, local } = stepAtTime(schedule, accumulated);

            if (phaseRef.current !== nextPhase) {
                phaseRef.current = nextPhase;
                setPhase(nextPhase);
                onPhaseChangeRef.current?.(nextPhase);
            }

            // Cambio de paso (aunque repita fase, como la doble inspiración del suspiro)
            if (indiceRef.current !== idx) {
                indiceRef.current = idx;
                setPulso((valor) => valor + 1);
            }

            // Cuenta atrás en segundos enteros: solo se repinta cuando cambia
            const quedan = Math.max(1, Math.ceil(activeSteps[idx].seconds * (1 - local)));
            if (restanteRef.current !== quedan) {
                restanteRef.current = quedan;
                setRestante(quedan);
            }

            // Avance suavizado por fase → la figura se dibuja «respirando»
            const eased = easeBreath(nextPhase, local);
            setLapFraction((idx + eased) / sidesN);

            pauseOffsetRef.current = accumulated;
            rafRef.current = requestAnimationFrame(animate);
        };

        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        };
        // patternKey representa el contenido de `pattern`; los callbacks viven en refs.
    }, [isPlaying, secPerPhase, validSides, patternKey]);

    const sinMovimiento = reduceMotion || menosMovimiento;
    const color = (altoContraste ? PHASE_COLOR_CONTRASTE : PHASE_COLOR)[phase];
    const currentLabel = phase === "I" ? t.inspire : phase === "E" ? t.exhale : t.hold;

    // Tinta y fondo según el contraste elegido
    const tinta = altoContraste ? "#ffffff" : "#f4f1e8";
    const fondo = altoContraste ? "#000000" : "#0c2227";
    const pista = altoContraste ? "rgba(255,255,255,0.6)" : "rgba(236,232,221,0.16)";

    const dot = getPointAtLapFraction(sides, lapFraction, CENTER, CENTER, RADIUS);

    // Destellos de la estela (posiciones ligeramente por detrás del punto guía)
    const trail = sinMovimiento
        ? []
        : Array.from({ length: TRAIL_STEPS }, (_, i) => {
              const gf = lapFraction - (i + 1) * TRAIL_GAP;
              if (gf <= 0) return null;
              return getPointAtLapFraction(sides, gf, CENTER, CENTER, RADIUS);
          }).filter((p): p is [number, number] => p !== null);

    // En reposo, si la escena es un botón, el centro invita a empezar.
    const enReposo = Boolean(onToggle) && !isPlaying;

    // Lectura central. El tamaño de la palabra se ajusta a su longitud para que
    // «Arnasa hartu» quepa igual que «Inspira».
    const radioDisco = textoGrande ? 0 : 58;
    const tamPalabra = Math.min(textoGrande ? 42 : 27, (textoGrande ? 200 : 104) / (Math.max(currentLabel.length, 1) * 0.58));
    const tamSimbolo = textoGrande ? 13 : 8;
    const ySimbolo = CENTER - (textoGrande ? 52 : cuentaSegundos ? 34 : 28);
    const yPalabra = CENTER + (textoGrande ? 12 : cuentaSegundos ? 6 : 16);
    const yCuenta = CENTER + (textoGrande ? 54 : 36);
    // Sin disco (texto grande), un halo del color del fondo mantiene legible el
    // texto aunque la figura pase por detrás.
    const halo = textoGrande
        ? ({ paintOrder: "stroke", stroke: fondo, strokeWidth: 7, strokeLinejoin: "round" } as const)
        : {};

    const escena = (
        <>
            {/* Aviso visual de cambio de fase: alternativa al sonido. Es un
                fundido suave (uno por fase, nunca más de uno por segundo). */}
            {avisoVisual && isPlaying && pulso > 0 ? (
                <motion.div
                    key={pulso}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    style={{ boxShadow: `inset 0 0 0 ${altoContraste ? 22 : 14}px ${color}` }}
                />
            ) : null}

            {/* A pantalla completa se recorta el margen del lienzo: la figura
                gana un 19 % de tamaño sin que la escala ni el punto se salgan. */}
            <svg
                viewBox={variante === "pleno" ? "26 26 268 268" : `0 0 ${STAGE_SIZE} ${STAGE_SIZE}`}
                className={
                    variante === "pleno"
                        ? "h-full w-full overflow-visible"
                        : "aspect-square w-full max-w-[min(100%,39rem,66vh)] overflow-visible"
                }
                role={onToggle ? undefined : "img"}
                aria-label={onToggle ? undefined : currentLabel}
                aria-hidden={onToggle ? true : undefined}
            >
                <defs>
                    <radialGradient id="geoVignette" cx="50%" cy="42%" r="60%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.14" />
                        <stop offset="70%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                    <filter id="geoGlow" x="-60%" y="-60%" width="220%" height="220%">
                        <feGaussianBlur stdDeviation="3.4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Halo de fase (en alto contraste se omite: resta nitidez) */}
                {altoContraste ? null : <circle cx={CENTER} cy={CENTER} r={RADIUS + 6} fill="url(#geoVignette)" />}

                {/* Figura que respira de escala */}
                <motion.g
                    animate={{ scale: sinMovimiento ? 1 : PHASE_SCALE[phase] }}
                    transition={{ duration: secPerPhase, ease: "easeInOut" }}
                    style={{ transformBox: "fill-box", transformOrigin: "center" }}
                >
                    {/* Pista base tenue */}
                    <path d={figurePath} fill="none" stroke={pista} strokeWidth={altoContraste ? 3 : 2} />

                    {/* Progreso: dibuja la figura conforme avanza la respiración */}
                    <path
                        d={figurePath}
                        fill="none"
                        stroke={color}
                        strokeWidth={altoContraste ? 8 : 4.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        pathLength={1}
                        style={{
                            strokeDasharray: 1,
                            strokeDashoffset: 1 - lapFraction,
                            transition: "stroke 0.6s ease",
                        }}
                        opacity={altoContraste ? 1 : 0.92}
                    />

                    {/* Vértices (el de inicio, destacado) */}
                    {!isCircle &&
                        points.map((p, index) => (
                            <circle
                                key={`${p[0]}-${p[1]}`}
                                cx={p[0]}
                                cy={p[1]}
                                r={(index === 0 ? 4.6 : 3.2) * (altoContraste ? 1.4 : 1)}
                                fill={index === 0 || altoContraste ? tinta : "rgba(236,232,221,0.5)"}
                            />
                        ))}

                    {/* Estela tipo cometa */}
                    {trail.map((p, i) => {
                        const k = 1 - i / TRAIL_STEPS;
                        return (
                            <circle
                                key={`trail-${i}`}
                                cx={p[0]}
                                cy={p[1]}
                                r={2 + k * 4.5}
                                fill={color}
                                opacity={0.06 + k * 0.28}
                            />
                        );
                    })}

                    {/* Punto guía */}
                    <circle
                        cx={dot[0]}
                        cy={dot[1]}
                        r={altoContraste ? 11.5 : 8.5}
                        fill={color}
                        filter={altoContraste ? undefined : "url(#geoGlow)"}
                        stroke={altoContraste ? "#000000" : undefined}
                        strokeWidth={altoContraste ? 2 : undefined}
                    />
                    <circle cx={dot[0]} cy={dot[1]} r={altoContraste ? 4.4 : 3.4} fill={altoContraste ? "#000000" : "#fbfaf6"} />
                </motion.g>

                {/* Lectura central (fuera de la escala para que el texto quede estable) */}
                {enReposo ? (
                    <>
                        <circle
                            cx={CENTER}
                            cy={CENTER}
                            r={textoGrande ? 64 : 50}
                            fill={altoContraste ? "#000000" : "rgba(8,20,23,0.72)"}
                            stroke={altoContraste ? "#ffffff" : "rgba(236,232,221,0.35)"}
                            strokeWidth={altoContraste ? 3 : 1.5}
                        />
                        {/* Triángulo de «empezar» */}
                        <path
                            d={`M ${CENTER - (textoGrande ? 16 : 12)} ${CENTER - (textoGrande ? 24 : 18)} L ${CENTER + (textoGrande ? 26 : 20)} ${CENTER} L ${CENTER - (textoGrande ? 16 : 12)} ${CENTER + (textoGrande ? 24 : 18)} Z`}
                            fill={tinta}
                        />
                    </>
                ) : (
                    <>
                        {radioDisco > 0 ? (
                            <circle
                                cx={CENTER}
                                cy={CENTER}
                                r={radioDisco}
                                fill={altoContraste ? "#000000" : "rgba(8,20,23,0.72)"}
                                stroke={altoContraste ? "#ffffff" : "rgba(236,232,221,0.12)"}
                                strokeWidth={altoContraste ? 2 : 1.2}
                            />
                        ) : null}
                        <SimboloFase fase={phase} x={CENTER} y={ySimbolo} tam={tamSimbolo} color={color} />
                        <text
                            x={CENTER}
                            y={yPalabra}
                            textAnchor="middle"
                            fill={tinta}
                            style={{ fontFamily: "var(--lm-display)", fontSize: `${tamPalabra}px`, fontWeight: 700, ...halo }}
                        >
                            {currentLabel}
                        </text>
                        {cuentaSegundos ? (
                            <text
                                x={CENTER}
                                y={yCuenta}
                                textAnchor="middle"
                                fill={color}
                                style={{ fontFamily: "var(--lm-mono)", fontSize: textoGrande ? "32px" : "19px", fontWeight: 600, ...halo }}
                            >
                                {restante}
                            </text>
                        ) : null}
                    </>
                )}
            </svg>
        </>
    );

    // «pleno»: el marco se ancla a su hueco (que debe ser `relative`) en vez de
    // medirse con porcentajes; así encaja también en navegadores antiguos.
    const clasesMarco =
        variante === "pleno"
            ? "absolute inset-0 flex items-center justify-center overflow-hidden p-3 sm:p-5"
            : "geo-stage relative flex h-full w-full items-center justify-center overflow-hidden rounded-[1.25rem] p-2 sm:p-6";

    // Con `onToggle`, la escena entera es el botón: el objetivo táctil más
    // grande posible, y el mismo gesto para quien usa ratón, dedo o teclado.
    if (onToggle) {
        return (
            <button
                type="button"
                onClick={onToggle}
                aria-label={etiquetaToggle}
                aria-pressed={isPlaying}
                data-lm-theme="noche"
                className={`${clasesMarco} cursor-pointer`}
                style={{ outlineOffset: -10 }}
            >
                {escena}
            </button>
        );
    }

    return (
        <div data-lm-theme="noche" className={clasesMarco}>
            {escena}
        </div>
    );
}
