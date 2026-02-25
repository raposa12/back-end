// Middleware global para tratamento de erros

module.exports = (err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: 'Erro interno do servidor',
  });
};
