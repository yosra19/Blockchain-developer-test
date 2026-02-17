const express = require('express');
const router = express.Router();
const { fetchBlockchainInfo } = require('../../services/blockchain.service');
const { getMessage } = require('../../translation/i18n/messages');

// GET /api/yosraapitest
router.get('/', async (req, res, next) => {
  const lang = req.query.lang || 'en';

  try {
    const data = await fetchBlockchainInfo();

    res.status(200).json({
      success: true,
      message: getMessage('SUCCESS_FETCH', lang),
      data,
    });
  } catch (error) {
    next(error); // 🔥 centralized error handling
  }
});

module.exports = router;
