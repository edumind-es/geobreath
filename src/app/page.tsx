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

import { useBreathingSession } from "@/features/breathing/hooks/useBreathingSession";
import BreathingPanel from "@/features/breathing/components/BreathingPanel";
import PanelLateral from "@/features/breathing/components/PanelLateral";
import AccesibilidadPanel from "@/features/breathing/components/AccesibilidadPanel";
import BrandCard from "@/features/breathing/components/BrandCard";
import ControlsPanel from "@/features/breathing/components/ControlsPanel";
import SelectorRespiracion from "@/features/breathing/components/SelectorRespiracion";
import FaqDialog from "@/features/breathing/components/FaqDialog";

// La portada es la figura y nada más. Ajustes, accesibilidad y ayuda se abren
// por encima cuando se piden y desaparecen al cerrarse.
export default function Home() {
    const session = useBreathingSession();
    const { panelAbierto, showFaq, t, setPanelAbierto, setShowFaq } = session;
    const cerrarPanel = () => setPanelAbierto(null);

    return (
        <main>
            <BreathingPanel session={session} />

            {panelAbierto === "accesibilidad" ? (
                <PanelLateral titulo={t.accessibility} etiquetaCerrar={t.close} onClose={cerrarPanel}>
                    <AccesibilidadPanel session={session} />
                </PanelLateral>
            ) : null}

            {panelAbierto === "respiracion" ? (
                <PanelLateral titulo={t.chooseBreathing} etiquetaCerrar={t.close} onClose={cerrarPanel}>
                    <SelectorRespiracion session={session} />
                </PanelLateral>
            ) : null}

            {panelAbierto === "ajustes" ? (
                <PanelLateral titulo={t.settings} etiquetaCerrar={t.close} onClose={cerrarPanel}>
                    <ControlsPanel session={session} />
                    <BrandCard session={session} />
                </PanelLateral>
            ) : null}

            {showFaq ? <FaqDialog t={t} onClose={() => setShowFaq(false)} /> : null}
        </main>
    );
}
