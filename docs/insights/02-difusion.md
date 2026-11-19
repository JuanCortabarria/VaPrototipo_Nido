# 02 · Difusión: links por canal y textos

Cada link lleva `src` (el canal) y `utm_campaign` (la tanda). Así se puede comparar qué canal trae a quién y separar una tanda de otra si en el medio cambia el prototipo.

URL base: `https://nido-prototipo-iphone.vercel.app/`

## Reglas

- **Un link por canal y por tanda.** La primera tanda es `tanda1`. Si cambiás algo visible del prototipo, subí `VERSION_PROTOTIPO` en `prototype/analytics.config.js` y usá `tanda2` en los links nuevos.
- **No compartas el link desde la app abierta.** Después de navegar, la URL termina en `#/app/…`. Funciona igual (abre la portada), pero conviene copiar siempre el link de esta tabla.
- **El equipo usa `?interno=1` una vez** en cada navegador con el que prueba (`https://nido-prototipo-iphone.vercel.app/?interno=1`). Queda marcado como `interno = true` y se filtra en el análisis. `?interno=0` lo desmarca.
- Los deploys de preview de Vercel quedan como `entorno = preview`. Difundí solo el dominio de producción.

## Links listos para copiar

| Canal | Link |
|---|---|
| WhatsApp (grupos y mensajes) | `https://nido-prototipo-iphone.vercel.app/?src=whatsapp&utm_campaign=tanda1` |
| Estados de WhatsApp | `https://nido-prototipo-iphone.vercel.app/?src=whatsapp_estado&utm_campaign=tanda1` |
| Instagram (bio o historia) | `https://nido-prototipo-iphone.vercel.app/?src=instagram&utm_campaign=tanda1` |
| Grupos de la facultad (ORT) | `https://nido-prototipo-iphone.vercel.app/?src=ort&utm_campaign=tanda1` |
| LinkedIn | `https://nido-prototipo-iphone.vercel.app/?src=linkedin&utm_campaign=tanda1` |
| QR (cartel, presentación) | `https://nido-prototipo-iphone.vercel.app/?src=qr&utm_campaign=tanda1` |
| Familiares y conocidos que cuidan a alguien | `https://nido-prototipo-iphone.vercel.app/?src=cuidadores&utm_campaign=tanda1` |
| **Misiones** (para pedir 3 minutos de ayuda) | `https://nido-prototipo-iphone.vercel.app/?src=whatsapp&utm_campaign=tanda1_misiones&mision=1` |

Para un canal nuevo, inventá un `src` corto, en minúsculas y sin espacios (`facebook`, `mail`, `flyer`).

Con `?mision=1` la persona entra directo a las misiones, sin pasar por la portada. La hoja de inicio le muestra igual el aviso de privacidad. Conviene usar ese link en un mensaje aparte, a gente que ya sabe que es un pedido de ayuda.

## Textos para difundir

Invitan a explorar, no solo a seguir pasos. Los tres entran en una pantalla de WhatsApp.

**1 · Corto (grupos)**

> Estamos armando **Nido**, una app para organizar la salud de la familia: tomas, consultas, estudios y recetas, y quién se ocupa de cada cosa. Hicimos un prototipo con datos inventados.
> Tocá lo que te dé curiosidad, no hay forma de romperlo 👇
> https://nido-prototipo-iphone.vercel.app/?src=whatsapp&utm_campaign=tanda1

**2 · Para quien cuida a alguien**

> Si alguna vez te tocó acordarte de las pastillas de tu papá, sacar hora para un estudio o coordinar quién lleva a quién al médico: hicimos un prototipo para eso y nos sirve mucho tu mirada.
> Son 3 minutos. Entrá, mirá lo que te interese y, si algo te serviría (o no), decínoslo ahí mismo.
> https://nido-prototipo-iphone.vercel.app/?src=cuidadores&utm_campaign=tanda1

**3 · Misiones (pedido de ayuda concreto)**

> ¿Nos das 3 minutos? Te pedimos que encuentres 4 cosas en un prototipo de app de salud familiar, sin instrucciones. Si no encontrás algo, también nos sirve: hay un botón «No lo encuentro».
> https://nido-prototipo-iphone.vercel.app/?src=whatsapp&utm_campaign=tanda1_misiones&mision=1

En Instagram y LinkedIn, sumá una captura de Hoy o de la tarjeta de medicación (están en `evidencia/`) y el link en la bio o en el primer comentario, con su `src`.

## Antes de difundir

- [ ] La key de PostHog está pegada y el deploy está hecho (ver [README](../../prototype/README.md#analytics)).
- [ ] Abriste el link con `?debug=1` y en la consola aparecen los eventos `[nido]`.
- [ ] En PostHog → Activity llegan eventos con `entorno = produccion`.
- [ ] Marcaste tus navegadores con `?interno=1`.
- [ ] Session replay está prendido en el proyecto (si querés grabaciones).
