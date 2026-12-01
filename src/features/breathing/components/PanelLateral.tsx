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

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { X } from "lucide-react";

interface PanelLateralProps {
    titulo: string;
    etiquetaCerrar: string;
    onClose: () => void;
    children: ReactNode;
}

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

// Panel que se abre sobre el escenario (Ajustes, Accesibilidad). El escenario
// queda siempre debajo, intacto: al cerrar se vuelve a la figura.
export default function PanelLateral({ titulo, etiquetaCerrar, onClose, children }: PanelLateralProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const cerrarRef = useRef<HTMLButtonElement>(null);

    // Al abrir, el foco entra en el panel; al cerrar, vuelve a quien lo abrió.
    useEffect(() => {
        const anterior = document.activeElement as HTMLElement | null;
        cerrarRef.current?.focus();
        return () => {
            anterior?.focus?.();
        };
    }, []);

    // El tabulador no se escapa del panel mientras está abierto.
    const atraparFoco = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "Tab") return;
        const enfocables = panelRef.current?.querySelectorAll<HTMLElement>(ENFOCABLES);
        if (!enfocables || enfocables.length === 0) return;
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];
        if (event.shiftKey && document.activeElement === primero) {
            event.preventDefault();
            ultimo.focus();
        } else if (!event.shiftKey && document.activeElement === ultimo) {
            event.preventDefault();
            primero.focus();
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex justify-end bg-ink/50" role="presentation" onClick={onClose}>
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="panel-lateral-titulo"
                onKeyDown={atraparFoco}
                onClick={(event) => event.stopPropagation()}
                className="flex h-full w-full max-w-[27rem] flex-col border-l-2 border-rule-strong bg-paper"
            >
                <div className="flex items-center justify-between gap-4 border-b-2 border-rule-strong px-5 py-4">
                    <h2 id="panel-lateral-titulo" className="font-display text-2xl font-bold tracking-tight text-ink">
                        {titulo}
                    </h2>
                    <button ref={cerrarRef} type="button" onClick={onClose} className="lm-btn-ghost h-11 w-11 !p-0" aria-label={etiquetaCerrar}>
                        <X size={20} />
                    </button>
                </div>
                <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">{children}</div>
            </div>
        </div>
    );
}
