import { Request, Response } from "express";
import { ListTypeLocationsService } from "../../services/reference/ListTypeLocationsService";

class ListTypeLocationsController {
  async handle(request: Request, response: Response) {
    const service = new ListTypeLocationsService();
    const typeLocations = await service.execute();

    return response.json(typeLocations);
  }
}

export { ListTypeLocationsController };
