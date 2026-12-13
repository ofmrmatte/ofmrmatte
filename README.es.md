# Matheus Ferreira Folgado

[Português](README.md) · **Español**

### Administración de empresas · Gestión de procesos · Tecnología

Titulado universitario en Administración de Empresas, con más de tres años de experiencia en tareas administrativas, atención al cliente y apoyo a operaciones. En logística de última milla, he trabajado con análisis de prefacturación, planificación de rutas, seguimiento de conductores, prevención de pérdidas e indicadores operativos.

En proyectos independientes, desarrollo sistemas, integro datos y automatizo procesos administrativos y logísticos. Actualmente curso un posgrado en Inteligencia Artificial para Desarrolladores.

## Experiencia profesional

- **Auxiliar administrativo I | Transporte y logística:** análisis de prefacturación, tarifas de transporte, descuentos y discrepancias; seguimiento de rutas, bases operativas y conductores; apoyo a cierres y a la mejora de procesos.
- **Asistente de atención al cliente | Área Azul:** atención multicanal, validación documental, apertura y cierre del establecimiento, registros financieros en TOTVS y clasificación de centros de coste.
- **Prácticas administrativas | Ayuntamiento de São Sebastião:** organización de documentos, actualización de bases de datos, atención telefónica y apoyo a distintos departamentos.

## Competencias y tecnologías

- **Gestión y operaciones:** Excel, Google Sheets, TOTVS, Wickos, análisis de datos, indicadores (KPI), requisitos y reglas de negocio.
- **Desarrollo y datos:** JavaScript, TypeScript, React, Next.js, Node.js, C#/.NET, HTML, CSS, Tailwind CSS, SQL, PostgreSQL, Supabase y API REST.
- **Calidad e infraestructura:** Git/GitHub, GitHub Actions, Vitest, Playwright, CI/CD, Railway, Vercel y desarrollo asistido por IA.

## Proyectos destacados

### ARCHI

**Prototipo de plataforma modular de gestión operativa**

Proyecto independiente que reúne módulos administrativos y operativos en una sola interfaz. El prototipo explora la autenticación, el control de acceso por perfil y la integración de módulos, entre ellos prevención de pérdidas y atención al cliente.

### MLDDS: automatización de procesos logísticos

Aplicación de escritorio para automatizar procesos logísticos, aplicar reglas de negocio, integrar datos, planificar rutas, validar información y mantener la trazabilidad operativa.

**Tecnologías:** C# · .NET 8 · WPF · Integración de datos · Automatización

### Sitio web de ALC & Pereira Filho

Prototipo de un sitio web institucional para la empresa de transporte, concebido como propuesta para sustituir su página web. El proyecto no siguió adelante y quedó en fase de prototipo.

## Diseño y funcionamiento del portafolio

El portafolio utiliza un diseño editorial en tonos grafito y plata, con una oficina 3D de fondo y el contenido superpuesto. El proyecto `archviz-dev-office.zip` se conserva en `integrations/office-background/`, y la versión compilada está en `public/office/`.

- **GSAP ScrollTrigger:** la cámara se mantiene fija hasta la mitad de la página, se acerca al puesto de trabajo en la segunda mitad y vuelve al encuadre centrado al final. El recorrido se puede invertir al desplazarse y no utiliza una órbita automática ni zoom por CSS.
- **GSAP en el contenido:** anima la trayectoria profesional y la metodología al entrar en pantalla, y añade perspectiva a la presentación de ARCHI.
- **Motion for React:** controla la aparición de los títulos y la barra de progreso de lectura.
- **Escena 3D:** Three.js y React Three Fiber dentro de un iframe local, que aísla React 18 de React 19. La escena usa texturas legibles, lluvia suave, hasta 30 fps en ordenador y 24 en móvil, carga diferida y pausa en pestañas inactivas.
- **Accesibilidad:** respeta `prefers-reduced-motion` y permite leer el contenido sin depender de las animaciones.
- **Identidad visual:** conserva el monograma `MF` del kit de marca local.
- **Publicación:** Railway, servicio `ofmrmatte`, rama `main`.

El logotipo de la sección inicial conserva sus dimensiones de 440 px en ordenador, 290 px en tableta y 230 px en móvil, sin animación ascendente. Después del contacto, `#imersao` muestra el acercamiento al puesto de trabajo sin tarjetas sobre los monitores. La sección final `#escritorio` ocupa 160svh y muestra la oficina a pantalla completa, con cámara fija, cabecera oculta y una firma discreta.

Para actualizar la escena, ejecuta `npm run build:office`, guarda el código y la salida compilada en el mismo commit y ejecuta `npm run lint` y `npm run build`. Railway compila únicamente la aplicación Next.js situada en la raíz. Consulta la [guía de integración](integrations/office-background/INTEGRATION.md). Los créditos de los recursos están disponibles en el pie de página, en `/office/ASSET_CREDITS.md`.

## Formación académica

- **Titulación universitaria en Administración de Empresas (Bacharelado, Brasil)** | Centro Universitário FAM, finalizada en junio de 2026.
- **Posgrado en Inteligencia Artificial para Desarrolladores** | Faculdade Unyleya, en curso desde septiembre de 2026.

## Idiomas

Portugués nativo. Español e inglés: lectura y escritura técnica, con expresión oral en desarrollo.

## Contacto

- LinkedIn: [linkedin.com/in/mrmatte](https://linkedin.com/in/mrmatte)
- GitHub: [github.com/ofmrmatte](https://github.com/ofmrmatte)
- Portafolio: [ofmrmatte-production.up.railway.app](https://ofmrmatte-production.up.railway.app)

---

> Combino la gestión, los procesos y la tecnología para crear herramientas que resuelvan problemas operativos.

## Aplicaciones independientes en el monorepositorio

Además del portafolio Next.js, este repositorio mantiene aplicaciones independientes en `apps/`. Cada una tiene sus propias dependencias y su propio proceso de despliegue, sin modificar el servicio principal de Railway.

- **Consumo por Convicção:** directorio de declaraciones institucionales públicas de establecimientos, con búsqueda por ciudad y estado, envío anónimo de fuentes, moderación previa a la publicación y opción de impugnar una ficha. Código en [apps/consumo-por-conviccao](apps/consumo-por-conviccao), con [instrucciones de ejecución](apps/consumo-por-conviccao/README.md). Aplicación FastAPI/Python con pruebas propias en `.github/workflows/consumo-por-conviccao.yml`. **No forma parte de la compilación de Next.js en la raíz ni se ha publicado automáticamente en Railway.**
