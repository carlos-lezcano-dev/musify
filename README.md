# Musify

App de música hecha con **Expo / React Native** (TypeScript, Expo Router y Supabase).

## Estructura

- `app/` — rutas (Home y Explore en tabs; `artists` y `player` como pantallas del stack).
- `features/` — código por dominio: `home`, `artists`, `songs`, `player`, `auth`.
- `services/` — cliente de Supabase y servicios compartidos.
- `shared/` — componentes, hooks, constants y estilos genéricos.
- `types/` — tipos globales.

## Requisitos

- Node.js 20+ y npm
- Expo CLI (se usa mediante `npx`)
- Opcional: Expo Go, emulador Android o simulador iOS

## Arrancar

```bash
npm install
npm run web     # abrir en el navegador (http://localhost:8081)
```

Otros comandos:

```bash
npm start       # menú de Expo (Expo Go / emulador / simulador)
npm run android # Android
npm run ios     # iOS (macOS)
npm run lint    # ESLint
npx tsc --noEmit # comprobación de tipos
npm run export:web # genera la versión estática en dist/
```

La app arranca **sin configurar Supabase**: Home y Artists usan datos de ejemplo (`features/*/constants`). Para que el reproductor, las canciones y los favoritos funcionen, completa la configuración siguiente.

## Deploy en Vercel (solo web)

El proyecto ya incluye `vercel.json` con:

- `buildCommand`: `npm run export:web` (`expo export --platform web`).
- `outputDirectory`: `dist`.
- `cleanUrls`: `/player` sirve `player.html`, `/artists` sirve `artists.html`, etc.
- Un rewrite final a `/index` para rutas no estáticas.

Pasos:

1. Sube el repo a GitHub/GitLab/Bitbucket e importa el proyecto en Vercel.
2. Vercel detectará el `vercel.json`; no hace falta configurar nada más en build.
3. En **Project Settings → Environment Variables**, añade para **Production** y **Preview**:
   - `EXPO_PUBLIC_SUPABASE_URL` = `https://TU_REF.supabase.co` (sin `/rest/v1/`).
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY` = tu publishable/anon key.
4. Haz deploy. Las variables `EXPO_PUBLIC_*` se incrustan **en tiempo de build**: si las cambias, vuelve a desplegar.

> `.env` está en `.gitignore`, así que no se sube a Vercel; las variables deben estar en el panel de Vercel.
> Comprueba antes de desplegar que `npm run export:web` termina sin errores en local.

## Configuración de Supabase

1. Crea un proyecto en [Supabase](https://supabase.com).
2. En **Authentication > Providers**, habilita **Anonymous Sign-Ins**.
3. Copia `.env.example` a `.env` y rellena:

   ```bash
   cp .env.example .env
   ```

   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

4. Reinicia Expo después de cambiar `.env`.

El código espera estas tablas: `home_items`, `artists`, `player_now_playing`, `player_related_videos`, `favorites` y `songs`, además de un bucket de Storage llamado `songs` para los archivos de audio.

> **Pendiente:** en este repositorio todavía no están incluidos los scripts SQL (`schema.sql`, `seed.sql` ni la migración de `favorites`). Créalos en el SQL Editor de Supabase o añádelos al proyecto antes de dar por terminada la configuración.

## Estado conocido

- Sin `.env`, la carga de datos de Supabase falla de forma controlada (se registran avisos en consola y se usan datos de ejemplo).
- El MiniPlayer se superpone a la barra de pestañas cuando hay una canción en reproducción.
- `app/(tabs)/explore.tsx` y parte de `shared/components/` siguen siendo plantilla de Expo sin integrar al diseño Musify.
