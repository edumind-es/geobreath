# Evidencia de los patrones y programas

Qué estudio hay detrás de cada secuencia de GeoBreath, qué dice de verdad y
dónde se queda corto. Revisión hecha el 2026-11-30 con asistencia de IA: las
referencias y los DOI se contrastaron con los registros de PubMed, de las
revistas o de repositorios universitarios, **pero a partir de resúmenes, no
del texto completo**. Antes de citar un dato en un material de aula, conviene
abrir el artículo.

GeoBreath es una herramienta educativa de autorregulación. No trata ni
diagnostica nada, y casi todos los estudios son con personas adultas sanas.

## Lo que la literatura sostiene con más fuerza

1. **Respirar despacio, en torno a seis por minuto, sube la variabilidad
   cardíaca de origen vagal.** Es el resultado mejor asentado: metaanálisis de
   223 estudios, con efecto durante la sesión, justo después y tras varias
   semanas de práctica [1]. Una revisión sistemática lo asocia además a más
   relajación y menos ansiedad [2].
2. **Cinco minutos bastan para el efecto fisiológico inmediato.** Alargar la
   sesión a 10, 15 o 20 minutos no dio más efecto en una sola sesión [3]. Para
   estrés y ansiedad sostenidos, lo que distingue a las intervenciones que
   funcionan es repetir: varias sesiones, práctica a largo plazo y alguien que
   guíe; las de menos de cinco minutos tienden a no funcionar [4].
3. **El efecto sobre estrés, ansiedad y ánimo existe, pero es pequeño o
   moderado** (g ≈ −0,35 en estrés) y los ensayos tienen riesgo de sesgo
   moderado [5].
4. **Alargar la exhalación ayuda, aunque no hay acuerdo.** Varios estudios
   encuentran más relajación o más variabilidad cardíaca cuando la exhalación
   dura más que la inspiración [6][7][8]; una réplica reciente no encontró
   diferencia [9]. Es una opción razonable, no una ley.
5. **La caja y el 4-7-8 tienen menos respaldo del que su fama sugiere.** En
   la comparación directa, respirar a seis por minuto subió más la
   variabilidad cardíaca que la caja o el 4-7-8, y ninguna cambió el ánimo ni
   la tensión arterial en una sesión [10]. Se mantienen en la biblioteca
   porque son conocidos y seguros, no porque sean los mejores.

## Patrones de la portada (`src/features/breathing/lib/patrones.ts`)

| Patrón | Tiempos | Respaldo | Límite |
|---|---|---|---|
| Resonancia | 5,5-5,5 (≈5,5/min) | 5,5/min con proporción 1:1 dio la mayor variabilidad cardíaca frente a 6/min y a 4:6 [11] | 47 universitarios, una sesión |
| Coherencia 5-5 *(nuevo)* | 5-5 (6/min) | Ritmo de referencia del metaanálisis [1] y del estudio de dosis [3] | Adultos |
| Exhalación larga 4-6 *(nuevo)* | 4-6 (6/min) | 4:6 a 6/min aumenta la relajación [11]; exhalación más larga → más actividad vagal [6][7] | Resultado no replicado en [9] |
| Exhalación doble 3-6 *(nuevo)* | 3-6 (≈6,7/min) | Exhalar el doble que inspirar sube la variabilidad cardíaca de alta frecuencia, con efecto unos minutos después [8] | **El estudio fija la proporción 1:2, no los segundos**: 3-6 es una adaptación a ciclo corto. 28 personas |
| Caja 4-4-4-4 | 4-4-4-4 | Menor activación fisiológica bajo estrés que la exhalación prolongada [12]; brazo del ensayo de Balban [13] | Menos efecto que 6/min [10] |
| 4-7-8 | 4-7-8 | Mejora de variabilidad cardíaca y tensión en jóvenes sanos [14] | Menos efecto que 6/min [10]; pocos estudios |
| Suspiro fisiológico | 2+1 / 6 | Cinco minutos al día durante un mes mejoraron el ánimo más que la meditación y bajaron la frecuencia respiratoria [13] | Un solo ensayo, remoto, adultos |

## Programas (`src/features/breathing/lib/programas.ts`)

| Programa | Tiempos | Respaldo |
|---|---|---|
| Coherencia cardíaca, Pausa activa de aula | 5-5 | [1][3] |
| Vuelta a la calma | 4-6 | [6][7][11] |
| Suelta el enfado | 4-8 | Proporción 1:2 [8]. Ningún estudio de los revisados mide el enfado: el nombre describe un uso, no un resultado probado |
| Ancla anti-ansiedad | suspiro, 2+1 / 6 (los mismos tiempos que el patrón) | [13] |
| Caja de foco | 4-4-4-4 | [12][13] |
| Calma profunda 4-7-8 | 4-7-8 | [14] |
| Antes de dormir *(nuevo)* | 5-5, 15 min | 20 min a 0,1 Hz antes de acostarse mejoraron el sueño en personas con insomnio [15]; 15 min cada noche durante 30 días mejoraron la calidad subjetiva del sueño [16] |
| Exhalación doble *(nuevo)* | 3-6 | [8], con la misma salvedad que el patrón |
| Flor y vela *(nuevo)* | 3-5, seis tandas de cuatro (≈3 min) | Cuatro respiraciones lentas guiadas bajaron la activación en niñas y niños de unos siete años [17]. **El estudio duró un minuto y no publica los segundos de cada fase**: el 3-5 y la repetición en seis tandas son decisión docente |

## Qué se sabe en infancia

- **Un minuto guiado baja la activación.** 342 niñas y niños de unos siete
  años: un vídeo de un minuto con cuatro respiraciones lentas («oler la flor,
  soplar la vela») aumentó la arritmia sinusal respiratoria y bajó la
  frecuencia cardíaca frente a un vídeo de control [17]. Es el estudio que
  mejor encaja con el uso de GeoBreath al entrar en clase.
- **Antes de un examen.** 122 escolares de 10-11 años: respirar hondo antes
  de una prueba de matemáticas cronometrada bajó la ansiedad y mejoró la nota
  [18].
- **No siempre se nota.** En un ensayo de 15 días con 171 niñas y niños de
  9 a 13 años, el ejercicio de respiración lenta no cambió el afecto negativo
  ni la relajación inmediatos frente a los controles [19]. Conviene no
  prometer efectos al alumnado.

## Precauciones que salen de los estudios

- A seis por minuto aparece una **hiperventilación leve** si se respira
  demasiado hondo [10]. La consigna es respirar lento y suave, no llenar al
  máximo.
- Las retenciones se mantienen por debajo de 10 s en todos los patrones, como
  ya comprobaban las pruebas automáticas.

## Candidatos revisados y no incorporados

- **Hiperventilación cíclica** (brazo del ensayo [13]): respiraciones rápidas
  con retención. Descartada para el aula por seguridad.
- **4-4-8**: hay un estudio de efectos agudos en hombres jóvenes (*Cardiology
  Journal*, 2024) que no se ha podido contrastar.
- **Respiración nasal alterna**: no se puede guiar con una figura.

## Referencias

1. Laborde, S., et al. (2022). Effects of voluntary slow breathing on heart rate and heart rate variability: A systematic review and a meta-analysis. *Neuroscience & Biobehavioral Reviews*, 138, 104711. https://doi.org/10.1016/j.neubiorev.2022.104711
2. Zaccaro, A., et al. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. *Frontiers in Human Neuroscience*, 12, 353. https://doi.org/10.3389/fnhum.2018.00353
3. You, M., Laborde, S., et al. (2021). Single slow-paced breathing session at six cycles per minute: Investigation of dose-response relationship on cardiac vagal activity. *International Journal of Environmental Research and Public Health*, 18(23), 12478. https://doi.org/10.3390/ijerph182312478
4. Bentley, T. G. K., et al. (2023). Breathing practices for stress and anxiety reduction: Conceptual framework of implementation guidelines based on a systematic review of the published literature. *Brain Sciences*, 13(12), 1612. https://doi.org/10.3390/brainsci13121612
5. Fincham, G. W., Strauss, C., Montero-Marin, J., & Cavanagh, K. (2023). Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials. *Scientific Reports*, 13, 432. https://doi.org/10.1038/s41598-022-27247-y
6. Van Diest, I., Verstappen, K., Aubert, A. E., Widjaja, D., Vansteenwegen, D., & Vlemincx, E. (2014). Inhalation/exhalation ratio modulates the effect of slow breathing on heart rate variability and relaxation. *Applied Psychophysiology and Biofeedback*, 39(3-4), 171-180. https://doi.org/10.1007/s10484-014-9253-x
7. Laborde, S., Iskra, M., Zammit, N., Borges, U., You, M., Sevoz-Couche, C., & Dosseville, F. (2021). Slow-paced breathing: Influence of inhalation/exhalation ratio and of respiratory pauses on cardiac vagal activity. *Sustainability*, 13(14), 7775. https://doi.org/10.3390/su13147775
8. Bae, D., et al. (2021). Increased exhalation to inhalation ratio during breathing enhances high-frequency heart rate variability in healthy adults. *Psychophysiology*, 58(11), e13905. https://doi.org/10.1111/psyp.13905
9. Meehan, Z. M., & Shaffer, F. (2024). Do longer exhalations increase HRV during slow-paced breathing? *Applied Psychophysiology and Biofeedback*. https://doi.org/10.1007/s10484-024-09637-2
10. Marchant, J., et al. (2025). Comparing the effects of square, 4-7-8, and 6 breaths-per-minute breathing conditions on heart rate variability, CO2 levels, and mood. *Applied Psychophysiology and Biofeedback*, 50(2), 261-276. https://doi.org/10.1007/s10484-025-09688-z
11. Lin, I. M., Tai, L. Y., & Fan, S. Y. (2014). Breathing at a rate of 5.5 breaths per minute with equal inhalation-to-exhalation ratio increases heart rate variability. *International Journal of Psychophysiology*, 91(3), 206-211. https://doi.org/10.1016/j.ijpsycho.2013.12.006
12. Röttger, S., Theobald, D. A., Abendroth, J., & Jacobsen, T. (2021). The effectiveness of combat tactical breathing as compared with prolonged exhalation. *Applied Psychophysiology and Biofeedback*, 46(1), 19-28. https://doi.org/10.1007/s10484-020-09485-w
13. Balban, M. Y., et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. *Cell Reports Medicine*, 4(1), 100895. https://doi.org/10.1016/j.xcrm.2022.100895
14. Vierra, J., Boonla, O., & Prasertsri, P. (2022). Effects of sleep deprivation and 4-7-8 breathing control on heart rate variability, blood pressure, blood glucose, and endothelial function in healthy young adults. *Physiological Reports*, 10(13), e15389. https://doi.org/10.14814/phy2.15389
15. Tsai, H. J., Kuo, T. B. J., Lee, G. S., & Yang, C. C. H. (2015). Efficacy of paced breathing for insomnia: Enhances vagal activity and improves sleep quality. *Psychophysiology*, 52(3), 388-396. *(DOI sin confirmar en esta revisión.)*
16. Laborde, S., Hosang, T., Mosley, E., & Dosseville, F. (2019). Influence of a 30-day slow-paced breathing intervention compared to social media use on subjective sleep quality and cardiac vagal activity. *Journal of Clinical Medicine*, 8(2), 193. https://doi.org/10.3390/jcm8020193
17. Obradović, J., Sulik, M. J., & Armstrong-Carter, E. (2021). Taking a few deep breaths significantly reduces children's physiological arousal in everyday settings: Results of a preregistered video intervention. *Developmental Psychobiology*, 63(8), e22214. https://doi.org/10.1002/dev.22214
18. Khng, K. H. (2017). A better state-of-mind: Deep breathing reduces state anxiety and enhances test performance through regulating test cognitions in children. *Cognition and Emotion*, 31(7), 1502-1510. https://doi.org/10.1080/02699931.2016.1233095
19. The effectiveness of a slow-paced diaphragmatic breathing exercise in children's daily life: A micro-randomized trial (2023). *Journal of Clinical Child & Adolescent Psychology*, 52(6), 797-810. https://doi.org/10.1080/15374416.2022.2084743 *(autoría sin confirmar en esta revisión.)*
