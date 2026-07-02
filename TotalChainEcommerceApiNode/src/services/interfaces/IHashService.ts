export interface HashResult {
  Hash: string;
  Salt: string;
}

export interface IHashService {
  hash(plainText: string): HashResult;
  hash(plainText: string, salt: string): HashResult;
}
