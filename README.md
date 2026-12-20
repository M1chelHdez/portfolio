# Portafolio Personal

Portafolio web desarrollado con Angular para presentar mi perfil profesional, habilidades técnicas y proyectos de desarrollo de software.

🌐 **Demo:** https://portfolio-utp.pages.dev/

## Sobre el proyecto

Este portafolio reúne algunos de mis proyectos y experiencias de desarrollo, mostrando soluciones web que integran tecnologías frontend y backend.

El objetivo es ofrecer una experiencia visual moderna, intuitiva, adaptable a distintos dispositivos y con acceso directo a las demostraciones y repositorios de cada proyecto.

## Tecnologías utilizadas

- **Angular 18** – Framework frontend.
- **TypeScript** – Lenguaje de programación.
- **HTML5** – Estructura de la aplicación.
- **SCSS** – Estilos y diseño responsivo.
- **Git y GitHub** – Control de versiones y repositorio.
- **Cloudflare Pages** – Despliegue y alojamiento.
- **Cloudflare Pages Functions** – Procesamiento del formulario de contacto.
- **Resend** – Servicio de envío de correos electrónicos.

## Funcionalidades

- Presentación profesional y perfil de desarrollo.
- Sección de tecnologías y habilidades.
- Portafolio de proyectos con información detallada.
- Galerías de capturas de los proyectos.
- Enlaces a demostraciones y repositorios de GitHub.
- Diseño adaptable a dispositivos móviles, tabletas y escritorio.
- Animaciones e interacciones visuales.
- Formulario de contacto con validaciones.
- Integración de envío de mensajes mediante Resend.

## Proyectos destacados

### RITUAL Barber Club
Sitio web comercial para una barbería, con identidad visual personalizada, catálogo de servicios, galería, asistente conversacional e integración con WhatsApp.

- Demo: https://ritual-barber-studio-p7j6kjzxj-m1chelhdez.vercel.app/#inicio
- Repositorio: https://github.com/M1chelHdez/ritual-barber-studio

### GymFlow – Gym Management System
Plataforma web para la administración de gimnasios, con gestión de socios, membresías, inventario, ventas y finanzas.

- Demo: https://gymflow-dgl.pages.dev/login
- Repositorio: https://github.com/M1chelHdez/GymFlow

## Instalación y ejecución local

### Requisitos previos

- Node.js 20 o superior.
- npm.
- Git.
- Angular CLI 18.

### Clonar el repositorio

```bash
git clone https://github.com/M1chelHdez/portfolio.git
cd portfolio
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar el servidor de desarrollo

```bash
ng serve
```

Abrir en el navegador:

```text
http://localhost:4200/
```

La aplicación se actualizará automáticamente al guardar cambios en los archivos fuente.

## Configuración del formulario de contacto

El formulario utiliza una Cloudflare Pages Function para procesar las solicitudes y comunicarse con Resend.

Para ejecutarlo localmente, se requiere configurar un archivo `.dev.vars` en la raíz del proyecto:

```env
RESEND_API_KEY=tu_api_key
CONTACT_TO=tu_correo_destino
```

**Importante:** no subir `.dev.vars` al repositorio. Las credenciales de producción se configuran como variables y secretos en Cloudflare Pages.

## Compilación de producción

Ejecutar:

```bash
npm run build
```

Los archivos compilados se generan en:

```text
dist/portfolio/browser/
```

## Despliegue

El proyecto está alojado en Cloudflare Pages y conectado al repositorio de GitHub.

La rama de producción es `master`. Los cambios enviados a esta rama pueden iniciar automáticamente un nuevo despliegue.

## Autor

Desarrollado por **Michel Hernández**.

GitHub: https://github.com/M1chelHdez

---

*Portafolio personal de desarrollo de software.*