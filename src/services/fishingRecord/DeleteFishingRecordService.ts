import prismaClient from "../../prisma";

class DeleteFishingRecordService {
  async execute(id: number) {
    const fixedUserId = Number(process.env.FIXED_USER_ID);

    const fishingRecord = await prismaClient.fishingRecord.findFirst({
      where: { id, fk_user_id: fixedUserId },
    });

    if (!fishingRecord) {
      throw new Error("Registro de pesca não encontrado.");
    }

    await prismaClient.$transaction(async (tx) => {
      // Busca todas as comercializações para deletar os compradores
      const commercializations = await tx.commercialization.findMany({
        where: { fk_fishing_record_id: id },
        select: { id: true },
      });

      const commercializationIds = commercializations.map((c) => c.id);

      // Deleta compradores (onDelete: NoAction)
      await tx.commercializationBuyer.deleteMany({
        where: { fk_commercialization_id: { in: commercializationIds } },
      });

      // Deleta comercializações
      await tx.commercialization.deleteMany({
        where: { fk_fishing_record_id: id },
      });

      // Deleta espécies capturadas (onDelete: NoAction)
      await tx.fishingRecordSpecies.deleteMany({
        where: { fk_fishing_record_id: id },
      });

      // Deleta grupos-alvo (onDelete: NoAction)
      await tx.fishingRecordTargetGroup.deleteMany({
        where: { fk_fishing_record_id: id },
      });

      // Deleta o registro principal
      await tx.fishingRecord.delete({
        where: { id },
      });
    });

    return { message: "Registro de pesca excluído com sucesso." };
  }
}

export { DeleteFishingRecordService };
