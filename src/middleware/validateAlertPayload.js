function validateAlertPayload(req, res, next) {
  const { alerta, modelo_arduino } = req.body || {};

  if (typeof alerta !== 'string' || alerta.trim() === '') {
    return res.status(400).json({
      message: 'El campo "alerta" es obligatorio y debe ser string no vacio'
    });
  }

  if (typeof modelo_arduino !== 'string' || modelo_arduino.trim() === '') {
    return res.status(400).json({
      message: 'El campo "modelo_arduino" es obligatorio y debe ser string no vacio'
    });
  }

  next();
}

module.exports = {
  validateAlertPayload
};
