import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  const hasOrders = await knex.schema.hasTable("orders");

  if (!hasOrders) {
    return;
  }

  const hasOldColumn = await knex.schema.hasColumn("orders", "tables_session_id");
  const hasNewColumn = await knex.schema.hasColumn("orders", "table_session_id");

  if (hasOldColumn && !hasNewColumn) {
    await knex.schema.table("orders", (table) => {
      table.renameColumn("tables_session_id", "table_session_id");
    });
  }
}

export async function down(knex: Knex): Promise<void> {
  const hasOrders = await knex.schema.hasTable("orders");

  if (!hasOrders) {
    return;
  }

  const hasOldColumn = await knex.schema.hasColumn("orders", "tables_session_id");
  const hasNewColumn = await knex.schema.hasColumn("orders", "table_session_id");

  if (hasNewColumn && !hasOldColumn) {
    await knex.schema.table("orders", (table) => {
      table.renameColumn("table_session_id", "tables_session_id");
    });
  }
}
