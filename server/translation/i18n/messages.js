const messages = {
  en: {
    SUCCESS_FETCH: 'Smart contract info fetched successfully.',
    ERROR_FETCH: 'Failed to fetch smart contract information.',
  },
  fr: {
    SUCCESS_FETCH: 'Informations du smart contract récupérées avec succès.',
    ERROR_FETCH: 'Échec de récupération des informations du smart contract.',
  },
};

const getMessage = (key, lang = 'en') => {
  return messages[lang]?.[key] || messages.en[key];
};

module.exports = { getMessage };
