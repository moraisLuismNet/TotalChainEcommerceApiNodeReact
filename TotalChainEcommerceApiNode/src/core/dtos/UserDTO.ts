export interface UserDTO {
  Email: string;
  Name: string;
  Role: string;
  CartId: number | null;
  Address?: string | null;
  PhoneNumber?: string | null;
}

export interface UserRegisterDTO {
  Email: string;
  Name: string;
  Password: string;
  ConfirmPassword?: string;
  Address?: string | null;
  PhoneNumber?: string | null;
}

export interface UserLoginDTO {
  Email: string;
  Password: string;
}

export interface LoginResponseDTO {
  Token: string;
  User: UserDTO;
  Expiration: Date;
}

export interface ChangePasswordDTO {
  CurrentPassword: string;
  NewPassword: string;
  ConfirmNewPassword?: string;
}

export interface UserUpdateDTO {
  Name?: string;
  Address?: string | null;
  PhoneNumber?: string | null;
}

export class UserMapper {
  static toDTO(user: any): UserDTO {
    return {
      Email: user.Email,
      Name: user.Name,
      Role: user.Role,
      CartId: user.CartId,
      Address: user.Address || null,
      PhoneNumber: user.PhoneNumber || null,
    };
  }

  static toDTOList(users: any[]): UserDTO[] {
    return users.map((u) => this.toDTO(u));
  }
}
