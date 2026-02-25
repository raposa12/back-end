// Configuração principal da aplicação

const express = require('express');
const cors = require('./config/cors');
const helmet = require('helmet');
const morgan = require('morgan');
const candidateRoutes = require('./routes/candidateRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Segurança HTTP
app.use(helmet());

// Permitir requisições do frontend
app.use(cors);

// Permitir JSON no body
app.use(express.json());

// Logs de requisição
app.use(morgan('dev'));

// Rotas
app.use('/api/candidates', candidateRoutes);

// Middleware global de erro
app.use(errorHandler);

module.exports = app;
