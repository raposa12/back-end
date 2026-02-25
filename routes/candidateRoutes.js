// Rotas relacionadas aos candidatos

const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidateController');

// Listar candidatos
router.get('/', candidateController.getAll);

// Criar novo candidato
router.post('/', candidateController.create);

module.exports = router;
