import { Request, Response } from "express";
import { ListBuyerTypesService } from "../../services/reference/ListBuyerTypesService";

class ListBuyerTypesController {
  async handle(request: Request, response: Response) {
    const service = new ListBuyerTypesService();
    const buyerTypes = await service.execute();

    return response.json(buyerTypes);
  }
}

export { ListBuyerTypesController };
