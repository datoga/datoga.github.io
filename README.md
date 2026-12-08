# datoga.es

Página personal de David Torres — Senior Software Engineer, AI Agents en Aircall.

Una única página estática construida con [Astro](https://astro.build) (plantilla astro-nano) y Tailwind CSS, publicada en GitHub Pages desde este repositorio.

## Desarrollo local

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # genera ./dist
npm run preview  # previsualiza el build
```

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: `npm ci`, `npm run build` y despliegue de `./dist` a GitHub Pages. El dominio personalizado es `datoga.es` (`public/CNAME`).

Los cambios se revisan en rama —con `npm run dev` en local o una preview de Vercel— antes de fusionar a `main`: nada se publica en datoga.es hasta el merge.

## Estructura

- `src/pages/index.astro` — la única página: hero, sobre mí, proyectos y contacto.
- `src/consts.ts` — contenido editable: bio, rol, proyectos y enlaces sociales.
- `src/components/`, `src/layouts/` — componentes y layout (astro-nano).
- `public/` — `CNAME`, `david.jpg` y `favicon.svg`.

## Notas

- Astro 5.x (5.16.x). No se migró a Astro 6/7: `@astrojs/tailwind` solo admite Astro ^3–^5 y la migración a Tailwind 4 implicaría reescribir la integración de estilos y subir Node a 22+.
- `@astrojs/mdx` y `@astrojs/rss` están instalados pero no se usan (no hay contenido MDX ni feed); quitarlos del `package.json` requiere regenerar `package-lock.json` con `npm install`.
