import { IBaseRepository } from "./IBaseRepository";
import { User } from "../../models/User";

export interface IUserRepository extends IBaseRepository<User> {
  getUserByEmail(email: string): Promise<User | null>;
  userExists(email: string): Promise<boolean>;
  getUserWithCart(email: string): Promise<User | null>;
  getAllUsers(): Promise<User[]>;
}
