import { Request, Response } from "express";
import { DeleteFishingRecordService } from "../../services/fishingRecord/DeleteFishingRecordService";

class DeleteFishingRecordController {
  async handle(request: Request, response: Response) {
    const id = Number(request.params.id);

    const service = new DeleteFishingRecordService();
    const result = await service.execute(id);

    return response.json(result);
  }
}

export { DeleteFishingRecordController };
