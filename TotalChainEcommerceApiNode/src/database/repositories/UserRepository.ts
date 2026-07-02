import { BaseRepository } from "./BaseRepository";
import { User } from "../models/User";
import { IUserRepository } from "./interfaces/IUserRepository";
import { QueryTypes } from "sequelize";

export class UserRepository
  extends BaseRepository<User>
  implements IUserRepository
{
  constructor() {
    super(User);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.findOne({ where: { Email: email } });
  }

  async userExists(email: string): Promise<boolean> {
    return await this.exists(email);
  }

  async getUserWithCart(email: string): Promise<User | null> {
    return await this.findOne({
      where: { Email: email },
      include: [{ association: "Cart" }],
    });
  }

  async getAllUsers(): Promise<User[]> {
    return await this.model.sequelize!.query(
      `SELECT u.*, c."Enabled" as "hasActiveCart"
       FROM "Users" u
       LEFT JOIN "Carts" c ON u."Email" = c."UserEmail" AND c."Enabled" = true`,
      { type: QueryTypes.SELECT }
    );
  }
}

export default new UserRepository();
