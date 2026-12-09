# IA Ofertas Web

Portal público de IA Ofertas Chile. Presenta las publicaciones de TikTok como tarjetas con imagen, descripción, fecha y enlace al contenido original.

## Requisitos
- Node.js 20.9 o superior
- Proyecto Supabase
- Repositorio Git conectado a Vercel

## Configuración local
1. `npm install`
2. Copia `.env.example` a `.env.local`
3. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Ejecuta `npm run dev`

## Supabase
Ejecuta `supabase/schema.sql` en el SQL Editor del proyecto Supabase. La tabla `tiktok_posts` almacena las publicaciones sincronizadas.

## Vercel
Framework: Next.js. Root Directory: `./`. Build Command y Output Directory: dejar por defecto.
Agrega las dos variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en Project Settings > Environment Variables.

## Integración TikTok
La interfaz y la tabla están preparadas, pero la sincronización real requiere crear y autorizar una app en TikTok for Developers, obtener los permisos correspondientes y configurar el flujo seguro de tokens. No subir tokens ni la clave `service_role` al repositorio ni al navegador.
