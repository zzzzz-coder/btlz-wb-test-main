import { z } from "zod";

export const TariffBoxItemSchema = z.object({
  kgvpBooking: z.number(),
  kgvpMarketplace: z.number(),
  kgvpPickup: z.number(),
  kgvpSupplier: z.number(),
  kgvpSupplierExpress: z.number(),
  paidStorageKgvp: z.number(),
  parentID: z.number(),
  parentName: z.string(),
  subjectID: z.number(),
  subjectName: z.string(),
});

export const TariffsBoxResponseSchema = z.object({
  report: z.array(TariffBoxItemSchema),
});

export type TariffBoxItem = z.infer<typeof TariffBoxItemSchema>;
export type TariffsBoxResponse = z.infer<typeof TariffsBoxResponseSchema>;