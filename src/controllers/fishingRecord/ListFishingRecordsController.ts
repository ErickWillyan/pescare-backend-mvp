import { Request, Response } from "express";
import { ListFishingRecordsService } from "../../services/fishingRecord/ListFishingRecordsService";

class ListFishingRecordsController {
  async handle(request: Request, response: Response) {
    const service = new ListFishingRecordsService();
    const fishingRecords = await service.execute();

    return response.json(fishingRecords);
  }
}

export { ListFishingRecordsController };
