class AppError extends Error {
  constructor(message, status = 500, customCode = null) {
    super(message);
    this.status = status;
    this.customCode = customCode;
    this.userMessage = message;
  }
}

module.exports = AppError;
