# Medición, afiliados y campañas

Guía para terminar de activar lo que depende del panel de GA4, de WhatsApp y de las cuentas de anuncios.

## 1. Eventos de GA4

El código ya envía estos eventos:

| Evento | Cuándo se dispara | Para qué sirve |
|---|---|---|
| `whatsapp_click` | Clic en cualquier enlace `wa.me` | Saber qué botón genera la conversación. Lleva el parámetro `cta` (por ejemplo `hero-whatsapp`, `service-s1`, `tier-landing`). |
| `contact_submit` | Formulario enviado con éxito | Leads reales del formulario. |
| `chat_lead` | Lead capturado desde el asistente | Conversaciones que dejan datos. |
| `chat_open` | Primera apertura del asistente en la sesión | Interés en el chat. |
| `view_services` | La sección de servicios entra en pantalla | Cuántos visitantes llegan a ver la oferta. |
| `cta_click` | Clic en botones internos marcados con `data-cta` | Qué camino sigue el visitante. |
| `testimonial_submit` | Testimonio enviado desde `/testimonio` | Reseñas nuevas. |

### Qué marcar como evento clave

En GA4: **Administrar → Eventos**. Busca y marca como clave:

1. `whatsapp_click`
2. `contact_submit`
3. `chat_lead`

Después revisa **Informes → Interacción → Eventos** para ver si ya existen datos de las últimas semanas. Si `whatsapp_click` no aparece, el problema es de etiqueta/GA4, no de la web.

Un clic a WhatsApp no garantiza que la persona haya enviado el mensaje. La fuente de verdad de conversaciones son los chats que te llegan y los leads del panel.

### Comprobación rápida

1. Abre la web en el móvil y pulsa el botón del hero. Debe abrirse WhatsApp con el mensaje del proyecto.
2. Repite desde una PC. Si WhatsApp Web pide iniciar sesión, el visitante puede abandonar; por eso el número también aparece en Contacto y el formulario sigue disponible.
3. En GA4 abre **Informes → Tiempo real** y pulsa un botón. Debe aparecer `whatsapp_click` con su `cta`.
4. Envía un formulario de prueba y confirma que aparece en **Admin → Mensajes** y que te llega el aviso configurado.
5. Excluye tu propia IP en **Administrar → Flujos de datos → Configuración de etiquetas → Tráfico interno**.

## 2. Links con UTM

No compartas el home genérico desde Facebook. Usa la landing que coincide con lo que promete el post.

### Post orgánico de Facebook

```
https://caskiuz.vercel.app/servicios/desarrollo-web?utm_source=facebook&utm_medium=organic&utm_campaign=web_negocios&utm_content=post_antes_despues
```

### Pauta de Facebook/Instagram

```
https://caskiuz.vercel.app/servicios/desarrollo-web?utm_source=facebook&utm_medium=paid&utm_campaign=web_negocios&utm_content=video_1
```

Para proyectos grandes:

```
https://caskiuz.vercel.app/proyectos-a-medida?utm_source=facebook&utm_medium=organic&utm_campaign=proyectos_medida
```

### Otras fuentes

```
https://caskiuz.vercel.app/servicios/desarrollo-web?utm_source=linkedin&utm_medium=organic&utm_campaign=web_negocios
https://caskiuz.vercel.app/servicios/automatizacion-ia?utm_source=instagram&utm_medium=organic&utm_campaign=chatbot_whatsapp
```

Reglas:

- `utm_source`: facebook, instagram, linkedin, email, whatsapp.
- `utm_medium`: organic, paid, email, referral.
- `utm_campaign`: una por oferta (`web_negocios`, `proyectos_medida`, `chatbot_whatsapp`).
- `utm_content`: el post, video o creativo concreto.
- No agregues UTM a los links de afiliados que usan `/r/CODIGO`; su atribución va por cookie y código. Si necesitas medir una campaña, pide un link directo y pruébalo.

## 3. Estrategia de tráfico

Con el volumen actual (decenas de usuarios al mes y parte de bots de vista previa) cualquier cambio de precio es ruido. El cuello de botella es tráfico cualificado.

Orden recomendado:

1. **Publicaciones con caso real**, no solo "hago páginas web". Un antes/después, una app funcionando, un problema resuelto. Cierre: "Escríbeme **WEB** y te digo en 24 h cuánto costaría y cuánto tardaría".
2. **Landing por campaña**: el post de una landing lleva a `/servicios/desarrollo-web`; el de plataformas lleva a `/proyectos-a-medida`.
3. **Pauta a mensajes**: si vas a invertir, usa objetivo de mensajes/click-to-WhatsApp y no "tráfico". Un objetivo de tráfico optimiza clics baratos, incluidos bots.
4. **Afiliados apuntando a dueños de negocio**: su catálogo ya muestra precio y comisión; los materiales deben hablarle a un negocio, no a otro afiliado.
5. **Outbound con auditoría**: usa el panel de prospectos y la auditoría gratuita para abrir conversaciones con una observación concreta ("revisé tu web y esto te está frenando"). Personaliza, no envíes plantillas masivas.

### Meta razonable

Si el tráfico frío convierte entre 1 % y 3 % a conversación, para 5–10 consultas al mes necesitas del orden de 300–500 visitantes cualificados al mes. No saques conclusiones de precios con 64 usuarios.

## 4. Precios y afiliados

- Los servicios se editan en **Admin → Servicios**. El home, la landing de afiliados, el catálogo del panel, las tarjetas de las landings de servicio y el asistente leen esa misma lista.
- Las preguntas frecuentes y los textos SEO de las landings (`/servicios/...`) están escritos a mano. Si cambias un precio, revisa esos textos.
- La calculadora de `/recursos` tiene estimaciones propias alineadas con el catálogo; revísala si cambias precios.
- El primer monto con `$` del precio es la base para la comisión estimada. Por ejemplo:
  - `Desde $299 USD` → comisión sobre $299.
  - `Setup $199 + $49/mes` → comisión sobre $199 de setup y se muestra la mensualidad aparte.
  - `Desde $49 USD/mes` → comisión estimada por mensualidad.
- Los precios de entrada actuales se mantienen. Se añadió `Proyectos a medida` desde $1,500 USD y se pusieron precios de entrada a los servicios de Visión IA.
- Si una base ya tenía `services_data` guardado del admin, revisa los precios en **Admin → Servicios** y guarda. El botón "Restaurar inventario por defecto" reemplaza toda la lista; no lo uses si hiciste ediciones manuales que quieres conservar.

## 5. Lo que queda en tus manos

- Marcar los eventos clave en GA4 y revisar el panel de Mensajes.
- Probar el número de WhatsApp desde el teléfono y desde la PC.
- Pedir 2 o 3 testimonios reales y aprobarlos. El link es `/testimonio`. La home no muestra la sección hasta que existan reseñas aprobadas.
- Revisar los datos de la sección Sobre mí: se quitaron los nombres de empresa que parecían de relleno. Si eran clientes/empleadores reales, cámbialos por los nombres reales.
- Revisar que las cifras de "3+ años", "50+ proyectos" y "30+ clientes" se puedan sostener.
- Configurar el saludo de WhatsApp Business y responder con una pregunta abierta antes de dar un precio.

## 6. Estructura de la web después de estos cambios

- Home: Hero → Servicios (3 puntos de entrada + catálogo) → Proyectos → Testimonios reales → Sobre mí → Tecnología → Contacto.
- `/proyectos-a-medida`: plataformas, SaaS, automatizaciones y proceso para proyectos grandes.
- `/servicios/desarrollo-web`, `/servicios/automatizacion-ia`, `/servicios/redes-sociales`: landings de campaña.
- `/testimonio`: página privada (no indexada) para que clientes dejen su reseña.
- `/auditoria` y `/recursos`: captación con herramientas gratuitas.
