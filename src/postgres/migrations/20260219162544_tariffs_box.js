/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function up(knex) {
  return knex.schema.createTable("tariffs_box", (table) => {
    table.integer("subject_id").notNullable();
    table.text("subject_name").notNullable();

    table.integer("parent_id").notNullable();
    table.text("parent_name").notNullable();

    table.decimal("kgvp_booking", 10, 2);
    table.decimal("kgvp_marketplace", 10, 2);
    table.decimal("kgvp_pickup", 10, 2);
    table.decimal("kgvp_supplier", 10, 2);
    table.decimal("kgvp_supplier_express", 10, 2);
    table.decimal("paid_storage_kgvp", 10, 2);

    table.date("tariff_date").notNullable().defaultTo(knex.fn.now());

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());

    table.primary(["subject_id", "tariff_date"]);
  });
}

/**
 * @param {import("knex").Knex} knex
 * @returns {Promise<void>}
 */
export async function down(knex) {
  return knex.schema.dropTable("tariffs_box");
}