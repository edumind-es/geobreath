/*
 * Copyright (C) 2024-2026 Luis Vilela Acuña <contacto@edumind.es>
 * Author: Luis Vilela Acuña
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */

"use client";

import type { ReactNode } from "react";
import { Circle, Hexagon, Pentagon, Plus, Square, Triangle } from "lucide-react";
import { PATRONES_GUIA } from "../lib/patrones";
import { minutosPrograma, PROGRAMAS } from "../lib/programas";
import type { BreathingSession } from "../hooks/useBreathingSession";

// La figura que dibujará el escenario: un lado por paso del ciclo.
function IconoFigura({ pasos }: { pasos: number }) {
    if (pasos <= 2) return <Circle size={20} aria-hidden="true" />;
    if (pasos === 3) return <Triangle size={20} aria-hidden="true" />;
    if (pasos === 4) return <Square size={20} aria-hidden="true" />;
    if (pasos === 5) return <Pentagon size={20} aria-hidden="true" />;
    return <Hexagon size={20} aria-hidden="true" />;
}

interface FilaProps {
    pasos: number;
    titulo: string;
    detalle?: string;
    dato: string;
    activa: boolean;
    onClick: () => void;
}

function Fila({ pasos, titulo, detalle, dato, activa, onClick }: FilaProps) {
    return (
        <li>
            <button
                type="button"
                onClick={onClick}
                aria-pressed={activa}
                className={`flex w-full items-center gap-3 rounded-lg border px-3 py-3 text-left transition-colors ${
                    activa ? "border-mental/60 bg-mental/10 text-ink" : "border-rule bg-paper text-ink hover:border-ink-3"
                }`}
            >
                <span className={`shrink-0 ${activa ? "text-mental-deep" : "text-ink-2"}`}>
                    <IconoFigura pasos={pasos} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-display text-base font-semibold leading-tight">{titulo}</span>
                    {detalle ? <span className="mt-1 text-xs leading-5 text-ink-2">{detalle}</span> : null}
                </span>
                <span className="shrink-0 text-right font-mono text-xs font-semibold text-ink-2">{dato}</span>
            </button>
        </li>
    );
}

function Seccion({ titulo, ayuda, children }: { titulo: string; ayuda?: string; children: ReactNode }) {
    return (
        <section className="rounded-2xl border border-rule bg-paper-2 p-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2">{titulo}</h3>
            {ayuda ? <p className="mt-1 text-xs leading-5 text-ink-2">{ayuda}</p> : null}
            <ul className="mt-3 grid gap-2">{children}</ul>
        </section>
    );
}

// «Elegir respiración»: el único sitio donde se decide qué se respira.
// Respiraciones (sin límite), programas (con duración) y las propias. Elegir
// una cierra el panel y devuelve a la figura, lista para empezar.
export default function SelectorRespiracion({ session }: { session: BreathingSession }) {
    const {
        t,
        lang,
        guiaActivaId,
        programaActivoId,
        patronesGuardados,
        formatearTiempos,
        aplicarPatronGuia,
        aplicarPrograma,
        aplicarPatron,
        setPanelAbierto,
    } = session;

    const elegir = (aplicar: () => void) => {
        aplicar();
        setPanelAbierto(null);
    };

    return (
        <>
            <Seccion titulo={t.breathings} ayuda={t.breathingsDesc}>
                {PATRONES_GUIA.map((guia) => {
                    const nombre = t[guia.nombreKey];
                    const tiempos = formatearTiempos(guia.pasos);
                    return (
                        <Fila
                            key={guia.id}
                            pasos={guia.pasos.length}
                            titulo={nombre}
                            detalle={t[guia.descKey]}
                            dato={nombre.includes(tiempos) ? "" : tiempos}
                            activa={guiaActivaId === guia.id}
                            onClick={() => elegir(() => aplicarPatronGuia(guia.id))}
                        />
                    );
                })}
            </Seccion>

            <Seccion titulo={t.programs} ayuda={t.programsDesc}>
                {PROGRAMAS.map((programa) => (
                    <Fila
                        key={programa.id}
                        pasos={programa.pasos.length}
                        titulo={programa.textos[lang].titulo}
                        detalle={`${programa.textos[lang].resumen} ${formatearTiempos(programa.pasos)} · ${programa.rondas} ${t.roundsShort}`}
                        dato={`${minutosPrograma(programa)} ${t.minutesShort}`}
                        activa={programaActivoId === programa.id}
                        onClick={() => elegir(() => aplicarPrograma(programa.id))}
                    />
                ))}
            </Seccion>

            {patronesGuardados.length > 0 ? (
                <Seccion titulo={t.myPatterns}>
                    {patronesGuardados.map((patron) => (
                        <Fila
                            key={patron.id}
                            pasos={patron.pasos.length}
                            titulo={patron.nombre}
                            dato={formatearTiempos(patron.pasos)}
                            activa={false}
                            onClick={() => elegir(() => aplicarPatron(patron.id))}
                        />
                    ))}
                </Seccion>
            ) : null}

            {/* Lo que no está en la lista se construye en Ajustes */}
            <button
                type="button"
                onClick={() => setPanelAbierto("ajustes")}
                className="flex w-full items-center gap-3 rounded-2xl border border-dashed border-ink-3 bg-paper px-4 py-4 text-left transition-colors hover:border-ink"
            >
                <Plus size={20} className="shrink-0 text-ink-2" aria-hidden="true" />
                <span className="flex min-w-0 flex-col">
                    <span className="font-display text-base font-semibold text-ink">{t.createMine}</span>
                    <span className="mt-1 text-xs leading-5 text-ink-2">{t.createMineDesc}</span>
                </span>
            </button>
        </>
    );
}
