import { Request, Response } from "express";
import { SaveDraftFishingRecordService } from "../../services/fishingRecord/SaveDraftFishingRecordService";

class SaveDraftFishingRecordController {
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

    const service = new SaveDraftFishingRecordService();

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

    return response.status(201).json(fishingRecord);
  }
}

export { SaveDraftFishingRecordController };
