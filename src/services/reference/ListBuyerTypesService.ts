import prismaClient from "../../prisma";

class ListBuyerTypesService {
  async execute() {
    const buyerTypes = await prismaClient.buyerType.findMany({
      where: { is_active: true },
      orderBy: { name: "asc" },
    });

    return buyerTypes;
  }
}

export { ListBuyerTypesService };
