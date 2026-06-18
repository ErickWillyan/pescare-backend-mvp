import { Router } from "express";

import { ListSpeciesController } from "./controllers/reference/ListSpeciesController";
import { ListTargetGroupsController } from "./controllers/reference/ListTargetGroupsController";
import { ListFishingMethodsController } from "./controllers/reference/ListFishingMethodsController";
import { ListTypeLocationsController } from "./controllers/reference/ListTypeLocationsController";
import { ListBuyerTypesController } from "./controllers/reference/ListBuyerTypesController";
import { ListMunicipalitiesController } from "./controllers/reference/ListMunicipalitiesController";

import { CreateFishingRecordController } from "./controllers/fishingRecord/CreateFishingRecordController";
import { ListFishingRecordsController } from "./controllers/fishingRecord/ListFishingRecordsController";
import { DetailFishingRecordController } from "./controllers/fishingRecord/DetailFishingRecordController";
import { SaveDraftFishingRecordController } from "./controllers/fishingRecord/SaveDraftFishingRecordController";
import { UpdateFishingRecordController } from "./controllers/fishingRecord/UpdateFishingRecordController";
import { DeleteFishingRecordController } from "./controllers/fishingRecord/DeleteFishingRecordController";

const router = Router();

//Tabelas de referência
router.get("/reference/species", new ListSpeciesController().handle);
router.get("/reference/target-groups", new ListTargetGroupsController().handle);
router.get(
  "/reference/fishing-methods",
  new ListFishingMethodsController().handle,
);
router.get(
  "/reference/type-locations",
  new ListTypeLocationsController().handle,
);
router.get("/reference/buyer-types", new ListBuyerTypesController().handle);
router.get(
  "/reference/municipalities",
  new ListMunicipalitiesController().handle,
);

// Registro de pesca
router.post("/fishing-records", new CreateFishingRecordController().handle);
router.post("/fishing-records/draft", new SaveDraftFishingRecordController().handle);
router.put("/fishing-records/:id", new UpdateFishingRecordController().handle);
router.get("/fishing-records", new ListFishingRecordsController().handle);
router.get("/fishing-records/:id", new DetailFishingRecordController().handle);
router.delete("/fishing-records/:id", new DeleteFishingRecordController().handle);

export { router };
