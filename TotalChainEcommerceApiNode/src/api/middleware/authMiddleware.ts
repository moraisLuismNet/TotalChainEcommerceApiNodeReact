import { Request, Response, NextFunction, RequestHandler } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export interface UserPayload extends JwtPayload {
  email: string;
  role: string;
  cartId: number;
  iat: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

function authMiddleware(roles: string | string[] = []): RequestHandler {
  const roleArray = Array.isArray(roles) ? roles : [roles];

  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      let token: string | undefined;
      const authHeader = req.headers.authorization;

      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
      } else {
        const cookies = req.headers.cookie;
        if (cookies) {
          const tokenCookie = cookies.split(";").find((c) => c.trim().startsWith("token="));
          if (tokenCookie) token = tokenCookie.split("=")[1];
        }
      }

      if (!token) {
        return res.status(401).json({ success: false, message: "No authentication token provided" });
      }

      if (!process.env.JWT_KEY) {
        return res.status(500).json({ success: false, message: "Server configuration error" });
      }

      const decoded = jwt.verify(token, process.env.JWT_KEY!) as UserPayload;
      req.user = decoded;

      if (roleArray.length > 0 && !roleArray.includes(decoded.role)) {
        return res.status(403).json({ success: false, message: "Forbidden: Insufficient permissions" });
      }

      next();
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        return res.status(401).json({ success: false, message: "Token expired" });
      }
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
  };
}

export default authMiddleware;
