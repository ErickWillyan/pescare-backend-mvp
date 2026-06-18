import prismaClient from "../../prisma";

class ListTypeLocationsService {
  async execute() {
    const typeLocations = await prismaClient.typeLocation.findMany({
      where: { is_active: true },
      orderBy: { name: "asc" },
    });

    return typeLocations;
  }
}

export { ListTypeLocationsService };
