# 🚀 Caskiuz Portfolio

Web profesional full-stack para captación de clientes freelance. Diseño moderno con Glassmorphism, Bento Grid, animaciones Framer Motion y blog con MDX.

[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=flat&logo=vercel)](https://caskiuz.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat&logo=prisma)](https://prisma.io)
[![MySQL](https://img.shields.io/badge/MySQL-Aiven-4479A1?style=flat&logo=mysql)](https://aiven.io)

---

## ✨ Features

- 🎨 **Diseño profesional** — Glassmorphism, Bento Grid, Dark/Light mode
- ⚡ **Next.js 16** — App Router, Server Components, Turbopack
- 🎬 **Animaciones** — Framer Motion con scroll reveals y parallax
- 📂 **Proyectos automáticos** — Sincronización con GitHub + Vercel API: enlaces de demo en vivo y miniaturas automáticas de cada sitio
- 🎥 **Vistas previas animadas** — Mini-ventana con el sitio en vivo (iframe) al pasar el ratón, o vídeo mp4 grabado cuando el sitio no permite incrustarse; en móvil se animan solas al hacer scroll
- 📝 **Blog MDX** — Markdown + componentes React + SEO completo
- 📞 **WhatsApp Directo** — Botón flotante con mensaje predefinido
- 📧 **Formulario de contacto** — Guarda leads en MySQL (Aiven)
- 📊 **Newsletter** — Sistema de suscripciones
- 🤝 **Programa de afiliados** — Links únicos, clics, ventas y comisiones con retiros en cripto, PayPal, Binance Pay y métodos locales (Pago Móvil 🇻🇪, Nequi/Bancolombia/Daviplata 🇨🇴, Yape 🇵🇪 y Zelle 🇺🇸)
- 🔒 **Cuentas de pago privadas** — La web pública solo muestra los métodos con sus logos; los datos de cada cuenta (emails, wallets) viven únicamente en el panel del afiliado (Catálogo) y en el admin
- 🖥️ **Panel Admin** — Dashboard para gestionar mensajes y suscriptores
- 🔍 **SEO** — Sitemap, Robots.txt, Open Graph, Schema.org
- 🗄️ **Base de datos** — MySQL en Aiven con Prisma ORM

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Lenguaje** | TypeScript |
| **Estilos** | TailwindCSS 4 |
| **Animaciones** | Framer Motion |
| **Iconos** | Lucide React |
| **Blog** | MDX + remark-gfm |
| **ORM** | Prisma |
| **Base de datos** | MySQL (Aiven) |
| **Email** | Resend (próximamente) |
| **Hosting** | Vercel |
| **Analytics** | Umami (próximamente) |

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout + SEO
│   ├── globals.css                 # Sistema de diseño (variables CSS, animaciones)
│   ├── sitemap.ts                  # Sitemap XML dinámico
│   ├── robots.ts                   # Robots.txt
│   ├── blog/
│   │   ├── page.tsx                # Blog index (5 artículos)
│   │   ├── layout.tsx              # Metadata del blog
│   │   └── [slug]/page.tsx         # Post dinámico
│   ├── admin/page.tsx              # Panel de administración
│   └── api/
│       ├── contact/route.ts        # POST → guarda en BD
│       ├── subscribe/route.ts      # POST → newsletter
│       └── github/route.ts         # GET → proxy GitHub API
├── components/
│   ├── layout/                     # Header, Footer
│   ├── sections/                   # Hero, Projects, Services, TechStack, About, Contact
│   ├── ui/                         # WhatsAppButton
│   ├── mdx/                        # MDX Components personalizados
│   └── theme-provider.tsx          # Dark/Light mode
└── lib/
    ├── utils.ts                    # cn() helper
    └── prisma/
        └── client.ts               # Singleton Prisma
```

---

## 🚀 Instalación y Desarrollo

```bash
# 1. Clonar
git clone https://github.com/Caskiuz/caskiuz.git
cd caskiuz

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tu DATABASE_URL de Aiven

# 4. Sincronizar base de datos
npx prisma db push

# 5. Iniciar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🗄️ Base de Datos

El proyecto usa **MySQL en Aiven** (plan gratuito). El schema de Prisma define los modelos del portafolio (contactos, newsletter, blog, proyectos, configuración del sitio) y de la red de afiliados (afiliados, clics, posibles clientes, ventas, comisiones, retiros, métodos de cobro, documentos, notificaciones y anuncios).

### Sincronizar schema:

```bash
npx prisma db push          # Crear/actualizar tablas
npm run admin:create        # Crear administradores iniciales (si la base es nueva)
npx prisma studio           # UI para explorar datos
```

El build de Vercel ya no ejecuta `prisma db push`; el schema se aplica con `npm run db:push` cuando haya una base disponible.

---

## 🎥 Vistas previas animadas

Cada tarjeta de proyecto muestra la animación real de su web:

- **Mini-ventana en vivo** (iframe) si el sitio permite incrustarse — se comprueba con `/api/embed-check`. En escritorio arranca al pasar el ratón y se detiene al salir.
- **Vídeo mp4 grabado** si el sitio bloquea la incrustación (p. ej. BeeFinder responde `x-frame-options: SAMEORIGIN`) y siempre en móvil, donde se reproduce automáticamente al entrar la tarjeta en pantalla.
- **Captura estática** como respaldo final (Microlink vía `/api/screenshot`).

Para (re)grabar los vídeos:

```bash
npx playwright install chromium   # una sola vez (~120 MB)
npm run previews                  # graba todos los proyectos
npm run previews -- --only=rifasv2  # o solo uno
```

El script recorre cada web a 1280x800 durante ~6 s (con scroll suave), genera `public/previews/{slug}.mp4` + `{slug}.jpg` y actualiza el manifest `src/lib/previews.json`, que la web importa directamente. Los mp4 se commitean al repo, así que **hay que ejecutar `npm run previews` cuando un proyecto cambie** y subir los archivos nuevos. La lista de proyectos se toma de `/api/github` (los repos con demo) más los proyectos manuales del script.

---

## 🌐 Despliegue en Vercel

El proyecto está configurado para deploy automático en cada push a `main`.

1. Conecta el repo a [Vercel](https://vercel.com)
2. Agrega las variables de entorno:
   ```
   DATABASE_URL=mysql://...
   VERCEL_TOKEN=...   # opcional: https://vercel.com/account/tokens → detecta el demo en vivo de cada proyecto
   ```
3. Deploy automático en cada `git push`

---

## 📬 API Routes

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/contact` | Guarda mensaje de contacto |
| POST | `/api/subscribe` | Suscribe email al newsletter |
| GET | `/api/github` | Proxy de GitHub API (repos) |
| GET | `/api/screenshot` | Captura estática de un sitio (Microlink, caché 24 h) |
| GET | `/api/embed-check` | Comprueba si un sitio permite incrustarse en un iframe |
| GET/POST | `/api/cron/rates` | Actualiza las tasas USD → Bs, COP y PEN para pagar comisiones (cron de Vercel o botón del admin) |

---

## 🎨 Diseño

El sistema de diseño usa variables CSS personalizadas para ambos temas:

- **Dark mode** (default): fondo `#0a0a0f`, primario `#6C5CE7`, secundario `#00D2FF`
- **Light mode**: fondo `#fafafa`, primario `#5B4CC4`, secundario `#0099CC`

Las cards usan `backdrop-filter: blur(16px)` para el efecto glassmorphism.

---

## 📝 Licencia

MIT © Caskiuz

---

<div align="center">

**[🌐 Ver Portfolio](https://caskiuz.vercel.app)** &nbsp;|&nbsp; **[💬 WhatsApp](https://wa.me/584262931869)** &nbsp;|&nbsp; **[📧 Email](mailto:rijarwow@gmail.com)**

</div>
