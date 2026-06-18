import prismaClient from "../../prisma";

class ListTargetGroupsService {
  async execute() {
    const targetGroups = await prismaClient.targetGroup.findMany({
      where: { is_active: true },
      orderBy: { name: "asc" },
    });

    return targetGroups;
  }
}

export { ListTargetGroupsService };
