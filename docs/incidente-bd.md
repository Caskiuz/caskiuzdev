# Incidente: base de datos de producción no disponible

Fecha: 2026-12-24.

## Estado tras la mitigación

- El deployment del commit `7ff3197` terminó con éxito. La home y `/proyectos-a-medida` ya responden 200 con la versión nueva.
- La causa real de los deploys fallidos era `vercel.json`: su `buildCommand` ejecutaba `npx prisma db push && next build`. Ya usa `npm run build`.
- El formulario de contacto se probó en producción con la base caída: respondió `201 { success: true, id: 0, fallback: true }`. El aviso debe haber llegado por Telegram/correo.
- La base de datos sigue desaparecida. `GET /api/testimonials` y `POST /api/admin/login` devuelven 500; el panel de afiliados, las comisiones y el guardado de leads no funcionan.

## Qué pasó

- El host de MySQL configurado en `DATABASE_URL` (servicio de Aiven del proyecto) ya **no resuelve en DNS**. No es un fallo del código ni del navegador.
- El deployment de Vercel del commit `3b921b2` falló porque el build usaba el `buildCommand` de `vercel.json` (`npx prisma db push && next build`), no el script de `package.json`. Sin base de datos, `prisma db push` no puede completarse.
- Los commits `0f80752` y `5c135ec` también fallaron por esa misma razón: `vercel.json` seguía ejecutando `prisma db push` aunque `package.json` ya no lo hacía.
- Las rutas que dependen de la base devuelven error 500 en producción, entre ellas:
  - `GET /api/testimonials`
  - `POST /api/admin/login`
- `/api/session`, las páginas estáticas y los enlaces de WhatsApp siguen funcionando.

## Qué se cambió para que la web no quede bloqueada

- `vercel.json` ya no ejecuta `prisma db push`: su `buildCommand` es `npm run build` y `package.json` ejecuta `next build`. El schema se aplica manualmente con `npm run db:push`. Se restauraron `regions`, `crons` y `github.silent` en `vercel.json`.
- Las lecturas de `site_config` se saltan durante la fase de build; las páginas se generan con los valores por defecto y las rutas ISR/dinámicas consultan la base cuando vuelva. Así el deploy no depende de que la base responda en el builder.
- El formulario de contacto (y el lead del chat, que usa la misma ruta) tiene un **respaldo cuando la base no responde**: envía el lead por Telegram y, si el email está configurado, por correo al dueño. Responde éxito solo si al menos un canal pudo enviarse.
- La prueba local con la base caída respondió `201 { success: true, id: 0, fallback: true }`; el aviso llegó por Telegram.
- Se añadió `npm run admin:create` para crear los administradores iniciales en una base nueva. No modifica usuarios existentes.

## Impacto mientras la base siga caída

- No funcionan: panel de administración, panel de afiliados, registro/login de afiliados, comisiones, historial de leads, testimonios, guardado de leads en el panel.
- El formulario de contacto y el chat sí pueden avisar por Telegram/correo, pero **no quedan guardados en el panel**.
- El email de auto-respuesta a visitantes requiere `EMAIL_PROVIDER` y credenciales completas. En el `.env` local, `EMAIL_PROVIDER=smtp` pero falta `SMTP_PASS`; por eso el respaldo local funcionó solo por Telegram.

## Recuperación

1. En Aiven, comprobar si el servicio puede restaurarse desde un backup. Si el servicio desapareció, crear un MySQL nuevo (o proveedor MySQL compatible) y copiar su cadena de conexión.
2. Actualizar `DATABASE_URL` en Vercel (Production y Preview) y en el `.env` local.
3. Ejecutar contra la base nueva (con el archivo `.env` actualizado):

   ```bash
   npm run db:push
   npx prisma db seed
   npm run admin:create
   ```

4. Hacer commit/push o redeploy para que Vercel use la nueva variable.
5. Probar el login del admin, un formulario de contacto real y el panel de afiliados.

Si el servicio anterior no se puede recuperar, los datos históricos (leads, afiliados, comisiones, ventas, testimonios) no están en el repositorio. Solo pueden volver desde un backup de Aiven.

## Pendientes que dependen de la base o de cuentas externas

- Marcar en GA4 los eventos clave `whatsapp_click`, `contact_submit` y `chat_lead`.
- Aprobar testimonios reales cuando exista la base.
- Revisar los precios guardados en `site_config` si el servicio anterior llega a restaurarse.
- Configurar el correo (`SMTP_PASS` o cambiar a Resend) si se quiere reactivar el email.
- Probar el saludo automático del número de WhatsApp.
