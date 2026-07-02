import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userRepository from "../database/repositories/UserRepository";
import cartService from "./cartService";
import auditLogService from "./auditLogService";
import { UserMapper, UserDTO, UserRegisterDTO, UserLoginDTO, LoginResponseDTO, ChangePasswordDTO, UserUpdateDTO } from "../core/dtos/UserDTO";
import { IUserService } from "./interfaces/IUserService";
import { sequelize } from "../core/config/database";

export class UserService implements IUserService {
  async getUserByEmail(email: string): Promise<UserDTO | null> {
    const user = await userRepository.getUserByEmail(email);
    return user ? UserMapper.toDTO(user) : null;
  }

  async register(data: UserRegisterDTO): Promise<{ user: UserDTO; token: string }> {
    const normalizedEmail = data.Email.trim().toLowerCase();
    const existing = await userRepository.userExists(normalizedEmail);
    if (existing) throw new Error("Email already in use");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.Password, salt);

    const created = await userRepository.create({
      Email: normalizedEmail,
      Name: data.Name,
      Password: hashedPassword,
      Role: "User",
      Salt: salt,
      Address: data.Address || null,
      PhoneNumber: data.PhoneNumber || null,
      CartId: null,
    });

    try {
      const cart = await cartService.createCart(normalizedEmail, true);
      if (cart?.IdCart) {
        await userRepository.update(normalizedEmail, { CartId: cart.IdCart });
        created.CartId = cart.IdCart;
      }
    } catch (cartError) {
      console.error("Error creating cart for user:", normalizedEmail, cartError);
    }

    const token = jwt.sign(
      { email: created.Email, role: created.Role },
      process.env.JWT_KEY || "secret",
      { expiresIn: "24h" }
    );

    return { user: UserMapper.toDTO(created), token };
  }

  async login(data: UserLoginDTO): Promise<LoginResponseDTO | null> {
    const normalizedEmail = data.Email.trim().toLowerCase();
    const user = await userRepository.findOne({ where: { Email: normalizedEmail } });
    if (!user) return null;

    const valid = await bcrypt.compare(data.Password, user.Password);
    if (!valid) return null;

    const token = jwt.sign(
      { sub: user.Email, email: user.Email, role: user.Role, cartId: user.CartId || 0 },
      process.env.JWT_KEY || "secret",
      { expiresIn: "24h" }
    );

    return {
      Token: token,
      User: UserMapper.toDTO(user),
      Expiration: new Date(Date.now() + 24 * 60 * 60 * 1000),
    };
  }

  async getAll(): Promise<any[]> {
    const users = await userRepository.getAllUsers();
    const usersDTO = UserMapper.toDTOList(users);
    return await Promise.all(
      usersDTO.map(async (user) => {
        const cart = await cartService.getActiveCartByEmail(user.Email);
        return { ...user, hasActiveCart: !!cart };
      })
    );
  }

  async update(email: string, data: UserUpdateDTO, changedBy = "system"): Promise<UserDTO | null> {
    const oldEntity = await this.getUserByEmail(email);
    const updateData: any = {};
    if (data.Name !== undefined) updateData.Name = data.Name;
    if (data.Address !== undefined) updateData.Address = data.Address;
    if (data.PhoneNumber !== undefined) updateData.PhoneNumber = data.PhoneNumber;
    await userRepository.update(email, updateData);
    const user = await userRepository.getUserByEmail(email);
    const updatedUser = user ? UserMapper.toDTO(user) : null;
    if (oldEntity && updatedUser) {
      await auditLogService.add("User", email, "Modified", JSON.stringify(oldEntity), JSON.stringify(updatedUser), changedBy);
    }
    return updatedUser;
  }

  async delete(email: string, changedBy = "system"): Promise<boolean> {
    const oldEntity = await this.getUserByEmail(email);
    if (!oldEntity) return false;
    await auditLogService.add("User", email, "Deleted", JSON.stringify(oldEntity), null, changedBy);
    await userRepository.delete(email);
    return true;
  }

  async userExists(email: string): Promise<boolean> {
    return await userRepository.userExists(email);
  }

  async changePassword(email: string, data: ChangePasswordDTO): Promise<boolean> {
    const user = await userRepository.findOne({ where: { Email: email } });
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(data.CurrentPassword, user.Password);
    if (!valid) throw new Error("Current password is incorrect");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.NewPassword, salt);
    await userRepository.update(email, { Password: hashedPassword, Salt: salt });
    return true;
  }
}

export default new UserService();
