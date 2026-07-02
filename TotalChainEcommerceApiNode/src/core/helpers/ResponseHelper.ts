import { Response } from "express";
import { ApiResponse } from "./ApiResponse";

export class ResponseHelper {
  static success<T>(
    res: Response,
    message: string,
    data?: T,
    statusCode: number = 200
  ) {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
      statusCode,
    };
    return res.status(statusCode).json(response);
  }

  static error(
    res: Response,
    message: string,
    error?: string,
    statusCode: number = 500
  ) {
    const response: ApiResponse = {
      success: false,
      message,
      errors: error ? [error] : [],
      statusCode,
    };
    return res.status(statusCode).json(response);
  }

  static noContent(res: Response) {
    return res.status(204).send();
  }

  static createOkResponseService<T>(
    data: T,
    message: string = "Operation successful",
    statusCode: number = 200
  ): ApiResponse<T> {
    return { success: true, message, data, statusCode };
  }

  static createCreatedResponseService<T>(
    data: T,
    message: string = "Resource created successfully"
  ): ApiResponse<T> {
    return { success: true, message, data, statusCode: 201 };
  }

  static createNoContentResponseService(
    message: string = "Operation completed successfully"
  ): ApiResponse {
    return { success: true, message, statusCode: 204 };
  }

  static createNotFoundResponseService(
    message: string = "Resource not found"
  ): ApiResponse {
    return { success: false, message, statusCode: 404 };
  }

  static createBadRequestResponseService(
    errors: string[],
    message: string = "Validation failed"
  ): ApiResponse {
    return { success: false, message, errors, statusCode: 400 };
  }

  static createBadRequestErrorService(
    error: string,
    message: string = "Request failed"
  ): ApiResponse {
    return { success: false, message, errors: [error], statusCode: 400 };
  }

  static createUnauthorizedResponseService(
    message: string = "Unauthorized access"
  ): ApiResponse {
    return { success: false, message, statusCode: 401 };
  }

  static createForbiddenResponseService(
    message: string = "Access forbidden"
  ): ApiResponse {
    return { success: false, message, statusCode: 403 };
  }

  static createInternalServerErrorResponseService(
    message: string = "An internal server error occurred",
    errors: string[] = []
  ): ApiResponse {
    return { success: false, message, errors, statusCode: 500 };
  }
}
