import { TariffBoxItem } from "../schemas/tariffsBox.schema.js";

export function mapTariffBoxToDb(item: TariffBoxItem) {
  return {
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
  };
}