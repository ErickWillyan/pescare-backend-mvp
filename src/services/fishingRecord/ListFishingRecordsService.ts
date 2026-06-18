import prismaClient from "../../prisma";

class ListFishingRecordsService {
  async execute() {
    const fixedUserId = Number(process.env.FIXED_USER_ID);

    const fishingRecords = await prismaClient.fishingRecord.findMany({
      where: { fk_user_id: fixedUserId },
      orderBy: { fishing_date: "desc" },
      include: {
        type_location: true,
        fishing_method: true,
        municipality: true,
        fishing_record_species: {
          include: { species: true },
        },
        fishing_record_target_groups: {
          include: { target_group: true },
        },
        commercializations: {
          include: {
            commercialization_buyers: {
              include: { buyer_type: true },
            },
          },
        },
      },
    });

    return fishingRecords;
  }
}

export { ListFishingRecordsService };
