import { Request, Response, NextFunction } from "express";

export function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message || err);

  let statusCode = 500;
  let message = "Internal server error";

  if (err.name === "ValidationError" || err.message?.includes("validation")) {
    statusCode = 400;
    message = err.message || "Validation error";
  } else if (err.name === "UnauthorizedError" || err.message?.includes("unauthorized") || err.message?.includes("Unauthorized")) {
    statusCode = 401;
    message = "Unauthorized";
  } else if (err.name === "ForbiddenError" || err.message?.includes("forbidden") || err.message?.includes("Forbidden")) {
    statusCode = 403;
    message = "Forbidden";
  } else if (err.name === "NotFoundError" || err.message?.includes("not found") || err.message?.includes("Not found")) {
    statusCode = 404;
    message = err.message || "Resource not found";
  } else if (err.message?.includes("Insufficient stock") || err.message?.includes("already exists") || err.message?.includes("does not exist")) {
    statusCode = 400;
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors: process.env.NODE_ENV === "development" ? [err.message] : undefined,
    statusCode,
  });
}
