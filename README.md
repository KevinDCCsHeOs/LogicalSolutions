# Backend de alertas (Arduino -> Web)

Servicio minimo en Node.js + Express para recibir alertas desde Arduino.

## Endpoint principal

- Metodo: `POST`
- Ruta: `/api/alerts`
- Content-Type: `application/json`
- Body esperado:

```json
{
  "alerta": "peligro",
  "modelo_arduino": "UNO_R4_WIFI"
}
```

## Respuesta exitosa

```json
{
  "message": "Alerta recibida correctamente",
  "data": {
    "estado": "peligro",
    "dispositivo": "UNO_R4_WIFI",
    "receivedAt": "2026-04-08T00:00:00.000Z"
  }
}
```

## Dashboard

- URL: `/`
- Vista simple que muestra `NORMAL` o `PELIGRO` y el dispositivo que reporto la alerta.
- El frontend consulta cada 2 segundos el endpoint `GET /api/alerts/latest`.

## Errores de validacion

Si falta `alerta` o `modelo_arduino` (o no son string no vacio), responde `400`.

## Ejecutar

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar en desarrollo:

```bash
npm run dev
```

3. Ejecutar normal:

```bash
npm start
```

## Prueba con curl

```bash
curl -X POST http://localhost:3000/api/alerts \
  -H "Content-Type: application/json" \
  -d '{"alerta":"inundacion","modelo_arduino":"ESP32"}'
```
