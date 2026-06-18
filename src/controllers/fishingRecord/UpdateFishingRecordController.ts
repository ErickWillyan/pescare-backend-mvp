import { Request, Response } from "express";
import { UpdateFishingRecordService } from "../../services/fishingRecord/UpdateFishingRecordService";

class UpdateFishingRecordController {
  async handle(request: Request, response: Response) {
    const id = Number(request.params.id);
    const {
      finalize,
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

    const service = new UpdateFishingRecordService();

    const fishingRecord = await service.execute({
      id,
      finalize,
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

export { UpdateFishingRecordController };
