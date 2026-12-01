/*
 * Copyright (C) 2024-2026 Luis Vilela Acuña <contacto@edumind.es>
 * Author: Luis Vilela Acuña
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */

/**
 * Programas: una respiración con duración fijada.
 *
 * Un programa no es más que un ciclo (`pasos`) y un número de rondas tras el
 * que la sesión se detiene sola. Vivían en la antigua zona con cuenta; desde
 * que GeoBreath no tiene registro, están en la portada para todo el mundo y no
 * guardan nada en ningún servidor.
 *
 * Qué estudio respalda cada uno, y con qué límites, está en EVIDENCIA.md. Los
 * tiempos van en la rejilla de medio segundo del editor, así que un programa
 * elegido se puede retocar como cualquier otra respiración.
 */

import type { PhaseStep } from "@/lib/geoLogic";
import type { Language } from "@/lib/i18n";
import { duracionCiclo } from "./patrones";

export interface TextoPrograma {
    titulo: string;
    resumen: string;
}

export interface Programa {
    id: string;
    pasos: PhaseStep[];
    /** Rondas tras las que la sesión se detiene sola. */
    rondas: number;
    textos: Record<Language, TextoPrograma>;
}

/** Duración aproximada en minutos, redondeada (lo que se enseña en la lista). */
export function minutosPrograma(programa: Programa): number {
    return Math.max(1, Math.round((duracionCiclo(programa.pasos) * programa.rondas) / 60));
}

const CINCO_CINCO: PhaseStep[] = [
    { phase: "I", seconds: 5 },
    { phase: "E", seconds: 5 },
];

export const PROGRAMAS: Programa[] = [
    {
        // Laborde et al. (2022) y You et al. (2021): seis por minuto, 5 min.
        id: "coherencia-cardiaca",
        pasos: CINCO_CINCO,
        rondas: 30,
        textos: {
            es: { titulo: "Coherencia cardíaca", resumen: "Seis respiraciones por minuto para equilibrar el sistema nervioso." },
            gl: { titulo: "Coherencia cardíaca", resumen: "Seis respiracións por minuto para equilibrar o sistema nervioso." },
            cat: { titulo: "Coherència cardíaca", resumen: "Sis respiracions per minut per equilibrar el sistema nerviós." },
            eu: { titulo: "Bihotz-koherentzia", resumen: "Sei arnasketa minutuko, nerbio-sistema orekatzeko." },
            en: { titulo: "Cardiac coherence", resumen: "Six breaths per minute to balance the nervous system." },
            zh: { titulo: "心率协调", resumen: "每分钟六次呼吸，平衡神经系统。" },
        },
    },
    {
        id: "pausa-de-aula",
        pasos: CINCO_CINCO,
        rondas: 15,
        textos: {
            es: { titulo: "Pausa activa de aula", resumen: "Reinicio breve antes de una tarea o entre clases." },
            gl: { titulo: "Pausa activa de aula", resumen: "Reinicio breve antes dunha tarefa ou entre clases." },
            cat: { titulo: "Pausa activa d'aula", resumen: "Reinici breu abans d'una tasca o entre classes." },
            eu: { titulo: "Gelako etenaldi aktiboa", resumen: "Berrabiarazte laburra zeregin baten aurretik edo klaseen artean." },
            en: { titulo: "Classroom reset", resumen: "A short reset before a task or between lessons." },
            zh: { titulo: "课堂小憩", resumen: "任务前或课间的简短调整。" },
        },
    },
    {
        // Obradović et al. (2021). El estudio no publica los segundos: 3-5 y las
        // seis tandas de cuatro son decisión docente.
        id: "flor-y-vela",
        pasos: [
            { phase: "I", seconds: 3 },
            { phase: "E", seconds: 5 },
        ],
        rondas: 24,
        textos: {
            es: { titulo: "Flor y vela", resumen: "Para los más pequeños: huele la flor y sopla la vela despacito." },
            gl: { titulo: "Flor e candea", resumen: "Para os máis pequenos: cheira a flor e sopra a candea amodiño." },
            cat: { titulo: "Flor i espelma", resumen: "Per als més petits: olora la flor i bufa l'espelma a poc a poc." },
            eu: { titulo: "Lorea eta kandela", resumen: "Txikienentzat: usaindu lorea eta putz egin kandelari poliki." },
            en: { titulo: "Flower and candle", resumen: "For the youngest: smell the flower and gently blow out the candle." },
            zh: { titulo: "闻花吹蜡烛", resumen: "适合幼儿：闻一闻花，再轻轻吹蜡烛。" },
        },
    },
    {
        // Van Diest et al. (2014), Laborde et al. (2021), Lin et al. (2014).
        id: "vuelta-a-la-calma",
        pasos: [
            { phase: "I", seconds: 4 },
            { phase: "E", seconds: 6 },
        ],
        rondas: 24,
        textos: {
            es: { titulo: "Vuelta a la calma", resumen: "Exhalación alargada para frenar tras el esfuerzo o la tensión." },
            gl: { titulo: "Volta á calma", resumen: "Exhalación alongada para frear tras o esforzo ou a tensión." },
            cat: { titulo: "Tornada a la calma", resumen: "Exhalació allargada per frenar després de l'esforç o la tensió." },
            eu: { titulo: "Lasaitasunera itzuli", resumen: "Arnasa luze bota, ahaleginaren edo tentsioaren ondoren moteltzeko." },
            en: { titulo: "Back to calm", resumen: "A longer exhale to slow down after effort or tension." },
            zh: { titulo: "回归平静", resumen: "延长呼气，在运动或紧张后放慢下来。" },
        },
    },
    {
        // Bae et al. (2021): proporción 1:2 en ciclo corto.
        id: "exhalacion-doble",
        pasos: [
            { phase: "I", seconds: 3 },
            { phase: "E", seconds: 6 },
        ],
        rondas: 20,
        textos: {
            es: { titulo: "Exhalación doble", resumen: "La exhalación dura el doble, sin retenciones. Ciclo corto." },
            gl: { titulo: "Exhalación dobre", resumen: "A exhalación dura o dobre, sen retencións. Ciclo curto." },
            cat: { titulo: "Exhalació doble", resumen: "L'exhalació dura el doble, sense retencions. Cicle curt." },
            eu: { titulo: "Arnasbotatze bikoitza", resumen: "Arnasa botatzeak bikoitza irauten du, eutsi gabe. Ziklo laburra." },
            en: { titulo: "Double exhale", resumen: "The exhale lasts twice as long, with no holds. Short cycle." },
            zh: { titulo: "双倍呼气", resumen: "呼气时间加倍，不屏息。短周期。" },
        },
    },
    {
        // Proporción 1:2 (Bae et al., 2021). Ningún estudio revisado mide el
        // enfado: el nombre describe un uso, no un resultado probado.
        id: "suelta-el-enfado",
        pasos: [
            { phase: "I", seconds: 4 },
            { phase: "E", seconds: 8 },
        ],
        rondas: 15,
        textos: {
            es: { titulo: "Suelta el enfado", resumen: "Exhalaciones muy largas para descargar tensión y recuperar el control." },
            gl: { titulo: "Solta o enfado", resumen: "Exhalacións moi longas para descargar tensión e recuperar o control." },
            cat: { titulo: "Deixa anar l'enuig", resumen: "Exhalacions molt llargues per descarregar tensió i recuperar el control." },
            eu: { titulo: "Askatu haserrea", resumen: "Arnasbotatze oso luzeak tentsioa askatzeko eta kontrola berreskuratzeko." },
            en: { titulo: "Let the anger go", resumen: "Very long exhales to release tension and regain control." },
            zh: { titulo: "释放怒气", resumen: "很长的呼气，释放紧张并恢复自控。" },
        },
    },
    {
        // Balban et al. (2023). Mismos tiempos que el patrón «suspiro».
        id: "ancla-anti-ansiedad",
        pasos: [
            { phase: "I", seconds: 2 },
            { phase: "I", seconds: 1 },
            { phase: "E", seconds: 6 },
        ],
        rondas: 32,
        textos: {
            es: { titulo: "Ancla anti-ansiedad", resumen: "Suspiro fisiológico: doble inspiración y exhalación larga para bajar la activación." },
            gl: { titulo: "Áncora anti-ansiedade", resumen: "Suspiro fisiolóxico: dobre inspiración e exhalación longa para baixar a activación." },
            cat: { titulo: "Àncora antiansietat", resumen: "Sospir fisiològic: doble inspiració i exhalació llarga per baixar l'activació." },
            eu: { titulo: "Antsietatearen aurkako aingura", resumen: "Hasperen fisiologikoa: arnasa bi aldiz hartu eta luze bota, aktibazioa jaisteko." },
            en: { titulo: "Anxiety anchor", resumen: "Physiological sigh: a double inhale and a long exhale to lower arousal." },
            zh: { titulo: "抗焦虑之锚", resumen: "生理性叹息：两次吸气加一次长呼气，降低紧张。" },
        },
    },
    {
        // Röttger et al. (2021) y brazo de Balban et al. (2023).
        id: "caja-de-foco",
        pasos: [
            { phase: "I", seconds: 4 },
            { phase: "H", seconds: 4 },
            { phase: "E", seconds: 4 },
            { phase: "H", seconds: 4 },
        ],
        rondas: 18,
        textos: {
            es: { titulo: "Caja de foco", resumen: "Cuatro tiempos iguales para serenar la mente y sostener la concentración." },
            gl: { titulo: "Caixa de foco", resumen: "Catro tempos iguais para serenar a mente e soster a concentración." },
            cat: { titulo: "Caixa de focus", resumen: "Quatre temps iguals per asserenar la ment i sostenir la concentració." },
            eu: { titulo: "Foku-kutxa", resumen: "Lau denbora berdin, burua lasaitzeko eta arretari eusteko." },
            en: { titulo: "Focus box", resumen: "Four equal counts to settle the mind and sustain concentration." },
            zh: { titulo: "专注方格", resumen: "四个等长节拍，安定心神、保持专注。" },
        },
    },
    {
        // Vierra et al. (2022).
        id: "calma-profunda",
        pasos: [
            { phase: "I", seconds: 4 },
            { phase: "H", seconds: 7 },
            { phase: "E", seconds: 8 },
        ],
        rondas: 12,
        textos: {
            es: { titulo: "Calma profunda 4-7-8", resumen: "Inspira 4, aguanta 7 y exhala 8 para soltar el día." },
            gl: { titulo: "Calma profunda 4-7-8", resumen: "Inspira 4, aguanta 7 e expira 8 para soltar o día." },
            cat: { titulo: "Calma profunda 4-7-8", resumen: "Inspira 4, aguanta 7 i expira 8 per deixar anar el dia." },
            eu: { titulo: "Lasaitasun sakona 4-7-8", resumen: "Hartu 4, eutsi 7 eta bota 8, eguna askatzeko." },
            en: { titulo: "Deep calm 4-7-8", resumen: "Inhale 4, hold 7 and exhale 8 to let the day go." },
            zh: { titulo: "深度平静 4-7-8", resumen: "吸气 4 秒、屏息 7 秒、呼气 8 秒，放下一天的疲惫。" },
        },
    },
    {
        // Tsai et al. (2015) y Laborde et al. (2019): 15 min a seis por minuto.
        id: "antes-de-dormir",
        pasos: CINCO_CINCO,
        rondas: 90,
        textos: {
            es: { titulo: "Antes de dormir", resumen: "Quince minutos de respiración lenta al acostarse." },
            gl: { titulo: "Antes de durmir", resumen: "Quince minutos de respiración lenta ao deitarse." },
            cat: { titulo: "Abans de dormir", resumen: "Quinze minuts de respiració lenta en anar a dormir." },
            eu: { titulo: "Lo egin aurretik", resumen: "Hamabost minutuko arnasketa motela oheratzean." },
            en: { titulo: "Before sleep", resumen: "Fifteen minutes of slow breathing at bedtime." },
            zh: { titulo: "睡前", resumen: "就寝时进行十五分钟的慢呼吸。" },
        },
    },
];
