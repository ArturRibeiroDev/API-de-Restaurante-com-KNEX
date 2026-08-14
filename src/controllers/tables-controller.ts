import { NextFunction, Response, Request } from "express";
import { AppError } from "../utils/AppError";
import { knex } from "../database/knex";
import { z } from "zod";

export class TablesController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const tables = await knex<TableRepository>("tables")
        .select()
        .orderBy("table_number");

      return response.json(tables);
    } catch (error) {
      next(error);
    }
  }
}
