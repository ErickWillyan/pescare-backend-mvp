import prismaClient from "../../prisma";

class ListFishingMethodsService {
  async execute() {
    const fishingMethods = await prismaClient.fishingMethod.findMany({
      where: { is_active: true },
      orderBy: { name: "asc" },
    });

    return fishingMethods;
  }
}

export { ListFishingMethodsService };
