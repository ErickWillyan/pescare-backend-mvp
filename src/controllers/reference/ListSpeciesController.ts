import { Request, Response } from "express";
import { ListSpeciesService } from "../../services/reference/ListSpeciesService";

class ListSpeciesController {
  async handle(request: Request, response: Response) {
    const service = new ListSpeciesService();
    const species = await service.execute();

    return response.json(species);
  }
}

export { ListSpeciesController };
