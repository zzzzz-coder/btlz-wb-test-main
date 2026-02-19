import knex from "#postgres/knex.js";
import fs from "fs/promises";
import path from "path";
import { google } from "googleapis";

let sheets: any = null;

export function initSheetsClient(keyFile: string) {
  const auth = new google.auth.GoogleAuth({
    keyFile,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  sheets = google.sheets({ version: "v4", auth });
}

async function getTariffsSorted() {
  const today = new Date().toISOString().slice(0, 10);

  const rows = await knex("tariffs_box")
    .where({ tariff_date: today })
    .orderBy("kgvp_marketplace", "asc");

  return [
    [
      "subject_id",
      "subject_name",
      "parent_id",
      "parent_name",
      "kgvp_marketplace",
    ],
    ...rows.map((r) => [
      r.subject_id,
      r.subject_name,
      r.parent_id,
      r.parent_name,
      r.kgvp_marketplace,
    ]),
  ];
}

export async function updateTariffsCsv() {
  const data = await getTariffsSorted();

  const csv = data.map((row) => row.join(",")).join("\n");

  const filePath = path.resolve("/app/tariffs_test.csv");
  await fs.writeFile(filePath, csv, "utf8");
}

export async function updateTariffsSheet(spreadsheetId: string) {
  if (!sheets) {
    throw new Error("Sheets client not initialized");
  }

  const values = await getTariffsSorted();

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: "stocks_coefs!A1",
    valueInputOption: "RAW",
    requestBody: {
      values,
    },
  });
}