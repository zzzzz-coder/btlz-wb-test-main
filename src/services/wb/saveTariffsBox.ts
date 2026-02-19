import knex from "#postgres/knex.js";
import { fetchTariffsBox } from "./wbClient.js";

export async function syncTariffsBox(token: string) {
  const items = await fetchTariffsBox(token);
  const today = new Date().toISOString().slice(0, 10);

  const rows = items.map((item) => ({
    subject_id: item.subjectID,
    subject_name: item.subjectName,
    parent_id: item.parentID,
    parent_name: item.parentName,
    kgvp_booking: item.kgvpBooking,
    kgvp_marketplace: item.kgvpMarketplace,
    kgvp_pickup: item.kgvpPickup,
    kgvp_supplier: item.kgvpSupplier,
    kgvp_supplier_express: item.kgvpSupplierExpress,
    paid_storage_kgvp: item.paidStorageKgvp,
    tariff_date: today,
    updated_at: knex.fn.now(),
  }));

  await knex("tariffs_box")
    .insert(rows)
    .onConflict(["subject_id", "tariff_date"])
    .merge();

  console.log(`[${new Date().toISOString()}] Tariffs saved to DB, count: ${rows.length}`);
}