import { Request, Response } from "express";
import { ListTargetGroupsService } from "../../services/reference/ListTargetGroupsService";

class ListTargetGroupsController {
  async handle(request: Request, response: Response) {
    const service = new ListTargetGroupsService();
    const targetGroups = await service.execute();

    return response.json(targetGroups);
  }
}

export { ListTargetGroupsController };
