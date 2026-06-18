import { Request, Response } from "express";
import { CreateFishingRecordService } from "../../services/fishingRecord/CreateFishingRecordService";

class CreateFishingRecordController {
  async handle(request: Request, response: Response) {
    const {
      fishing_date,
      start_time,
      return_time,
      operating_cost,
      fk_type_location_id,
      fk_fishing_method_id,
      fk_municipality_ibge_code,
      species,
      target_group_ids,
      commercialization,
    } = request.body;

    const service = new CreateFishingRecordService();

    const fishingRecord = await service.execute({
      fishing_date,
      start_time,
      return_time,
      operating_cost,
      fk_type_location_id,
      fk_fishing_method_id,
      fk_municipality_ibge_code,
      species,
      target_group_ids,
      commercialization,
    });

    return response.json(fishingRecord);
  }
}

export { CreateFishingRecordController };
