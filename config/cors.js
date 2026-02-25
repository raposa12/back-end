// Configuração de CORS

const cors = require('cors');

module.exports = cors({
  origin: 'http://localhost:3000', // URL do Next.js
  methods: ['GET', 'POST'],
});
