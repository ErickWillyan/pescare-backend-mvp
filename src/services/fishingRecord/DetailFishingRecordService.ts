import prismaClient from "../../prisma";

class DetailFishingRecordService {
  async execute(id: number) {
    const fixedUserId = Number(process.env.FIXED_USER_ID);

    const fishingRecord = await prismaClient.fishingRecord.findFirst({
      where: { id, fk_user_id: fixedUserId },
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

    if (!fishingRecord) {
      throw new Error("Registro de pesca não encontrado.");
    }

    return fishingRecord;
  }
}

export { DetailFishingRecordService };
