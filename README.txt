MERCADO MIXTO — paquete de integración inicial
================================================

Incluye:
- public/index.html: catálogo y carrito del prototipo.
- server.js: servidor Node.js y endpoint /api/tasa-usd.
- .env.example: nombre de la variable para la clave API.

IMPORTANTE
- No introduzcas la clave API en public/index.html ni la compartas por chat.
- Configura ELTOQUE_API_KEY como variable secreta/Environment Variable en el proveedor de hosting.
- Requiere Node.js 18 o superior.
- Ejecuta: npm start
- Abre: http://localhost:3000

Integración elTOQUE:
- Consulta GET https://tasas.eltoque.com/v2/tasas
- Envía Authorization: Bearer <clave>
- Filtra moneda USD y tipo divisa.
- Cachea 60 segundos; elTOQUE indica que la tasa se recalcula como máximo una vez por minuto.
- Muestra la fecha/hora de La Habana y atribuye la fuente a elTOQUE.

LIMITACIONES DE ESTA VERSIÓN
- Es un prototipo: los pedidos NO se guardan ni se envían a la tienda.
- No incluye panel de administración, inventario persistente, cuentas de clientes ni pasarela de pago.
- Los pagos se configuran como presenciales; el sistema solo prepara un resumen local del pedido.
- Para operar públicamente hace falta desplegarlo en un hosting compatible con Node.js, configurar la variable secreta y añadir almacenamiento seguro de pedidos y administración.

Documentación oficial: https://tasas.eltoque.com/docs/
