import stockRepository from "../database/repositories/StockRepository";
import { StockDTO, StockMapper } from "../core/dtos/StockDTO";
import { IStockService } from "./interfaces/IStockService";

export class StockService implements IStockService {
  async getAll(): Promise<StockDTO[]> {
    const results = await stockRepository.getAll();
    return StockMapper.toDTOList(results);
  }

  async getByProductId(productId: string): Promise<StockDTO[]> {
    const results = await stockRepository.getByProductId(productId);
    return StockMapper.toDTOList(results);
  }

  async create(data: Partial<StockDTO>): Promise<StockDTO> {
    const result = await stockRepository.create(data);
    const full = await stockRepository.getById(result.Id);
    return StockMapper.toDTO(full!);
  }

  async update(id: string, data: Partial<StockDTO>): Promise<StockDTO> {
    const result = await stockRepository.update(id, data);
    return StockMapper.toDTO(result);
  }

  async delete(id: string): Promise<boolean> {
    return await stockRepository.delete(id);
  }
}

export default new StockService();
