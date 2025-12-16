
export const validateUser = (data) => {
  const errors = [];

  if (!data.nom || data.nom.trim().length < 2) {
    errors.push('Le nom doit contenir au moins 2 caractères');
  }

  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.push('Email invalide');
  }

  if (!data.telephone || !/^[0-9]{10}$/.test(data.telephone)) {
    errors.push('Le téléphone doit contenir 10 chiffres');
  }

  return {
    error: errors.length > 0 ? errors : null,
    isValid: errors.length === 0
  };
};

export const validateTransaction = (data) => {
  const errors = [];
  const statutsValides = ['en_attente', 'validee', 'annulee'];

  if (data.montant === undefined || data.montant < 0) {
    errors.push('Le montant doit être un nombre positif');
  }

  if (!data.statut) {
    errors.push('Le statut est requis');
  } else if (!statutsValides.includes(data.statut)) {
    errors.push(`Le statut doit être: ${statutsValides.join(', ')}`);
  }

  return {
    error: errors.length > 0 ? errors : null,
    isValid: errors.length === 0
  };
};
