import prismaClient from "../../prisma";

class ListSpeciesService {
  async execute() {
    const species = await prismaClient.species.findMany({
      where: { is_active: true },
      orderBy: { main_name: "asc" },
    });

    return species;
  }
}

export { ListSpeciesService };
