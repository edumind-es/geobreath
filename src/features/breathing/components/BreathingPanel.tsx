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

import Image from "next/image";
import { Accessibility, ChevronUp, HelpCircle, Settings } from "lucide-react";
import BreathingStage from "@/components/BreathingStage";
import { formatTime } from "../lib/breathing";
import type { BreathingSession } from "../hooks/useBreathingSession";

interface BreathingPanelProps {
    session: BreathingSession;
}

// Pantalla única: la figura lo ocupa todo y es el único control para respirar.
// En reposo la acompañan una barra mínima arriba (accesibilidad, ayuda,
// ajustes) y una etiqueta abajo (qué respiración está elegida). Al empezar,
// ambas desaparecen y solo queda la figura.
export default function BreathingPanel({ session }: BreathingPanelProps) {
    const {
        t,
        embedded,
        panelForzado,
        isPlaying,
        seconds,
        pattern,
        ladosEfectivos,
        activePhaseLabel,
        activePictogram,
        showPictos,
        accesibilidad,
        sessionTime,
        cycles,
        objetivoRondas,
        nombreRespiracion,
        tiemposRespiracion,
        togglePlaying,
        setPanelAbierto,
        setShowFaq,
        handleCycle,
        setCurrentPhase,
    } = session;

    // Empotrado en la pizarra, los ajustes solo se ofrecen si se pidió `panel=1`.
    const conAjustes = !embedded || panelForzado;
    const rondasHechas = objetivoRondas !== null && cycles >= objetivoRondas;

    // Las barras conservan su hueco al ocultarse: así la figura no salta.
    const barra = `relative z-20 transition-opacity duration-500 ${isPlaying ? "pointer-events-none opacity-0" : "opacity-100"}`;

    // Con rondas fijadas (un programa, o el modo aula) se enseña el avance.
    const cuentaCiclos = objetivoRondas !== null ? `${cycles}/${objetivoRondas}` : `${cycles}`;
    // «1 ciclo», pero «0 ciclos», «2 ciclos» y «1/3 ciclos».
    const palabraCiclos = objetivoRondas === null && cycles === 1 ? t.cycleSingular : t.cycles.toLowerCase();
    const resumen =
        sessionTime > 0
            ? `${rondasHechas ? `${t.roundsDone} · ` : ""}${formatTime(sessionTime)} · ${cuentaCiclos} ${palabraCiclos}`
            : t.tapToStart;

    // «Coherencia 5-5» ya dice sus tiempos: no se repiten al lado.
    const tiemposVisibles = nombreRespiracion.includes(tiemposRespiracion) ? "" : tiemposRespiracion;

    return (
        <section
            data-lm-theme="noche"
            className={`geo-stage flex flex-col ${isPlaying ? "fixed inset-0 z-40" : "geo-stage--reposo relative"}`}
        >
            {/* Barra superior */}
            <div className={`${barra} flex items-center justify-between gap-3 px-4 py-3`} inert={isPlaying}>
                <h1 className="geo-texto font-display text-xl font-bold tracking-tight">GeoBreath</h1>
                <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setPanelAbierto("accesibilidad")} className="geo-boton-escena" aria-label={t.accessibility} title={t.accessibility}>
                        <Accessibility size={20} aria-hidden="true" />
                        <span className="hidden sm:inline">{t.accessibility}</span>
                    </button>
                    <button type="button" onClick={() => setShowFaq(true)} className="geo-boton-escena" aria-label={t.help} title={t.help}>
                        <HelpCircle size={20} aria-hidden="true" />
                    </button>
                    {conAjustes ? (
                        <button type="button" onClick={() => setPanelAbierto("ajustes")} className="geo-boton-escena" aria-label={t.settings} title={t.settings}>
                            <Settings size={20} aria-hidden="true" />
                        </button>
                    ) : null}
                </div>
            </div>

            {/* La figura: ocupa todo el espacio y es el botón de empezar/pausar */}
            <div className="relative min-h-0 flex-1">
                <BreathingStage
                    key={ladosEfectivos}
                    variante="pleno"
                    n={ladosEfectivos}
                    secPerPhase={seconds}
                    pattern={pattern}
                    isPlaying={isPlaying}
                    onToggle={togglePlaying}
                    etiquetaToggle={isPlaying ? t.pause : t.start}
                    onCycleComplete={handleCycle}
                    onPhaseChange={setCurrentPhase}
                    translations={{ inspire: t.inspire, exhale: t.exhale, hold: t.hold }}
                    altoContraste={accesibilidad.altoContraste}
                    textoGrande={accesibilidad.textoGrande}
                    avisoVisual={accesibilidad.avisoVisual}
                    cuentaSegundos={accesibilidad.cuentaSegundos}
                    menosMovimiento={accesibilidad.menosMovimiento}
                />

                {/* Pictograma de la fase (apoyo de comprensión, opcional) */}
                {showPictos ? (
                    <div className="geo-picto pointer-events-none absolute bottom-2 left-3 z-10 rounded-xl p-2">
                        <Image src={activePictogram} alt="" width={96} height={96} className="h-20 w-20 object-contain" aria-hidden="true" />
                    </div>
                ) : null}
            </div>

            {/* Barra inferior: resumen y respiración elegida */}
            <div className={`${barra} flex flex-col items-center gap-2 px-4 pb-5 pt-1`} inert={isPlaying}>
                <p className="geo-texto-2 text-center text-sm">{resumen}</p>
                {conAjustes ? (
                    <button
                        type="button"
                        onClick={() => setPanelAbierto("respiracion")}
                        className="geo-boton-escena"
                        aria-label={`${t.changeBreathing}: ${nombreRespiracion}${tiemposVisibles ? `, ${tiemposVisibles}` : ""}`}
                    >
                        <span>{nombreRespiracion}</span>
                        {tiemposVisibles ? <span className="font-mono text-[0.85em] opacity-90">{tiemposVisibles}</span> : null}
                        <ChevronUp size={18} aria-hidden="true" />
                    </button>
                ) : (
                    <p className="geo-texto text-sm font-semibold">
                        {nombreRespiracion}
                        {tiemposVisibles ? <span className="font-mono"> · {tiemposVisibles}</span> : null}
                    </p>
                )}
            </div>

            {/* Anuncio de fase para lectores de pantalla: sin esto, quien no ve
                la figura no sabe cuándo inspirar. */}
            <p className="sr-only" role="status" aria-live="polite">
                {isPlaying ? activePhaseLabel : ""}
            </p>
        </section>
    );
}
