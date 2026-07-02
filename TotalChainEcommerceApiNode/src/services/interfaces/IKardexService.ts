import { KardexDTO, KardexMovementDTO } from "../../core/dtos/KardexDTO";

export interface IKardexService {
  getAll(): Promise<KardexDTO[]>;
  getById(id: number): Promise<KardexDTO | null>;
  getByProductId(productId: string): Promise<KardexDTO[]>;
  getByDateRange(startDate: Date, endDate: Date): Promise<KardexDTO[]>;
  registerEntry(productId: string, quantity: number): Promise<KardexDTO>;
  registerExit(productId: string, quantity: number): Promise<KardexDTO>;
}
