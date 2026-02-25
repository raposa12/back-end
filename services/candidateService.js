// Camada de regra de negócio

const { v4: uuidv4 } = require('uuid');

// Simulando banco de dados em memória
let candidates = [];

exports.getAll = () => {
  return candidates;
};

exports.create = ({ name, email, position }) => {
  const newCandidate = {
    id: uuidv4(),
    name,
    email,
    position,
    createdAt: new Date(),
  };

  candidates.push(newCandidate);
  return newCandidate;
};
