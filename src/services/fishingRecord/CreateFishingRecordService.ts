import prismaClient from "../../prisma";

interface SpeciesCaughtRequest {
  fk_species_id: number;
  quantity: number;
  unit_measure: string;
  unit_value: number;
  commercialized: boolean;
}

interface CommercializationRequest {
  commercialization_date: string;
  fk_municipality_ibge_code: string;
  total_value: number;
  buyer_type_ids: number[];
}

interface CreateFishingRecordRequest {
  fishing_date: string;
  start_time: string;
  return_time: string;
  operating_cost?: number;
  fk_type_location_id: number;
  fk_fishing_method_id: number;
  fk_municipality_ibge_code: string;
  species: SpeciesCaughtRequest[];
  target_group_ids: number[];
  commercialization?: CommercializationRequest;
}

function toTime(value: string) {
  return new Date(`1970-01-01T${value}:00Z`);
}

class CreateFishingRecordService {
  async execute({
    fishing_date,
    start_time,
    return_time,
    operating_cost,
    fk_type_location_id,
    fk_fishing_method_id,
    fk_municipality_ibge_code,
    species,
    target_group_ids,
    commercialization,
  }: CreateFishingRecordRequest) {
    const fishingDate = new Date(`${fishing_date}T00:00:00.000Z`);
    const todayDateOnly = new Date().toISOString().slice(0, 10);

    if (fishing_date > todayDateOnly) {
      throw new Error("A data da atividade pesqueira não pode ser futura.");
    }

    if (toTime(return_time).getTime() < toTime(start_time).getTime()) {
      throw new Error(
        "O horário de retorno não pode ser anterior ao horário de saída."
      );
    }

    if (!species || species.length === 0) {
      throw new Error("Informe ao menos uma espécie capturada.");
    }

    if (!target_group_ids || target_group_ids.length === 0) {
      throw new Error("Informe ao menos um grupo-alvo da pescaria.");
    }

    if (commercialization && commercialization.buyer_type_ids.length === 0) {
      throw new Error(
        "Informe ao menos um tipo de comprador para a comercialização."
      );
    }

    const fixedUserId = Number(process.env.FIXED_USER_ID);

    const fishingRecord = await prismaClient.$transaction(async (tx) => {
      const record = await tx.fishingRecord.create({
        data: {
          fishing_date: fishingDate,
          start_time: toTime(start_time),
          return_time: toTime(return_time),
          operating_cost: operating_cost,
          status: "CONCLUIDO",
          fk_user_id: fixedUserId,
          fk_type_location_id,
          fk_fishing_method_id,
          fk_municipality_ibge_code,
        },
      });

      await tx.fishingRecordSpecies.createMany({
        data: species.map((item) => ({
          fk_fishing_record_id: record.id,
          fk_species_id: item.fk_species_id,
          quantity: item.quantity,
          unit_measure: item.unit_measure,
          unit_value: item.unit_value,
          commercialized: item.commercialized,
        })),
      });

      await tx.fishingRecordTargetGroup.createMany({
        data: target_group_ids.map((targetGroupId) => ({
          fk_fishing_record_id: record.id,
          fk_target_group_id: targetGroupId,
        })),
      });

      if (commercialization) {
        const createdCommercialization = await tx.commercialization.create({
          data: {
            fk_fishing_record_id: record.id,
            commercialization_date: new Date(
              commercialization.commercialization_date
            ),
            fk_municipality_ibge_code:
              commercialization.fk_municipality_ibge_code,
            total_value: commercialization.total_value,
          },
        });

        await tx.commercializationBuyer.createMany({
          data: commercialization.buyer_type_ids.map((buyerTypeId) => ({
            fk_commercialization_id: createdCommercialization.id,
            fk_buyer_type_id: buyerTypeId,
          })),
        });
      }

      return record;
    });

    return fishingRecord;
  }
}

export { CreateFishingRecordService };
