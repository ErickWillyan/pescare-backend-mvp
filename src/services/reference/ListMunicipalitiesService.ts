import prismaClient from "../../prisma";

class ListMunicipalitiesService {
  async execute() {
    const municipalities = await prismaClient.municipality.findMany({
      orderBy: { name: "asc" },
    });

    return municipalities;
  }
}

export { ListMunicipalitiesService };
