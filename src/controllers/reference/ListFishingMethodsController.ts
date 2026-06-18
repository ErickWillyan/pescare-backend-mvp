import { Request, Response } from "express";
import { ListFishingMethodsService } from "../../services/reference/ListFishingMethodsService";

class ListFishingMethodsController {
  async handle(request: Request, response: Response) {
    const service = new ListFishingMethodsService();
    const fishingMethods = await service.execute();

    return response.json(fishingMethods);
  }
}

export { ListFishingMethodsController };
