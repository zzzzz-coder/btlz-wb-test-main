import { syncTariffsBox } from "#services/wb/saveTariffsBox.js";
import {
  initSheetsClient,
  updateTariffsSheet,
  updateTariffsCsv,
} from "#services/googleSheetsClient.js";

const ONE_HOUR = 60 * 60 * 1000;
const IS_TEST = process.env.TEST_VER === "1";

if (!IS_TEST) {
  initSheetsClient("/app/keys/service-account.json");
}

const SPREADSHEETS = [
  "1AbcD1234EfGhIjKLmNoPqRsTuVwXyZ",
  "1ZxYwVuTsRqPoNmLkJiHgFeDcBa98765",
];

async function job() {
  try {
    if (process.env.WB_TOKEN) {
      await syncTariffsBox(process.env.WB_TOKEN);
      console.log(`[${new Date().toISOString()}] Tariffs synced`);
    } else {
      console.log("WB_TOKEN не задан, пропускаем синхронизацию");
    }

    if (IS_TEST) {
      await updateTariffsCsv();
      console.log("CSV updated (test mode)");
    } else {
      for (const id of SPREADSHEETS) {
        await updateTariffsSheet(id);
        console.log(`Spreadsheet ${id} updated`);
      }
    }
  } catch (e) {
    console.error(`[${new Date().toISOString()}] Sync failed:`, e);
  }
}

await job();

setInterval(job, ONE_HOUR);