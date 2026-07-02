import { UserDTO, UserRegisterDTO, UserLoginDTO, LoginResponseDTO, ChangePasswordDTO, UserUpdateDTO } from "../../core/dtos/UserDTO";

export interface IUserService {
  getUserByEmail(email: string): Promise<UserDTO | null>;
  register(data: UserRegisterDTO): Promise<{ user: UserDTO; token: string }>;
  login(data: UserLoginDTO): Promise<LoginResponseDTO | null>;
  getAll(): Promise<any[]>;
  update(email: string, data: UserUpdateDTO): Promise<UserDTO | null>;
  delete(email: string): Promise<boolean>;
  userExists(email: string): Promise<boolean>;
  changePassword(email: string, data: ChangePasswordDTO): Promise<boolean>;
}
