const estadoEl = document.getElementById('estado');
const dispositivoEl = document.getElementById('dispositivo');
const timestampEl = document.getElementById('timestamp');
const cardEl = document.getElementById('alert-card');

function renderAlert(alertData) {
  const estado = (alertData?.estado || 'normal').toLowerCase() === 'peligro' ? 'PELIGRO' : 'NORMAL';
  const dispositivo = alertData?.dispositivo || 'Sin reportes';
  const receivedAt = alertData?.receivedAt;

  estadoEl.textContent = estado;
  dispositivoEl.textContent = dispositivo;

  if (receivedAt) {
    const date = new Date(receivedAt);
    timestampEl.textContent = `Ultima actualizacion: ${date.toLocaleString()}`;
  } else {
    timestampEl.textContent = 'Sin timestamp';
  }

  cardEl.classList.remove('normal', 'peligro');
  cardEl.classList.add(estado === 'PELIGRO' ? 'peligro' : 'normal');
}

async function fetchLatestAlert() {
  try {
    const response = await fetch('/api/alerts/latest');
    if (!response.ok) {
      throw new Error('No se pudo consultar el estado');
    }

    const payload = await response.json();
    renderAlert(payload.data);
  } catch (error) {
    timestampEl.textContent = 'Error consultando estado';
    console.error(error);
  }
}

fetchLatestAlert();
setInterval(fetchLatestAlert, 2000);
