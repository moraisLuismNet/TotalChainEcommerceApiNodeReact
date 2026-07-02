import jwt from "jsonwebtoken";
import userRepository from "../database/repositories/UserRepository";
import { LoginResponseDTO, UserLoginDTO } from "../core/dtos/UserDTO";
import { ITokenService } from "./interfaces/ITokenService";

export class TokenService implements ITokenService {
  async generateToken(loginDto: UserLoginDTO): Promise<LoginResponseDTO> {
    const user = await userRepository.getUserByEmail(loginDto.Email);
    if (!user) throw new Error("User not found");

    const token = jwt.sign(
      { sub: user.Email, email: user.Email, role: user.Role, cartId: user.CartId || 0 },
      process.env.JWT_KEY || "secret",
      { expiresIn: "24h" }
    );

    return {
      Token: token,
      User: { Email: user.Email, Name: user.Name, Role: user.Role, CartId: user.CartId },
      Expiration: new Date(Date.now() + 24 * 60 * 60 * 1000),
    };
  }

  validateToken(token: string): boolean {
    try {
      jwt.verify(token, process.env.JWT_KEY || "secret");
      return true;
    } catch {
      return false;
    }
  }

  getUserEmailFromToken(token: string): string | null {
    try {
      const decoded = jwt.verify(token, process.env.JWT_KEY || "secret") as any;
      return decoded.email || decoded.sub || null;
    } catch {
      return null;
    }
  }
}

export default new TokenService();
