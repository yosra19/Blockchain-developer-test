const { getMessage } = require('../translation/i18n/messages');
const { errorHandler } = require('./errorHandler');

/**
 * Central API error middleware
 */
function apiErrorMiddleware(err, req, res, next) {
  const lang = req.query.lang || 'en';

  console.error('[API ERROR]', err.message);

  try {
    if (err.customCode) {
      errorHandler(err.customCode);
    }
  } catch (e) {
    console.error('[ERROR HANDLER FAILED]', e.message);
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.userMessage || getMessage('ERROR_FETCH', lang),
  });
}

module.exports = apiErrorMiddleware;
