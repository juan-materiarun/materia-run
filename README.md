# Materia.run Landing Page

Landing page de alto impacto para Materia.run construida con Next.js 14, Tailwind CSS y Shadcn/UI.

## 🚀 Características

- **Next.js 14** con App Router
- **Tailwind CSS** para estilos
- **Shadcn/UI** para componentes consistentes
- **Dark Mode** por defecto con toggle para light mode (next-themes)
- **Animaciones avanzadas** con Framer Motion y CSS keyframes
- **Background animado** con grid y partículas en movimiento
- **Tipografía con efectos de gradiente** animados
- **Totalmente responsive**
- **Optimizado para SEO**
- **Redes sociales integradas** (X/Twitter, Notion, LinkedIn)

## 📦 Instalación

1. Instala las dependencias:

```bash
npm install
```

2. Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🎨 Personalización

### Colores

Los colores principales están definidos en `tailwind.config.ts`:
- **Emerald**: `#00E676` (verde esmeralda)
- **Electric**: `#2196F3` (azul eléctrico)
- **Background**: Tonos oscuros (`#0A0A0A` a `#1A202C`)

### Imágenes

Las imágenes deben colocarse en la carpeta `public/`:
- Logo de Beatacora: `public/beatacora-logo.png`
- Puedes agregar más imágenes según necesites

**Nota:** Ya tienes logos de Materia.run en el directorio raíz. Si quieres usarlos en el navbar o footer, puedes:
1. Copiarlos a la carpeta `public/`
2. Actualizar `components/navbar.tsx` para usar `<Image>` de Next.js con la ruta correspondiente

### URLs de Herramientas

Actualiza las URLs en `components/tools-section.tsx`:
- Quartz-AI: línea 19
- Huma-IO: línea 26

### Formulario de Contacto

El formulario de contacto está en `components/contact-section.tsx`. Necesitarás integrarlo con tu backend o servicio de email preferido.

## 📁 Estructura del Proyecto

```
├── app/
│   ├── layout.tsx          # Layout principal con metadata SEO
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales y variables CSS
├── components/
│   ├── ui/                 # Componentes de Shadcn/UI
│   ├── hero-section.tsx    # Sección hero
│   ├── difference-section.tsx
│   ├── tools-section.tsx
│   ├── case-study-section.tsx
│   ├── methodology-section.tsx
│   ├── white-label-section.tsx
│   ├── contact-section.tsx
│   ├── footer.tsx
│   ├── navbar.tsx
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
└── lib/
    └── utils.ts            # Utilidades (cn function)
```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 📝 Notas

- El proyecto usa TypeScript para type safety
- Las animaciones están optimizadas para rendimiento
- El tema dark es el predeterminado, pero los usuarios pueden cambiarlo
- Todos los componentes son responsive y funcionan en móviles, tablets y desktop

