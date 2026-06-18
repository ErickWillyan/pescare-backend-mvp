import prismaClient from "../../prisma";

interface SpeciesCaughtRequest {
  fk_species_id: number;
  quantity: number;
  unit_measure: string;
  unit_value: number;
  commercialized: boolean;
}

interface CommercializationRequest {
  commercialization_date?: string;
  fk_municipality_ibge_code?: string;
  total_value?: number;
  buyer_type_ids?: number[];
}

interface SaveDraftRequest {
  fishing_date?: string;
  start_time?: string;
  return_time?: string;
  operating_cost?: number;
  fk_type_location_id?: number;
  fk_fishing_method_id?: number;
  fk_municipality_ibge_code?: string;
  species?: SpeciesCaughtRequest[];
  target_group_ids?: number[];
  commercialization?: CommercializationRequest;
}

function toTime(value: string) {
  return new Date(`1970-01-01T${value}:00Z`);
}

class SaveDraftFishingRecordService {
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
  }: SaveDraftRequest) {
    const fixedUserId = Number(process.env.FIXED_USER_ID);

    const fishingRecord = await prismaClient.$transaction(async (tx) => {
      const record = await tx.fishingRecord.create({
        data: {
          fishing_date: fishing_date
            ? new Date(`${fishing_date}T00:00:00.000Z`)
            : undefined,
          start_time: start_time ? toTime(start_time) : undefined,
          return_time: return_time ? toTime(return_time) : undefined,
          operating_cost: operating_cost,
          status: "RASCUNHO",
          fk_user_id: fixedUserId,
          fk_type_location_id,
          fk_fishing_method_id,
          fk_municipality_ibge_code,
        },
      });

      if (species && species.length > 0) {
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
      }

      if (target_group_ids && target_group_ids.length > 0) {
        await tx.fishingRecordTargetGroup.createMany({
          data: target_group_ids.map((targetGroupId) => ({
            fk_fishing_record_id: record.id,
            fk_target_group_id: targetGroupId,
          })),
        });
      }

      if (commercialization) {
        const createdCommercialization = await tx.commercialization.create({
          data: {
            fk_fishing_record_id: record.id,
            commercialization_date: commercialization.commercialization_date
              ? new Date(commercialization.commercialization_date)
              : undefined,
            fk_municipality_ibge_code:
              commercialization.fk_municipality_ibge_code,
            total_value: commercialization.total_value,
          },
        });

        if (
          commercialization.buyer_type_ids &&
          commercialization.buyer_type_ids.length > 0
        ) {
          await tx.commercializationBuyer.createMany({
            data: commercialization.buyer_type_ids.map((buyerTypeId) => ({
              fk_commercialization_id: createdCommercialization.id,
              fk_buyer_type_id: buyerTypeId,
            })),
          });
        }
      }

      return record;
    });

    return fishingRecord;
  }
}

export { SaveDraftFishingRecordService };
