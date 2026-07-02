import bcrypt from "bcryptjs";
import { IHashService, HashResult } from "./interfaces/IHashService";

export class HashService implements IHashService {
  hash(plainText: string): HashResult;
  hash(plainText: string, salt: string): HashResult;
  hash(plainText: string, salt?: string): HashResult {
    const usedSalt = salt || bcrypt.genSaltSync(10);
    const hashValue = bcrypt.hashSync(plainText, usedSalt);
    return { Hash: hashValue, Salt: usedSalt };
  }
}

export default new HashService();
