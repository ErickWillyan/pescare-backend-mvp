import { Request, Response } from "express";
import { ListMunicipalitiesService } from "../../services/reference/ListMunicipalitiesService";

class ListMunicipalitiesController {
  async handle(request: Request, response: Response) {
    const service = new ListMunicipalitiesService();
    const municipalities = await service.execute();

    return response.json(municipalities);
  }
}

export { ListMunicipalitiesController };
