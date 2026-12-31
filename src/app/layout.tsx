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

import "../styles/lamina-v1.css";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import EDUmindFooter from "../components/EDUmindFooter";
import PWARegister from "../components/PWARegister";

// Fuentes del sistema «lámina» EDUmind (cargadas por next/font, sin dependencias)
const display = Bricolage_Grotesque({
    subsets: ["latin"],
    variable: "--f-display",
    display: "swap",
});

const body = Poppins({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--f-body",
    display: "swap",
});

const mono = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--f-mono",
    display: "swap",
});

export const viewport: Viewport = {
    themeColor: "#e9e6dd",
};

export const metadata: Metadata = {
    metadataBase: new URL("https://breath.edumind.es"),
    applicationName: "GeoBreath",
    title: {
        default: "GeoBreath | Respiración geométrica guiada",
        template: "%s | GeoBreath",
    },
    description: "App de respiración guiada con secuencias geométricas, enfoque visual y apoyos sensoriales opcionales. Sin cuenta ni analítica.",
    keywords: ["respiración guiada", "mindfulness", "focus", "geo breathing", "educación emocional", "EDUmind"],
    manifest: "/manifest.json",
    appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "GeoBreath",
    },
    icons: {
        icon: "/logo_geobreath.png",
        apple: "/logo_geobreath.png",
    },
    openGraph: {
        title: "GeoBreath",
        description: "Respiración geométrica guiada para sesiones cortas de foco y regulación.",
        url: "https://breath.edumind.es",
        siteName: "GeoBreath",
        locale: "es_ES",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={`${display.variable} ${body.variable} ${mono.variable}`}>
            {/* Las variables de next/font van en <html>: las --lm-* y --font-* se calculan en :root */}
            <body>
                {/* Identidad Sistema Lámina (nivel 1): barra de mundos EDUmind */}
                <div className="lm-plate-top lm-plate-top--compact" aria-hidden="true">
                    <i /><i /><i /><i /><i />
                </div>
                {children}
                <PWARegister />
                <EDUmindFooter
                    appName="GeoBreath"
                    version="2.1.3"
                    versionStage="Stable"
                    feedbackUrl="https://github.com/edumind-es/geobreath/issues"
                    homeHref="/"
                    locale="es"
                    hideNavigation
                />
            </body>
        </html>
    );
}
