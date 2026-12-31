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
import { Contrast, Feather, Image as ImageIcon, MessageSquare, Sun, Timer, Type, Vibrate, Volume2, VolumeX } from "lucide-react";
import type { BreathingSession } from "../hooks/useBreathingSession";
import ToggleControl from "./ToggleControl";

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
    return (
        <section className="rounded-2xl border border-rule bg-paper-2 p-4">
            <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-2">{titulo}</h3>
            <div className="grid gap-2">{children}</div>
        </section>
    );
}

// Accesibilidad universal: los apoyos se agrupan por necesidad (ver, oír,
// comprender, movimiento) y no por tecnología. Todos se pueden combinar y se
// guardan solo en este dispositivo.
export default function AccesibilidadPanel({ session }: { session: BreathingSession }) {
    const { t, accesibilidad, cambiarAccesibilidad, sound, vibe, tts, showPictos, setSound, setVibe, setTts, setShowPictos } = session;
    const estados = { on: t.toggleOn, off: t.toggleOff };

    return (
        <>
            <Grupo titulo={t.a11yVision}>
                <ToggleControl
                    active={accesibilidad.altoContraste}
                    activeIcon={<Contrast size={18} />}
                    label={t.highContrast}
                    description={t.highContrastDesc}
                    stateText={estados}
                    onClick={() => cambiarAccesibilidad("altoContraste", !accesibilidad.altoContraste)}
                />
                <ToggleControl
                    active={accesibilidad.textoGrande}
                    activeIcon={<Type size={18} />}
                    label={t.largeText}
                    description={t.largeTextDesc}
                    stateText={estados}
                    onClick={() => cambiarAccesibilidad("textoGrande", !accesibilidad.textoGrande)}
                />
                <ToggleControl
                    active={tts}
                    activeIcon={<MessageSquare size={18} />}
                    label={t.voice}
                    description={t.voiceDesc}
                    stateText={estados}
                    onClick={() => setTts((valor) => !valor)}
                />
            </Grupo>

            <Grupo titulo={t.a11yHearing}>
                <ToggleControl
                    active={accesibilidad.avisoVisual}
                    activeIcon={<Sun size={18} />}
                    label={t.visualCue}
                    description={t.visualCueDesc}
                    stateText={estados}
                    onClick={() => cambiarAccesibilidad("avisoVisual", !accesibilidad.avisoVisual)}
                />
                <ToggleControl
                    active={vibe}
                    activeIcon={<Vibrate size={18} />}
                    label={t.vibration}
                    description={t.vibrationDesc}
                    stateText={estados}
                    onClick={() => setVibe((valor) => !valor)}
                />
                <ToggleControl
                    active={sound}
                    activeIcon={<Volume2 size={18} />}
                    inactiveIcon={<VolumeX size={18} />}
                    label={t.sound}
                    description={t.soundDesc}
                    stateText={estados}
                    onClick={() => setSound((valor) => !valor)}
                />
            </Grupo>

            <Grupo titulo={t.a11yUnderstanding}>
                <ToggleControl
                    active={showPictos}
                    activeIcon={<ImageIcon size={18} />}
                    label={t.pictograms}
                    description={t.pictogramsDesc}
                    stateText={estados}
                    onClick={() => setShowPictos((valor) => !valor)}
                />
                <ToggleControl
                    active={accesibilidad.cuentaSegundos}
                    activeIcon={<Timer size={18} />}
                    label={t.countSeconds}
                    description={t.countSecondsDesc}
                    stateText={estados}
                    onClick={() => cambiarAccesibilidad("cuentaSegundos", !accesibilidad.cuentaSegundos)}
                />
            </Grupo>

            <Grupo titulo={t.a11yMotion}>
                <ToggleControl
                    active={accesibilidad.menosMovimiento}
                    activeIcon={<Feather size={18} />}
                    label={t.lessMotion}
                    description={t.lessMotionDesc}
                    stateText={estados}
                    onClick={() => cambiarAccesibilidad("menosMovimiento", !accesibilidad.menosMovimiento)}
                />
            </Grupo>

            <p className="px-1 text-sm leading-6 text-ink-2">{t.a11yAlways}</p>
            <p className="px-1 text-sm leading-6 text-ink-2">{t.storedLocally}</p>
        </>
    );
}
