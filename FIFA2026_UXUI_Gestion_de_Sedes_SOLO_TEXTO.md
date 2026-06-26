
PROYECTO DE EXPERIENCIA DE USUARIO (UX/UI)

Sistema de Operaciones y Logística — Gestión de Sedes

Plataforma digital centralizada para la FIFA World Cup 2026™

| Caso: | Sistema de Operaciones y Logística (Gestión de Sedes) — FIFA World Cup 2026 |
| --- | --- |
| Rol asumido: | Consultor de Experiencia de Usuario · Analista de Negocios · Diseñador UX/UI |
| Docente: | Mg. Edgar Alvarado |
| Entregables: | Análisis, personas, historias, casos de uso, requisitos, flujos, wireframes y prototipo |
| Integrante(s): | ____________________________________________ |
| Curso / Sección: | ____________________________________________ |
| Fecha: | ____________________________________________ |


# Tabla de contenido

# Resumen ejecutivo

Por primera vez en la historia, la Copa Mundial de la FIFA 2026 será organizada de forma conjunta por tres países —Canadá, México y Estados Unidos— con 48 selecciones, 16 ciudades sede, múltiples zonas horarias y millones de aficionados desplazándose entre fronteras. Este escenario, sin precedentes en escala y complejidad, expone una problemática central: la experiencia del aficionado se encuentra fragmentada en numerosas aplicaciones independientes (entradas, vuelos, hospedaje, transporte, turismo y atención), lo que genera fricción, confusión y riesgos operativos y de seguridad.

El presente documento propone, desde un enfoque de Diseño Centrado en el Usuario (DCU), una plataforma digital centralizada que unifica en una sola experiencia la compra de entradas, la gestión de boletos digitales con códigos QR dinámicos, el acceso ágil y seguro a los estadios, la geolocalización dentro y fuera de los recintos, la planificación del viaje y un sistema inteligente de notificaciones basado en inteligencia artificial y analítica predictiva.

La solución se diseñó para ser innovadora, escalable y centrada en las personas, con altos niveles de usabilidad, accesibilidad (WCAG 2.1 AA), rendimiento y satisfacción, soporte multilingüe e identidad visual del Mundial 2026 inspirada en la pelota oficial Trionda y el concepto “La Ola”. Se desarrollan todos los entregables del caso: análisis de la problemática, actores, personas, historias de usuario, casos de uso, requisitos funcionales y no funcionales, arquitectura de información, flujos de navegación, sistema de diseño, wireframes de alta fidelidad de las vistas principales y una guía completa para construir el prototipo interactivo en Figma.

| En una frase <br> Convertir decenas de apps dispersas en una única experiencia digital del Mundial: simple para el aficionado, segura para la organización e inteligente para la operación de cada sede. |
| --- |


# 1. Introducción y contexto del proyecto

Esta sección sitúa el proyecto, define la visión del producto, sus objetivos, su alcance y la metodología de diseño utilizada.

## 1.1. Antecedentes

La FIFA World Cup 2026™ representa la edición más grande y compleja jamás organizada. Estudios preliminares evidencian que, aunque las plataformas de torneos anteriores permitieron gestionar parcialmente la venta de entradas y la comunicación con los asistentes, persisten desafíos asociados a la fragmentación de la información, la falta de integración entre servicios, la complejidad de los procesos de acceso a los estadios y los riesgos vinculados a la seguridad física y digital.

Durante el levantamiento de información se identificó que los aficionados internacionales utilizan múltiples aplicaciones para gestionar su viaje (entradas, vuelos, hospedaje, transporte urbano, información turística y atención al cliente), lo que produce una experiencia dispersa y poco eficiente. A ello se suman las barreras idiomáticas, las largas filas por validación manual de boletos, la necesidad de verificar la autenticidad de las entradas en tiempo real y la demanda de información anticipada de afluencia por parte de transportistas y patrocinadores.

## 1.2. Visión del producto

| Declaración de visión <br> “Para los millones de aficionados que viven el Mundial 2026 a través de tres países, la plataforma es una única aplicación que integra entradas, acceso, viaje y seguridad en una experiencia fluida, accesible y memorable, estableciendo un nuevo estándar mundial para los grandes eventos deportivos.” |
| --- |


## 1.3. Objetivos del proyecto

### Objetivo general

Diseñar la experiencia (UX) e interfaz (UI) de una plataforma digital centralizada, innovadora, escalable y centrada en las personas, que transforme la experiencia integral del aficionado de la FIFA World Cup 2026™ y responda a los desafíos operativos, tecnológicos y humanos de la gestión de sedes.

### Objetivos específicos
- Analizar la problemática e identificar a todos los actores involucrados y sus necesidades.
- Definir perfiles de usuario (personas) representativos de la diversidad de públicos del torneo.
- Elaborar historias de usuario y casos de uso que guíen la funcionalidad del producto.
- Especificar requisitos funcionales y no funcionales con foco en usabilidad, accesibilidad, rendimiento y seguridad.
- Diseñar la arquitectura de información y los flujos de navegación principales.
- Construir un sistema de diseño y wireframes de alta fidelidad con identidad del Mundial 2026.
- Entregar una guía completa para materializar el prototipo interactivo en Figma.

## 1.4. Alcance del proyecto

| Dentro del alcance | Fuera del alcance (en esta fase) |
| --- | --- |
| Diseño UX/UI de la app móvil del aficionado (iOS/Android). | Desarrollo de backend, APIs e infraestructura. |
| Personas, historias de usuario, casos de uso y requisitos. | Integración técnica real con aerolíneas, hoteles y bancos. |
| Arquitectura de información, flujos y wireframes de alta fidelidad. | Implementación de modelos de IA y reconocimiento facial. |
| Sistema de diseño y guía para el prototipo en Figma. | Pruebas de carga, certificaciones legales y despliegue. |


## 1.5. Metodología de trabajo

El proyecto adopta un enfoque de Diseño Centrado en el Usuario (DCU) articulado con las cinco fases del Design Thinking, garantizando que cada decisión de diseño parta de necesidades reales y se valide de forma iterativa.

| Fase | Propósito | Entregables asociados |
| --- | --- | --- |
| 1. Empatizar | Comprender a usuarios y actores, sus contextos y dolores. | Mapa de actores, personas, mapa de empatía, journey map |
| 2. Definir | Sintetizar la problemática y delimitar el reto de diseño. | Problemática, propuesta de valor, requisitos |
| 3. Idear | Generar soluciones y priorizar funcionalidades. | Historias de usuario, casos de uso, arquitectura de información |
| 4. Prototipar | Materializar la solución en artefactos navegables. | Flujos, sistema de diseño, wireframes, prototipo Figma |
| 5. Evaluar | Validar usabilidad y accesibilidad con usuarios. | Heurísticas de Nielsen, plan de pruebas, métricas (KPIs) |


# 2. Análisis de la problemática

Diagnóstico de la situación actual, los puntos de dolor, sus causas y efectos, y la propuesta de valor que orienta la solución.

## 2.1. Situación actual (As-Is)

Hoy, el aficionado que asiste a un partido del Mundial debe coordinar manualmente una constelación de servicios sin relación entre sí. Compra la entrada en una plataforma, el vuelo en otra, el hospedaje en una tercera, busca el transporte urbano en una cuarta y consulta información turística y de acceso en canales adicionales, muchas veces en un idioma que no domina. La información está dispersa y obliga a la persona a ser el “integrador” de su propia experiencia.

En el recinto el problema se agrava: la validación manual de boletos y los controles poco optimizados generan largas filas; el personal de seguridad carece de mecanismos para verificar la autenticidad de las entradas en tiempo real; y la organización no dispone de datos anticipados de afluencia para coordinar transporte y operación.

## 2.2. Puntos de dolor (pain points)

| # | Punto de dolor | Actor afectado | Impacto |
| --- | --- | --- | --- |
| 1 | Experiencia fragmentada en múltiples apps independientes. | Aficionado / Turista | Alto |
| 2 | Barreras idiomáticas y regulaciones distintas por país. | Turista internacional | Alto |
| 3 | Largas filas por validación manual de boletos. | Aficionado / Estadio | Alto |
| 4 | Imposibilidad de verificar autenticidad de entradas en tiempo real. | Seguridad | Crítico |
| 5 | Falta de datos anticipados de afluencia. | Transporte / FIFA | Medio |
| 6 | Interfaces poco accesibles para adultos mayores y personas con discapacidad. | Usuarios diversos | Alto |
| 7 | Escasas oportunidades de interacción digital y fidelización. | Patrocinadores | Medio |
| 8 | Navegación confusa en recintos de gran tamaño. | Aficionado | Medio |


## 2.3. Árbol de problemas (causa → problema → efecto)

| Causas raíz | Problema central | Efectos |
| --- | --- | --- |
| • Servicios digitales aislados, sin integración. <br> • Procesos de acceso manuales. <br> • Ausencia de datos en tiempo real. <br> • Diseño no inclusivo ni multilingüe. | Experiencia del aficionado fragmentada, ineficiente e insegura en la gestión de sedes del Mundial 2026. | • Frustración y abandono de tareas. <br> • Filas, retrasos y aglomeraciones. <br> • Riesgos de seguridad y fraude. <br> • Pérdida de oportunidades comerciales. |


## 2.4. Oportunidades de mejora
- Centralización: integrar todos los servicios en una sola plataforma con inicio de sesión único.
- Automatización del acceso: boletos con QR dinámico y reconocimiento facial para reducir filas y fraude.
- Inteligencia operativa: IA y analítica predictiva para anticipar picos de demanda y recomendar rutas.
- Inclusión: accesibilidad avanzada y soporte multilingüe para todos los perfiles.
- Personalización: recomendaciones, notificaciones inteligentes y programas de fidelización.

## 2.5. Propuesta de valor

La propuesta de valor relaciona lo que el usuario necesita con lo que la plataforma entrega:

| Necesidad del usuario | Cómo lo resuelve la plataforma |
| --- | --- |
| Gestionar todo el viaje sin saltar entre apps. | Una sola app integra entradas, viaje, mapa y notificaciones. |
| Entrar al estadio rápido y sin estrés. | Acceso con QR dinámico o rostro en segundos, con guía a la puerta. |
| Entender la información en mi idioma. | Soporte multilingüe y contenidos localizados por ciudad y país. |
| Sentirme seguro y protegido. | Verificación de autenticidad en tiempo real y alertas de seguridad. |
| Moverme y orientarme fácilmente. | Geolocalización y navegación dentro y fuera del recinto. |
| Vivir una experiencia memorable. | Personalización, recomendaciones y beneficios de patrocinadores. |


# 3. Actores e interesados (stakeholders)

Identificación de los actores que interactúan con la plataforma o se ven afectados por ella, su nivel de influencia y sus necesidades específicas.

## 3.1. Mapa de actores

## 3.2. Matriz Poder–Interés

La matriz clasifica a los actores según su poder sobre el proyecto y su interés en el resultado, definiendo la estrategia de gestión para cada uno.

| Actor | Poder | Interés | Estrategia de gestión |
| --- | --- | --- | --- |
| FIFA / Organización | Alto | Alto | Gestionar de cerca: cocreación y validación continua. |
| Aficionados | Bajo | Alto | Mantener informados y satisfechos: foco del diseño. |
| Admin. de estadios | Alto | Alto | Gestionar de cerca: requisitos operativos clave. |
| Personal de seguridad | Medio | Alto | Gestionar de cerca: validación y alertas en tiempo real. |
| Empresas de transporte | Medio | Medio | Mantener satisfechos: compartir datos de afluencia. |
| Patrocinadores | Alto | Medio | Mantener satisfechos: espacios de activación e impacto. |
| Turistas / Hospedaje | Bajo | Medio | Monitorear e informar: soporte y servicios integrados. |


## 3.3. Actores y sus necesidades

| Actor | Necesidades principales |
| --- | --- |
| Aficionados | Comprar entradas fácilmente, acceder sin filas, orientarse en la sede, recibir información clara y vivir una experiencia memorable y segura. |
| FIFA / Organización | Centralizar servicios, maximizar eficiencia operativa, garantizar seguridad y establecer un estándar mundial. |
| Admin. de estadios | Reducir filas, optimizar el control de aforo y de accesos, y conocer el flujo de personas en tiempo real. |
| Personal de seguridad | Verificar autenticidad de boletos en tiempo real, detectar comportamientos sospechosos y responder rápido a incidentes. |
| Empresas de transporte | Recibir información anticipada de afluencia para optimizar rutas, frecuencias y recursos. |
| Patrocinadores | Interactuar digitalmente con los aficionados mediante experiencias personalizadas y programas de fidelización. |
| Turistas internacionales | Soporte multilingüe, orientación permanente y servicios de viaje integrados. |


# 4. Perfiles de usuario (user personas)

Cinco arquetipos construidos a partir de la diversidad de públicos detectada en la investigación. Cada persona guía decisiones de diseño concretas.

## 4.1. Metodología de investigación

Las personas se elaboraron a partir de técnicas de investigación de usuarios: entrevistas, encuestas, análisis de comportamiento y revisión de hallazgos de las consultoras. Representan patrones de necesidades, objetivos y frustraciones, no individuos concretos, y se utilizan para mantener el diseño centrado en personas reales a lo largo del proyecto.

## 4.2. Persona 1 — Mateo Rivas

⚽  Mateo Rivas · El aficionado digital

| Atributo | Detalle |
| --- | --- |
| Edad / Perfil | 24 años · Estudiante · Ciudad de México 🇲🇽 |
| Nivel tecnológico | Avanzado — vive en el móvil, usa apps y pagos digitales. |
| Objetivos | Comprar entradas rápido, vivir la previa, compartir todo y moverse sin perder tiempo. |
| Frustraciones | Saltar entre muchas apps, filas largas, perder tiempo buscando rutas y puertas. |
| Necesidades clave | Compra ágil, boleto digital, navegación, recomendaciones y notificaciones en tiempo real. |
| Contexto de uso | En movimiento, con una mano, a veces con poca batería o señal intermitente. |


“Quiero todo en una sola app: mi boleto, cómo llegar y qué hacer, sin complicarme.”

## 4.3. Persona 2 — Lucía Fernández

👨‍👩‍👧  Lucía Fernández · La mamá organizada

| Atributo | Detalle |
| --- | --- |
| Edad / Perfil | 38 años · Viaja con dos niños · Guadalajara 🇲🇽 |
| Nivel tecnológico | Intermedio — usa apps comunes, valora la claridad. |
| Objetivos | Gestionar entradas del grupo familiar, planificar el viaje y mantener a todos seguros. |
| Frustraciones | Información poco clara, procesos largos, miedo a perder boletos o separarse del grupo. |
| Necesidades clave | Gestión de grupos, asientos juntos, itinerario, alertas y soporte accesible. |
| Contexto de uso | Planifica desde casa y consulta sobre la marcha, con poco tiempo y atención dividida. |


“Necesito que todo sea claro y estar tranquila de que mis hijos y yo estaremos juntos y seguros.”

## 4.4. Persona 3 — Roberto Salas

👴  Roberto Salas · El aficionado veterano

| Atributo | Detalle |
| --- | --- |
| Edad / Perfil | 67 años · Jubilado · Aficionado de toda la vida |
| Nivel tecnológico | Básico — prefiere interfaces simples y textos grandes. |
| Objetivos | Asistir al partido sin complicaciones técnicas y entender cada paso. |
| Frustraciones | Pantallas saturadas, textos pequeños, pasos confusos y tecnología poco intuitiva. |
| Necesidades clave | Interfaz simple, texto grande, alto contraste, instrucciones guiadas y ayuda a mano. |
| Contexto de uso | Usa el móvil con calma; agradece confirmaciones claras y un solo camino correcto. |


“Si es sencillo y se ve bien grande, lo uso sin problema. No quiero perderme entre tantos botones.”

## 4.5. Persona 4 — Daniela Quispe

🦯  Daniela Quispe · La aficionada con discapacidad visual

| Atributo | Detalle |
| --- | --- |
| Edad / Perfil | 30 años · Profesional · Usuaria de lector de pantalla |
| Nivel tecnológico | Avanzado en accesibilidad — VoiceOver/TalkBack a diario. |
| Objetivos | Realizar todo el recorrido de forma autónoma, sin depender de terceros. |
| Frustraciones | Apps no compatibles con lectores, imágenes sin descripción, bajo contraste. |
| Necesidades clave | Compatibilidad con lectores, etiquetas claras, contraste AA, navegación por foco y gestos. |
| Contexto de uso | Depende de retroalimentación sonora y háptica; valora la consistencia y el orden lógico. |


“La autonomía lo es todo: si la app está bien etiquetada, puedo hacerlo yo misma de principio a fin.”

## 4.6. Persona 5 — James Carter

🧳  James Carter · El turista internacional

| Atributo | Detalle |
| --- | --- |
| Edad / Perfil | 42 años · Viaja desde el extranjero 🇺🇸 → sedes en 3 países |
| Nivel tecnológico | Intermedio-avanzado — usa apps de viaje habitualmente. |
| Objetivos | Entender todo en su idioma, moverse entre ciudades y países, y no perderse nada. |
| Frustraciones | Barreras idiomáticas, reglas distintas por país, información dispersa y zonas horarias. |
| Necesidades clave | Soporte multilingüe, moneda local, orientación permanente y un itinerario unificado. |
| Contexto de uso | Desconoce el entorno local; necesita guía paso a paso y datos confiables y actualizados. |


“Estoy en un país nuevo: necesito que la app me hable en mi idioma y me diga exactamente qué hacer.”

# 5. Mapa de empatía y customer journey

Profundizamos en lo que el usuario piensa, siente, dice y hace, y trazamos su recorrido de extremo a extremo para detectar oportunidades.

## 5.1. Mapa de empatía (Mateo, aficionado digital)

| Piensa y siente | Ve |
| --- | --- |
| “Quiero vivir el Mundial al máximo y no perder tiempo en trámites.” Emoción entre la emoción del partido y la ansiedad por la logística. | Decenas de apps y webs distintas, publicidad, filas, información en varios idiomas. |


| Escucha | Dice y hace |
| --- | --- |
| Amigos comentando problemas de acceso; noticias sobre seguridad y aforo. | Compara opciones, compra entradas, busca rutas, comparte en redes y consulta el móvil constantemente. |


| Dolores (pains) | Ganancias (gains) |
| --- | --- |
| Fragmentación, filas, idioma, miedo a fraude o a llegar tarde. | Todo en un lugar, acceso rápido, llegar sin estrés y vivir una experiencia memorable. |


## 5.2. Customer Journey Map (recorrido del aficionado)

El recorrido se divide en cinco etapas. Para cada una se identifican acciones, emoción, puntos de contacto y oportunidades de diseño.

| Etapa | Acciones | Emoción | Punto de contacto | Oportunidad de diseño |
| --- | --- | --- | --- | --- |
| 1. Descubrir | Conoce el torneo, decide asistir, busca entradas. | Ilusión | App / web, redes | Onboarding claro y compra guiada desde el inicio. |
| 2. Planificar | Compra entradas, organiza viaje y hospedaje. | Estrés | Compra, itinerario | Integrar viaje y entradas; asientos juntos; recordatorios. |
| 3. Llegar | Viaja a la ciudad y al estadio. | Ansiedad | Mapa, notificaciones | Rutas sin congestión, alertas y navegación en tiempo real. |
| 4. Vivir | Accede, encuentra su asiento, disfruta el partido. | Euforia | Acceso, mapa interior | QR dinámico/rostro, guía a la puerta y servicios cercanos. |
| 5. Recordar | Sale del recinto, comparte y revive la experiencia. | Satisfacción | Resumen, fidelización | Resumen del partido, beneficios y programa de fidelización. |


# 6. Historias de usuario (user stories)

Funcionalidad expresada desde la perspectiva del usuario, organizada por épicas, con criterios de aceptación y prioridad MoSCoW.

## 6.1. Épicas del producto

Las historias se agrupan en ocho épicas que estructuran el alcance funcional de la plataforma:
- E1 · Registro y autenticación
- E2 · Compra de entradas
- E3 · Boletos digitales y billetera
- E4 · Acceso al estadio
- E5 · Geolocalización y navegación
- E6 · Planificación de viaje
- E7 · Notificaciones y seguridad
- E8 · Accesibilidad y multilingüe

Prioridad MoSCoW: M = Must (imprescindible), S = Should (importante), C = Could (deseable), W = Won’t (fuera de esta fase).

### 6.2. E1 — Registro y autenticación

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H1 | Como aficionado quiero registrarme con un proceso seguro para crear mi cuenta y perfil. | Registro por correo o redes; validación de datos; verificación en dos pasos; cifrado. | M |
| H2 | Como usuario quiero iniciar sesión con biometría para acceder rápido y seguro. | Login con huella/rostro; opción de contraseña; bloqueo tras intentos fallidos. | S |
| H3 | Como usuario quiero crear un perfil personalizado para recibir contenido relevante. | Preferencias de equipo, idioma y notificaciones; editable en cualquier momento. | S |


### 6.3. E2 — Compra de entradas

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H4 | Como aficionado quiero buscar partidos para encontrar el que quiero ver. | Filtros por fecha, ciudad, selección y disponibilidad; resultados claros. | M |
| H5 | Como aficionado quiero elegir asientos en un mapa interactivo para escoger mi ubicación. | Mapa por secciones; categorías y precios; asientos juntos para grupos. | M |
| H6 | Como usuario quiero pagar de forma segura para completar mi compra con confianza. | Pasarela segura; múltiples medios; confirmación y recibo digital. | M |


### 6.4. E3 — Boletos digitales y billetera

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H7 | Como aficionado quiero un boleto digital con QR dinámico para acceder sin fraude. | QR que se renueva por tiempo; datos del partido, sección y puerta; sin conexión. | M |
| H8 | Como usuario quiero gestionar un grupo familiar para administrar varios boletos. | Añadir miembros, transferir boletos y ver el estado de cada uno. | S |
| H9 | Como usuario quiero añadir el boleto a la wallet del teléfono para tenerlo a mano. | Compatibilidad con Apple/Google Wallet; acceso rápido desde la pantalla. | C |


### 6.5. E4 — Acceso al estadio

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H10 | Como aficionado quiero ingresar escaneando mi QR o rostro para evitar filas. | Validación en segundos; indicación de puerta; confirmación visual y sonora. | M |
| H11 | Como personal de seguridad quiero verificar autenticidad en tiempo real para evitar fraude. | Verificación instantánea; alerta ante boletos inválidos o duplicados. | M |
| H12 | Como aficionado quiero saber el estado de la fila de mi puerta para elegir la mejor. | Indicador de afluencia por puerta; sugerencia de acceso alternativo. | S |


### 6.6. E5 — Geolocalización y navegación

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H13 | Como aficionado quiero navegar hasta mi asiento para no perderme en el recinto. | Ruta a la puerta y sección; “tú estás aquí”; opción de ruta accesible. | M |
| H14 | Como usuario quiero encontrar servicios cercanos (baños, comida, salidas) para mi comodidad. | Puntos de interés filtrables; distancia y tiempo estimado. | S |
| H15 | Como turista quiero orientarme fuera del estadio para llegar y volver con facilidad. | Mapa exterior, transporte y rutas recomendadas según congestión. | S |


### 6.7. E6 — Planificación de viaje

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H16 | Como aficionado quiero un itinerario unificado para organizar mi viaje en un solo lugar. | Vuelos, hospedaje, partidos y traslados en una línea de tiempo. | S |
| H17 | Como turista quiero reservar servicios asociados para no usar varias apps. | Acceso a hospedaje, transporte y actividades desde la plataforma. | C |
| H18 | Como usuario quiero recomendaciones de actividades para aprovechar mi estancia. | Sugerencias por intereses, ciudad y disponibilidad de tiempo. | C |


### 6.8. E7 — Notificaciones y seguridad

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H19 | Como aficionado quiero recibir alertas de seguridad para reaccionar a tiempo. | Notificaciones priorizadas; instrucciones claras; canal destacado. | M |
| H20 | Como usuario quiero avisos de cambios operativos para no verme afectado. | Apertura de puertas, horarios y rutas; en tiempo real. | S |
| H21 | Como aficionado quiero recomendaciones personalizadas (IA) para mejorar mi experiencia. | Rutas sin congestión, sugerencias y beneficios según mi contexto. | S |


### 6.9. E8 — Accesibilidad y multilingüe

| ID | Como… quiero… para… | Criterios de aceptación | Prior. |
| --- | --- | --- | --- |
| H22 | Como turista quiero usar la app en mi idioma para entender toda la información. | Selección de idioma; contenidos localizados; moneda local. | M |
| H23 | Como adulto mayor quiero texto grande y alto contraste para leer con comodidad. | Ajustes de tamaño y contraste; persistencia de preferencias. | M |
| H24 | Como persona con discapacidad visual quiero compatibilidad con lector de pantalla para navegar autónomamente. | Etiquetas, foco lógico y gestos compatibles con VoiceOver/TalkBack. | M |


# 7. Casos de uso (use cases)

Descripción de las interacciones entre los actores y el sistema para alcanzar objetivos concretos.

## 7.1. Diagrama de casos de uso (descripción)

El sistema contempla varios actores que participan en distintos casos de uso. La siguiente tabla resume la relación actor–caso de uso; los casos principales se especifican en detalle a continuación.

| Actor | Casos de uso en los que participa |
| --- | --- |
| Aficionado | Registrarse · Comprar entrada · Gestionar boletos · Acceder al estadio · Navegar en el recinto · Planificar viaje · Recibir notificaciones · Configurar accesibilidad e idioma. |
| Personal de seguridad | Validar autenticidad de boleto · Recibir alerta de incidente · Verificar acceso (rostro/QR). |
| Admin. de estadio | Monitorear afluencia · Gestionar aperturas y accesos · Emitir avisos operativos. |
| Sistema de IA | Predecir picos de demanda · Recomendar rutas · Generar sugerencias personalizadas. |
| Transporte / Patrocinador | Consultar datos de afluencia · Publicar beneficios y activaciones. |


## 7.2. Especificación de casos de uso principales

### CU-01 — Comprar entrada

| Campo | Descripción |
| --- | --- |
| Actor principal | Aficionado |
| Precondiciones | El usuario tiene cuenta y sesión iniciada. |
| Postcondiciones | La entrada queda registrada y el boleto digital disponible en la billetera. |
| Flujo principal | 1. El usuario busca un partido aplicando filtros. <br> 2. Selecciona el partido y abre el mapa de asientos. <br> 3. Elige sección, categoría y asientos (juntos si es grupo). <br> 4. Confirma el resumen de compra. <br> 5. Realiza el pago seguro. <br> 6. El sistema confirma y genera el boleto con QR dinámico. |
| Flujos alternativos | • Si el usuario no ha iniciado sesión, el sistema solicita autenticación. <br> • El usuario guarda el partido como favorito para comprar más tarde. |
| Excepciones | • Pago rechazado: se muestra el error y se permite reintentar con otro medio. <br> • Asientos no disponibles: se sugieren alternativas equivalentes. |


### CU-02 — Acceder al estadio

| Campo | Descripción |
| --- | --- |
| Actor principal | Aficionado / Personal de seguridad |
| Precondiciones | El usuario posee un boleto válido y está en la sede. |
| Postcondiciones | El acceso se concede o deniega y se actualiza el estado del boleto. |
| Flujo principal | 1. El usuario llega a la puerta indicada por la app. <br> 2. Selecciona método de acceso: QR dinámico o reconocimiento facial. <br> 3. El sistema valida la autenticidad en tiempo real. <br> 4. Se concede el acceso y se muestra confirmación. <br> 5. La app despliega el mapa interior hacia el asiento. |
| Flujos alternativos | • El usuario cambia de método de acceso (de rostro a QR). <br> • Acceso por puerta alternativa sugerida por menor afluencia. |
| Excepciones | • Boleto inválido o duplicado: se deniega y se notifica a seguridad. <br> • Sin conexión: el QR offline permite la validación local. |


### CU-03 — Recibir alerta de seguridad

| Campo | Descripción |
| --- | --- |
| Actor principal | Aficionado / Admin. de estadio |
| Precondiciones | El usuario tiene notificaciones activas y está cerca o dentro de la sede. |
| Postcondiciones | El usuario recibe la alerta y la información para actuar. |
| Flujo principal | 1. El sistema (IA/operación) detecta un riesgo o cambio relevante. <br> 2. Genera una notificación priorizada por categoría. <br> 3. El usuario recibe la alerta destacada con instrucciones. <br> 4. El usuario sigue la recomendación (p. ej., cambiar de puerta). |
| Flujos alternativos | • El usuario consulta el historial de notificaciones. <br> • El usuario filtra por categoría (seguridad, operación, para ti). |
| Excepciones | • Notificaciones desactivadas: se muestra un aviso visible al abrir la app. |


# 8. Requisitos del sistema

Requisitos funcionales (qué debe hacer el sistema) y no funcionales (cómo debe comportarse en calidad).

## 8.1. Requisitos funcionales (RF)

| ID | Módulo | Requisito funcional |
| --- | --- | --- |
| RF-01 | Cuenta | Permitir registro, inicio de sesión seguro (2FA/biometría) y gestión de perfil. |
| RF-02 | Entradas | Buscar partidos, seleccionar asientos en mapa interactivo y procesar pagos seguros. |
| RF-03 | Billetera | Emitir boletos digitales con QR dinámico y gestionar grupos familiares. |
| RF-04 | Acceso | Validar el ingreso mediante QR dinámico y reconocimiento facial en tiempo real. |
| RF-05 | Seguridad | Verificar autenticidad de entradas y registrar comportamientos sospechosos. |
| RF-06 | Mapa | Ofrecer geolocalización y navegación dentro y fuera del recinto, con rutas accesibles. |
| RF-07 | Notificaciones | Enviar alertas de seguridad, cambios operativos y recomendaciones personalizadas. |
| RF-08 | Viaje | Planificar itinerarios y reservar servicios asociados (vuelos, hospedaje, transporte). |
| RF-09 | IA | Anticipar picos de demanda, recomendar rutas y generar sugerencias por intereses. |
| RF-10 | Idioma | Proveer soporte multilingüe y contenidos localizados por ciudad y país. |


## 8.2. Requisitos no funcionales (RNF)

| Categoría | Requisito de calidad |
| --- | --- |
| Usabilidad | Interfaz intuitiva; tareas clave en pocos pasos; curva de aprendizaje mínima (SUS ≥ 80). |
| Accesibilidad | Cumplir WCAG 2.1 nivel AA: contraste, texto escalable, lectores de pantalla y navegación por foco. |
| Rendimiento | Tiempos de respuesta < 2 s en acciones clave; validación de acceso en segundos. |
| Seguridad | Cifrado de datos de extremo a extremo, 2FA, QR dinámico y protección antifraude. |
| Escalabilidad | Soportar millones de usuarios concurrentes durante picos del torneo. |
| Disponibilidad | Alta disponibilidad (≥ 99,9%) y funcionamiento offline del boleto. |
| Compatibilidad | iOS y Android; diseño responsive y adaptable a distintos dispositivos. |
| Privacidad | Cumplimiento normativo y manejo responsable de datos biométricos y personales. |
| Internacionalización | Múltiples idiomas, zonas horarias y monedas según país sede. |


# 9. Arquitectura de información

Organización de los contenidos y funcionalidades en una estructura clara, predecible y fácil de recorrer.

## 9.1. Mapa del sitio (sitemap)

## 9.2. Principios de organización
- Centrada en tareas: cada sección responde a un objetivo claro del usuario (comprar, acceder, orientarse, viajar, gestionar).
- Mínimo esfuerzo: las acciones más frecuentes están a uno o dos toques desde el inicio.
- Consistencia: patrones, nombres e iconos uniformes en toda la app.
- Transversalidad: seguridad, notificaciones, multilingüe y recomendaciones disponibles desde cualquier punto.

## 9.3. Modelo de navegación

La navegación principal se resuelve con una barra inferior de cinco destinos persistentes, que cubre los trabajos esenciales del aficionado sin sobrecargar la interfaz:

| Destino | Función |
| --- | --- |
| 🏠 Inicio | Resumen personalizado: próximo partido, accesos rápidos y recomendaciones. |
| 🎟️ Billetera | Boletos digitales, acceso al estadio y gestión de grupo. |
| 🗺️ Mapa | Geolocalización, navegación y servicios dentro y fuera del recinto. |
| ✈️ Viaje | Itinerario, reservas y recomendaciones turísticas. |
| 👤 Perfil | Cuenta, idioma, accesibilidad y configuración. |


# 10. Flujos de navegación (user flows)

Representación paso a paso de los recorridos clave, incluyendo puntos de decisión y caminos alternativos.

## 10.1. Flujo 1 — Registro → compra de entrada → boleto digital

El usuario se incorpora mediante un onboarding breve que define idioma y preferencias, crea su cuenta con autenticación segura y compra su entrada seleccionando asientos en el mapa interactivo. Antes del pago, el sistema verifica la sesión; si requiere validación adicional (2FA), la solicita. Tras el pago seguro, recibe la confirmación y el boleto con QR dinámico queda disponible en su billetera.

## 10.2. Flujo 2 — Llegada y acceso al estadio

Al llegar, la app notifica la puerta asignada y la mejor ruta según la afluencia. El usuario navega hasta la puerta y elige el método de acceso: QR dinámico o reconocimiento facial. El sistema valida la autenticidad en tiempo real; si el boleto es válido y no se detectan riesgos, concede el acceso y muestra el mapa interior. En caso contrario, alerta al personal de seguridad.

## 10.3. Otros flujos relevantes
- Planificación de viaje: Inicio → Viaje → añadir vuelo/hospedaje/traslado → itinerario unificado → recordatorios.
- Navegación en sede: Mapa → buscar servicio o asiento → ruta accesible → navegación “tú estás aquí”.
- Gestión de grupo familiar: Billetera → grupo → añadir miembro → transferir boleto → confirmación.

# 11. Sistema de diseño (design system)

Lenguaje visual y biblioteca de componentes que garantizan coherencia, accesibilidad e identidad del Mundial 2026 en toda la plataforma.

## 11.1. Identidad visual del Mundial 2026

La identidad se inspira en la marca oficial del torneo y en la pelota Adidas Trionda, cuyo nombre significa “tres olas”. El sistema retoma tres elementos: el concepto de “La Ola” (formas fluidas y ondulantes que conectan a los tres países), la tricromía de las naciones anfitrionas (rojo por Canadá, azul por Estados Unidos y verde por México) y los acentos en oro en homenaje al trofeo. El número “26” funciona como sello gráfico recurrente.

| Principio de marca <br> Una identidad vibrante y unificadora: tres países, una sola ola. El color celebra la diversidad; el oro aporta la jerarquía del campeón; la ola conecta cada pantalla con la energía del torneo. |
| --- |


## 11.2. Paleta de colores

| Color | Hex | Uso principal |
| --- | --- | --- |
| Rojo · Canadá | #E2231A | Acentos, alertas y categoría visual. |
| Azul · USA | #0B5FB0 | Color primario de acción e interacción. |
| Verde · México | #11A14A | Estados de éxito, confirmación y disponibilidad. |
| Oro · Trofeo | #D8A93A | Beneficios, distinciones y detalles premium. |
| Tinta · UI | #0E1726 | Texto principal y fondos oscuros de marca. |
| Gradiente “La Ola” | Tricolor | Identidad principal: cabeceras, boletos y elementos hero. |


Contraste: todas las combinaciones de texto/fondo cumplen una relación mínima de 4.5:1 (WCAG AA), validada para los modos estándar y de alto contraste.

## 11.3. Tipografía

Se emplea una familia geométrica sans-serif de gran legibilidad, alineada con el tono moderno y global del torneo (p. ej., un display para titulares y Noto Sans como tipografía de trabajo multilingüe). La escala tipográfica es jerárquica y escalable para soportar el ajuste de “texto grande”.

| Estilo | Tamaño / Peso | Uso |
| --- | --- | --- |
| Display / H1 | 28–34 · Bold | Titulares y pantallas hero. |
| Título / H2 | 20–24 · Bold | Encabezados de sección. |
| Cuerpo | 15–16 · Regular | Texto general y descripciones. |
| Etiqueta / Caption | 11–13 · Medium | Metadatos, ayudas y leyendas. |


## 11.4. Grid, espaciado y radios
- Sistema de espaciado basado en múltiplos de 8 px (8/16/24/32) para ritmo visual consistente.
- Esquinas redondeadas (radios de 12–22 px) que aportan amabilidad y modernidad.
- Áreas táctiles mínimas de 44×44 px para garantizar accesibilidad motriz.

## 11.5. Iconografía e ilustración

Iconos de trazo claro y significado universal, acompañados siempre de etiquetas de texto para no depender solo del color. Las ondas y el sello “26” se utilizan como motivos gráficos de marca en cabeceras y boletos.

## 11.6. Biblioteca de componentes

| Componente | Descripción y estados |
| --- | --- |
| Botón | Primario (tinta), de acento (azul), gradiente “La Ola” y secundario (contorno). Estados: normal, presionado, deshabilitado. |
| Campo de entrada | Con etiqueta, ícono, ayuda y validación; indicador de fortaleza para contraseñas. |
| Tarjeta (card) | Contenedor de información con sombra suave; variantes hero, de servicio y de notificación. |
| Chip / etiqueta | Filtros y estados (IA, accesible, disponible) con color semántico. |
| Barra inferior | Cinco destinos con indicador de selección y áreas táctiles amplias. |
| Segmented control | Conmutación entre vistas o métodos (p. ej., rostro / QR). |
| Notificación | Tarjeta con borde de color por categoría (seguridad, operación, para ti). |


## 11.7. Accesibilidad (WCAG 2.1 AA)
- Contraste de color AA y modo de alto contraste opcional.
- Texto escalable y compatibilidad con lectores de pantalla (VoiceOver/TalkBack).
- No depender solo del color: íconos + texto y mensajes de estado explícitos.
- Navegación por foco lógica, gestos alternativos y retroalimentación háptica.

# 12. Diseño de vistas / wireframes (pantallas)

Wireframes de alta fidelidad de las pantallas principales. Cada vista incluye su objetivo, estructura, componentes, interacción y decisiones UX, con identidad del Mundial 2026.

## 12.1. Enfoque: de wireframe a alta fidelidad

El diseño parte de wireframes de baja fidelidad (estructura y jerarquía) y evoluciona a alta fidelidad aplicando el sistema de diseño: color de marca, tipografía, componentes y microinteracciones. Todas las pantallas siguen principios de simplicidad, consistencia, accesibilidad y mínimo esfuerzo, pensadas para dispositivos móviles (iOS/Android) y para los distintos perfiles de usuario.

## 12.2. Bienvenida / Onboarding

Objetivo. Presentar la marca del Mundial, comunicar la propuesta de valor y permitir registrarse o iniciar sesión, definiendo el idioma desde el primer contacto.

Estructura

Hero con gradiente “La Ola”, sello “26” y banderas de los tres países; titular y subtítulo de valor; selector de idioma; indicadores de paso; acciones principales.

Componentes

Botón “Crear mi cuenta” (gradiente), botón secundario “Ya tengo cuenta”, selector de idioma, banderas y paginación de onboarding.

Interacción

El usuario explora 3 diapositivas, selecciona idioma y elige crear cuenta o iniciar sesión.

Decisiones UX / accesibilidad

Mensaje claro y jerarquía visual fuerte; idioma disponible desde el inicio para el turista internacional; alto contraste de los botones sobre el fondo.

## 12.3. Registro y autenticación

Objetivo. Crear la cuenta mediante un proceso seguro, transmitiendo confianza en el manejo de datos.

Estructura

Barra superior con progreso (paso 1 de 2); campos de correo y contraseña; indicador de fortaleza; aviso de seguridad; opciones de registro social y biométrico.

Componentes

Campos con etiqueta e ícono, medidor de contraseña, callout de seguridad (2FA y cifrado), botones de Google/Apple/biometría.

Interacción

El usuario completa los campos, observa la fortaleza de la contraseña y continúa; puede usar registro social o huella/rostro.

Decisiones UX / accesibilidad

Validación en tiempo real; refuerzo de confianza con el aviso de cifrado; reduce fricción con autenticación biométrica y social.

## 12.4. Inicio personalizado (Home)

Objetivo. Ofrecer un resumen personalizado con el próximo partido, accesos rápidos y recomendaciones inteligentes.

Estructura

Saludo personalizado; tarjeta hero del próximo partido; accesos rápidos (entradas, estadios, viaje, para ti); recomendación con IA; barra de navegación inferior.

Componentes

Tarjeta hero con gradiente, accesos rápidos con íconos, tarjeta de recomendación, campana de notificaciones con badge, tab bar de 5 destinos.

Interacción

Toque en la tarjeta para ver el boleto; accesos rápidos a tareas frecuentes; “Ver todo” en recomendaciones.

Decisiones UX / accesibilidad

Prioriza la acción más probable (ver próximo partido); accesos a un toque; recomendación contextual basada en IA y horario.

## 12.5. Compra · Mapa de asientos

Objetivo. Permitir elegir asientos de forma visual e intuitiva, con categorías y precios claros.

Estructura

Resumen del partido; mapa del estadio por secciones y tribunas; leyenda de estados; selector de categorías con precios; barra de compra fija (sticky).

Componentes

Mapa interactivo, leyenda de color (seleccionado/disponible/agotado), control segmentado de categorías, resumen con total y botón de pago.

Interacción

El usuario toca secciones, ve precios por categoría, confirma asientos juntos y continúa al pago.

Decisiones UX / accesibilidad

Color semántico para estados; confirmación de “asientos juntos” para grupos; barra de compra siempre visible para reducir la carga cognitiva.

## 12.6. Billetera · Boleto QR dinámico

Objetivo. Mostrar el boleto digital protegido con QR dinámico y la información esencial de acceso.

Estructura

Tarjeta de boleto con cabecera de marca y enfrentamiento; código QR con temporizador de renovación; datos de sección, asiento y puerta; gestión de grupo; añadir a wallet.

Componentes

Boleto visual con perforación, QR dinámico, chip de renovación, bloque de datos, tarjeta de grupo familiar, botón de wallet.

Interacción

El QR se renueva por tiempo; el usuario puede transferir un boleto del grupo o añadirlo a la wallet del teléfono.

Decisiones UX / accesibilidad

El QR dinámico previene fraude y captura; alto contraste del código; funciona sin conexión para el acceso.

## 12.7. Acceso · QR + reconocimiento facial

Objetivo. Agilizar el ingreso al estadio mediante validación en tiempo real, reduciendo filas y fraude.

Estructura

Estado de la puerta y la fila; marco de escaneo facial con guías; mensaje de verificación de autenticidad; conmutador rostro/QR; tiempo estimado de ingreso.

Componentes

Marco de captura con esquinas activas, línea de escaneo, control segmentado de método, chips de estado y seguridad.

Interacción

El usuario centra su rostro o muestra el QR; el sistema valida y concede acceso en segundos.

Decisiones UX / accesibilidad

Doble método para inclusión y respaldo; feedback claro del proceso; transmite seguridad sin generar ansiedad.

## 12.8. Mapa interactivo y geolocalización

Objetivo. Orientar al usuario dentro y fuera del recinto, mostrando su asiento, servicios y rutas.

Estructura

Mapa con buscador; filtros (mi puerta, baños, comida, accesibilidad); marcadores de servicios; “tú estás aquí”; tarjeta inferior con distancia, tiempo y ruta accesible.

Componentes

Buscador con voz, chips de filtro, pines de POI, indicador de ubicación, tarjeta deslizable y botón “Iniciar navegación”.

Interacción

El usuario busca o filtra servicios, ve la ruta a su asiento y puede iniciar la navegación guiada.

Decisiones UX / accesibilidad

Opción de ruta accesible siempre visible; tiempos y distancias claros; búsqueda por voz para manos ocupadas.

## 12.9. Planificador de viaje / Itinerario

Objetivo. Unificar vuelos, hospedaje, partidos y traslados en una sola línea de tiempo.

Estructura

Tarjeta resumen del viaje (noches, partidos, reservas, estado); línea de tiempo cronológica con cada hito; sugerencias de la IA; navegación inferior.

Componentes

Tarjeta resumen con gradiente, timeline con íconos por tipo, chips de estado (OK / boleto / IA), botón para añadir elementos.

Interacción

El usuario revisa su itinerario, añade elementos y recibe traslados sugeridos por la IA.

Decisiones UX / accesibilidad

Reduce la fragmentación al integrar todo el viaje; estado visual por hito; sugerencias proactivas según horario y congestión.

## 12.10. Notificaciones inteligentes

Objetivo. Centralizar alertas de seguridad, cambios operativos y recomendaciones priorizadas por categoría.

Estructura

Filtros por tipo (todas, seguridad, operación, para ti); tarjetas de notificación con borde de color por categoría, tiempo y acción.

Componentes

Control segmentado, tarjetas con ícono y borde semántico, estados leído/no leído, acción rápida “Leer todo”.

Interacción

El usuario filtra por categoría y toca una alerta para ver detalle o ejecutar la acción sugerida.

Decisiones UX / accesibilidad

Jerarquía por color y prioridad (seguridad en rojo); mensajes accionables y breves; no depende solo del color (ícono + texto).

## 12.11. Perfil · Accesibilidad y multilingüe

Objetivo. Gestionar la cuenta, el idioma, la moneda, las opciones de accesibilidad y el grupo familiar.

Estructura

Cabecera de perfil con nivel de fidelización; secciones de idioma y región; accesibilidad (texto grande, alto contraste, lector de pantalla); grupo familiar.

Componentes

Tarjeta de perfil, listas con conmutadores (toggles), chips de estado, acceso a gestión de grupo.

Interacción

El usuario cambia idioma/moneda, activa ajustes de accesibilidad y administra los boletos del grupo.

Decisiones UX / accesibilidad

Pone la accesibilidad y el idioma en primer plano; preferencias persistentes; controles grandes y etiquetados.

# 13. Prototipo interactivo en Figma

Guía para materializar las vistas anteriores en un prototipo navegable en Figma, tal como solicita el caso.

## 13.1. Estructura del archivo

Se recomienda organizar el archivo de Figma en páginas para mantener el orden y facilitar la presentación:
- 🎨 Design System: estilos de color, tipografía, grid y la librería de componentes.
- 🧩 Components: botones, campos, tarjetas, chips, barra de navegación y notificaciones (con variants).
- 📱 Wireframes (Lo-Fi): estructura en gris de cada pantalla.
- 🖼️ UI (Hi-Fi): las 10 pantallas finales con identidad del Mundial.
- 🔗 Prototype: los frames conectados que se presentan al evaluar.

## 13.2. Flujos a prototipar (conexiones)

| Flujo | Conexión de pantallas (frames) |
| --- | --- |
| Compra | Onboarding → Registro → Home → Mapa de asientos → (pago) → Billetera/QR. |
| Acceso | Home → Billetera/QR → Acceso (rostro/QR) → Mapa interior. |
| Viaje | Home → Viaje (itinerario) → añadir elemento → confirmación. |
| Soporte | Cualquier pantalla → Notificaciones · Perfil (idioma/accesibilidad). |


## 13.3. Componentes y librería
- Usar Auto Layout para que botones, listas y tarjetas se adapten al contenido.
- Crear Components y Variants para estados (normal/activo/deshabilitado) y reutilizarlos.
- Definir Color Styles y Text Styles con la paleta y la escala tipográfica del sistema.
- Aplicar una grilla de 8 px y márgenes laterales consistentes (16–20 px).

## 13.4. Guía paso a paso
- Crear el archivo y un frame base de móvil (390 × 844).
- Definir Color Styles y Text Styles a partir de la sección 11 (Sistema de diseño).
- Construir los componentes base (botón, campo, tarjeta, chip, tab bar).
- Diseñar primero los wireframes Lo-Fi y luego las 10 pantallas Hi-Fi.
- Conectar los frames con interacciones (On tap → Navigate to) siguiendo los flujos 13.2.
- Agregar microinteracciones (Smart Animate) en transiciones y el QR dinámico.
- Activar el modo Presentación y validar cada flujo de principio a fin.

| Sugerencia de presentación <br> Demuestra el prototipo recorriendo dos flujos completos —comprar una entrada y acceder al estadio— para evidenciar de extremo a extremo cómo la plataforma resuelve la problemática del caso. |
| --- |


# 14. Evaluación de usabilidad

Marco para validar que la solución es usable, accesible y satisfactoria, asegurando el enfoque centrado en el usuario.

## 14.1. Heurísticas de Nielsen aplicadas

| Heurística | Cómo se aplica en la plataforma |
| --- | --- |
| Visibilidad del estado | Estado de la fila, temporizador del QR, progreso de registro y confirmaciones. |
| Relación con el mundo real | Lenguaje del aficionado, banderas, mapas reales y términos del torneo. |
| Control y libertad | Retroceso claro, cambio de método de acceso y edición de itinerario. |
| Consistencia y estándares | Sistema de diseño único: patrones, íconos y nombres uniformes. |
| Prevención de errores | Validación de campos, asientos juntos garantizados, confirmaciones de pago. |
| Reconocer antes que recordar | Accesos rápidos, recomendaciones y datos del boleto siempre visibles. |
| Flexibilidad y eficiencia | Biometría, wallet del teléfono y rutas sugeridas por IA. |
| Estética y minimalismo | Interfaz limpia, jerarquía clara y foco en la tarea principal. |
| Ayuda ante errores | Mensajes claros con solución (reintentar pago, puerta alternativa). |
| Ayuda y documentación | Ayuda contextual, soporte multilingüe y onboarding guiado. |


## 14.2. Plan de pruebas de usabilidad
- Objetivo: validar que los usuarios completan las tareas clave sin ayuda y con satisfacción.
- Participantes: 5–8 usuarios por persona (aficionado digital, familia, adulto mayor, usuario de lector de pantalla, turista).
- Tareas: registrarse, comprar una entrada, acceder al estadio, navegar a un servicio y cambiar el idioma.
- Método: pruebas moderadas con pensamiento en voz alta sobre el prototipo de Figma.

## 14.3. Métricas y KPIs de UX

| Métrica | Descripción | Meta |
| --- | --- | --- |
| Tasa de éxito | % de tareas completadas sin ayuda. | ≥ 90% |
| Tiempo en tarea | Tiempo para comprar una entrada / acceder. | Reducción |
| SUS | Escala de usabilidad del sistema. | ≥ 80 |
| Errores | Número de errores por tarea. | Mínimo |
| Accesibilidad | Cumplimiento de criterios WCAG 2.1 AA. | 100% |
| Satisfacción (CSAT) | Valoración subjetiva del usuario. | ≥ 4.5/5 |


# 15. Conclusiones y recomendaciones

## 15.1. Conclusiones

La solución propuesta responde de forma integral al desafío del caso: transforma una experiencia fragmentada en una plataforma digital centralizada, simple para el aficionado, segura para la organización e inteligente para la operación de cada sede. El enfoque de Diseño Centrado en el Usuario permitió partir de necesidades reales —recogidas en personas, mapa de empatía y journey— y traducirlas en funcionalidades concretas mediante historias de usuario, casos de uso y requisitos.

El sistema de diseño, inspirado en la identidad del Mundial 2026 y la pelota Trionda, aporta una experiencia coherente, accesible y memorable. Las vistas de alta fidelidad y los flujos de navegación demuestran cómo la plataforma resuelve la compra de entradas, el acceso ágil y seguro, la orientación en las sedes, la planificación del viaje y la comunicación en tiempo real, cumpliendo con accesibilidad (WCAG 2.1 AA), rendimiento y soporte multilingüe.

## 15.2. Recomendaciones
- Validar el prototipo con usuarios reales de cada persona antes del desarrollo.
- Priorizar las historias “Must” para un producto mínimo viable enfocado en compra y acceso.
- Definir tempranamente la gobernanza de datos biométricos y privacidad.
- Iterar el sistema de diseño con pruebas de accesibilidad continuas.
- Establecer métricas de UX en producción para mejorar de forma continua.

# 16. Referencias

Marco conceptual y estándares aplicados en el proyecto:
- FIFA. (2025–2026). FIFA World Cup 2026™ — Marca e identidad oficial del torneo.
- Adidas. (2025). Trionda — Balón oficial de la FIFA World Cup 2026.
- Nielsen, J. (1994). 10 Usability Heuristics for User Interface Design. Nielsen Norman Group.
- W3C. (2018). Web Content Accessibility Guidelines (WCAG) 2.1.
- Norman, D. (2013). The Design of Everyday Things. Basic Books.
- IDEO. (2015). The Field Guide to Human-Centered Design.
- ISO 9241-210. Ergonomía de la interacción persona-sistema — Diseño centrado en el usuario.

# Anexo · Lista de verificación del caso

Relación entre lo solicitado por el caso y la sección del documento donde se desarrolla:

| Requerimiento del caso | Sección | Estado |
| --- | --- | --- |
| Analizar la problemática | Sección 2 | ✓ |
| Identificar actores y necesidades | Sección 3 | ✓ |
| Definir perfiles de usuario (personas) | Sección 4 | ✓ |
| Elaborar historias de usuario | Sección 6 | ✓ |
| Proponer casos de uso | Sección 7 | ✓ |
| Requisitos funcionales y no funcionales | Sección 8 | ✓ |
| Diseñar flujos de navegación | Secciones 9 y 10 | ✓ |
| Construir wireframes | Sección 12 | ✓ |
| Prototipo interactivo en Figma | Sección 13 (guía) | ✓ |


| Cierre <br> Este documento entrega la solución UX/UI completa del caso, lista para sustentar y para construir el prototipo en Figma. Tres países, una sola ola. #Somos26 |
| --- |

