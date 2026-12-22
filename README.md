# Plataforma de recursos interactivos: frontend

Frontend de la plataforma web de recursos interactivos educativos. SPA con Vue 3, Vite,
TypeScript, Vue Router y Pinia. Gestor de paquetes: pnpm.

El backend vive en un repositorio separado: `plataforma-recursos-interactivos-backend`.
El frontend solo habla con él por su API HTTP (contrato OpenAPI en `/docs` del backend).

## Estructura

Organización clásica de Vue 3, por tipo de archivo:

```
src/
├── main.ts              # crea la app, Pinia y el router
├── App.vue              # navegación principal y <RouterView>
├── router/index.ts      # todas las rutas
├── views/               # páginas: HomeView
└── services/api.ts      # único cliente HTTP; errores {"detail", "code"} -> ApiError
```

Pinia está instalado y registrado en `main.ts`, todavía sin stores. Cuando hagan falta, los stores
irán en `src/stores/`, los tipos en `src/types/` y los componentes reutilizables en `src/components/`. Los tests viven en `__tests__/`,
junto al código que prueban.

Idioma: el código y el contrato con la API van en inglés; los textos de la interfaz y las URL
visibles, en español.

## Puesta en marcha

Requiere Node 22. Si no tienes pnpm, usa `npx pnpm@10` en lugar de `pnpm`.

```bash
pnpm install
cp .env.example .env.local     # VITE_API_URL apunta al backend
pnpm dev                       # http://localhost:5173
```

## Calidad

```bash
pnpm format && pnpm lint
pnpm type-check
pnpm test:coverage            # falla por debajo del 80 % de líneas
pnpm build
```

## Flujo de trabajo

- `main` es la rama base: los cambios llegan por rama y pull request.
