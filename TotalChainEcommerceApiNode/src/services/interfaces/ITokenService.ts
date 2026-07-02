import { LoginResponseDTO, UserLoginDTO } from "../../core/dtos/UserDTO";

export interface ITokenService {
  generateToken(loginDto: UserLoginDTO): Promise<LoginResponseDTO>;
  validateToken(token: string): boolean;
  getUserEmailFromToken(token: string): string | null;
}
