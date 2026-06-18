import prismaClient from "../src/prisma";

async function seedMunicipalities() {
  const count = await prismaClient.municipality.count();
  if (count > 0) return;

  await prismaClient.municipality.createMany({
    data: [
      { ibge_code: "3547304", name: "Santana de Parnaíba", uf: "SP" },
      { ibge_code: "3550308", name: "São Paulo", uf: "SP" },
    ],
  });
}

async function seedTargetGroups() {
  const count = await prismaClient.targetGroup.count();
  if (count > 0) return;

  await prismaClient.targetGroup.createMany({
    data: [
      { name: "Algas", is_active: true },
      { name: "Crustáceos", is_active: true },
      { name: "Moluscos", is_active: true },
      { name: "Mariscos", is_active: true },
      { name: "Peixes", is_active: true },
      { name: "Quelônios (Tartarugas de água doce)", is_active: true },
      { name: "Répteis (Jacarés e outros)", is_active: true },
    ],
  });
}

async function seedFishingMethods() {
  const count = await prismaClient.fishingMethod.count();
  if (count > 0) return;

  await prismaClient.fishingMethod.createMany({
    data: [
      { name: "Arrasto", is_active: true },
      { name: "Linha", is_active: true },
      { name: "Emalhe", is_active: true },
      { name: "Cerco", is_active: true },
      { name: "Covos", is_active: true },
      { name: "Tarrafa", is_active: true },
      { name: "Matapi", is_active: true },
      { name: "Espinhel", is_active: true },
      { name: "Vara", is_active: true },
      { name: "Linha de mão", is_active: true },
      { name: "Mariscagem", is_active: true },
    ],
  });
}

async function seedTypeLocations() {
  const count = await prismaClient.typeLocation.count();
  if (count > 0) return;

  await prismaClient.typeLocation.createMany({
    data: [
      { name: "Açude", is_active: true },
      { name: "Estuário", is_active: true },
      { name: "Mar", is_active: true },
      { name: "Lago", is_active: true },
      { name: "Lagoa", is_active: true },
      { name: "Rio", is_active: true },
      { name: "Represa", is_active: true },
      { name: "Reservatório", is_active: true },
      { name: "Laguna", is_active: true },
    ],
  });
}

async function seedBuyerTypes() {
  const count = await prismaClient.buyerType.count();
  if (count > 0) return;

  await prismaClient.buyerType.createMany({
    data: [
      { name: "Associação", is_active: true },
      { name: "Cooperativa", is_active: true },
      { name: "Colônia", is_active: true },
      { name: "Comércio de pescados (Feira, Mercado)", is_active: true },
      { name: "Intermediário / Atravessador", is_active: true },
      { name: "Supermercado", is_active: true },
      { name: "Venda direta ao consumidor", is_active: true },
      { name: "Outros", is_active: true },
    ],
  });
}

async function seedSpecies() {
  const count = await prismaClient.species.count();
  if (count > 0) return;

  const targetGroups = await prismaClient.targetGroup.findMany();
  const targetGroupId = (name: string) =>
    targetGroups.find((group) => group.name === name)?.id;

  await prismaClient.species.createMany({
    data: [
      {
        scientific_name: "Mugil liza",
        main_name: "Tainha",
        description: "Peixe comum em estuários e regiões costeiras.",
        is_active: true,
        fk_target_group_id: targetGroupId("Peixes"),
      },
      {
        scientific_name: "Arapaima gigas",
        main_name: "Pirarucu",
        description: "Um dos maiores peixes de água doce do mundo.",
        is_active: true,
        fk_target_group_id: targetGroupId("Peixes"),
      },
      {
        scientific_name: "Penaeus spp.",
        main_name: "Camarão",
        description: "Crustáceo amplamente capturado na pesca artesanal.",
        is_active: true,
        fk_target_group_id: targetGroupId("Crustáceos"),
      },
      {
        scientific_name: "Ucides cordatus",
        main_name: "Caranguejo-uçá",
        description: "Capturado em regiões de manguezal.",
        is_active: true,
        fk_target_group_id: targetGroupId("Crustáceos"),
      },
      {
        scientific_name: "Crassostrea spp.",
        main_name: "Ostra",
        description: "Molusco bivalve coletado em estuários.",
        is_active: true,
        fk_target_group_id: targetGroupId("Moluscos"),
      },
      {
        scientific_name: "Podocnemis expansa",
        main_name: "Tartaruga-da-amazônia",
        description: "Quelônio de água doce da região amazônica.",
        is_active: true,
        fk_target_group_id: targetGroupId(
          "Quelônios (Tartarugas de água doce)",
        ),
      },
    ],
  });
}

async function seedFixedUser() {
  const fixedEmail = "pescador.teste@pescare.app";
  const existing = await prismaClient.user.findFirst({
    where: { email: fixedEmail },
  });
  if (existing) {
    console.log(`Usuário fixo já existe (id=${existing.id}).`);
    return;
  }

  const municipality = await prismaClient.municipality.findFirst({
    where: { ibge_code: "3547304" },
  });

  const user = await prismaClient.user.create({
    data: {
      name: "José da Silva",
      email: fixedEmail,
      password: "12345678",
      registration_date: new Date(),
      user_type: "PESCADOR",
      is_active: true,
      fk_municipality_ibge_code: municipality?.ibge_code,
    },
  });

  console.log(
    `Usuário fixo criado com id=${user.id}. Defina FIXED_USER_ID=${user.id} no .env.`,
  );
}

async function main() {
  await seedMunicipalities();
  await seedTargetGroups();
  await seedFishingMethods();
  await seedTypeLocations();
  await seedBuyerTypes();
  await seedSpecies();
  await seedFixedUser();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prismaClient.$disconnect();
  });
