"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
// Головний middleware для обробки помилок
const errorHandler = (err, req, res, next) => {
    console.error(err); // Логування помилки в консоль
    const status = err.status || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
};
exports.errorHandler = errorHandler;
