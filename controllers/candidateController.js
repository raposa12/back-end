// Controller recebe a requisição e chama o service

const candidateService = require('../services/candidateService');

exports.getAll = (req, res, next) => {
  try {
    const candidates = candidateService.getAll();
    res.json(candidates);
  } catch (error) {
    next(error);
  }
};

exports.create = (req, res, next) => {
  try {
    const { name, email, position } = req.body;

    if (!name || !email || !position) {
      return res.status(400).json({
        message: 'Todos os campos são obrigatórios.',
      });
    }

    const newCandidate = candidateService.create({ name, email, position });

    res.status(201).json(newCandidate);
  } catch (error) {
    next(error);
  }
};
