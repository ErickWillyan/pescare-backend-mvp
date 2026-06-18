import { Request, Response } from "express";
import { DetailFishingRecordService } from "../../services/fishingRecord/DetailFishingRecordService";

class DetailFishingRecordController {
  async handle(request: Request, response: Response) {
    const id = Number(request.params.id);

    const service = new DetailFishingRecordService();
    const fishingRecord = await service.execute(id);

    return response.json(fishingRecord);
  }
}

export { DetailFishingRecordController };
