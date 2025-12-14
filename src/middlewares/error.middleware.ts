import { Request, Response, NextFunction } from "express";

// Головний middleware для обробки помилок
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err); // Логування помилки в консоль
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
};
