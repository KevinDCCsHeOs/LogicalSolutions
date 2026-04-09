const express = require('express');
const path = require('path');
const { validateAlertPayload } = require('./middleware/validateAlertPayload');

const app = express();
const PORT = process.env.PORT || 3000;

let latestAlert = {
  estado: 'normal',
  dispositivo: 'Sin reportes',
  receivedAt: null
};

function mapAlertToStatus(alerta) {
  const value = alerta.trim().toLowerCase();
  return value === 'peligro' ? 'peligro' : 'normal';
}

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true, service: 'dashboard-backend' });
});

app.post('/api/alerts', validateAlertPayload, (req, res) => {
  const { alerta, modelo_arduino } = req.body;

  const receivedAt = new Date().toISOString();
  const estado = mapAlertToStatus(alerta);

  const alertEvent = {
    estado,
    dispositivo: modelo_arduino,
    receivedAt
  };

  latestAlert = alertEvent;

  console.log('Alerta recibida:', alertEvent);

  return res.status(200).json({
    message: 'Alerta recibida correctamente',
    data: alertEvent
  });
});

app.get('/api/alerts/latest', (_req, res) => {
  return res.status(200).json({ data: latestAlert });
});

app.use((req, res) => {
  return res.status(404).json({ message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
