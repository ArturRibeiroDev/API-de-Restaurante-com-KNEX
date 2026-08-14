import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  const exists = await knex.schema.hasTable("tables_sessions");

  if (!exists) {
    await knex.schema.createTable("tables_sessions", (table) => {
      table.increments("id").primary();
      table.integer("table_id").notNullable().references("id").inTable("tables");
      table.timestamp("opened_at").defaultTo(knex.fn.now());
      table.time("closed_at");
    });
  }
}

export async function down(knex: Knex): Promise<void> {
  const ordersExists = await knex.schema.hasTable("orders");

  if (!ordersExists) {
    await knex.schema.dropTableIfExists("tables_sessions");
  }
}
