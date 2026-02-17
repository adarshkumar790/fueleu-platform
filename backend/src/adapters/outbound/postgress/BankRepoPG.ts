import { Pool } from "pg";
import { BankRepo } from "../../../core/ports/BankRepo";

export class BankRepoPG implements BankRepo {
  constructor(private db: Pool) {}

  async getTotal(shipId: string, year: number) {
    const { rows } = await this.db.query(
      "select coalesce(sum(amount_gco2eq),0) total from bank_entries where ship_id=$1 and year=$2",
      [shipId, year]
    );
    return Number(rows[0].total);
  }

  async add(shipId: string, year: number, amount: number) {
    await this.db.query(
      "insert into bank_entries(ship_id,year,amount_gco2eq) values($1,$2,$3)",
      [shipId, year, amount]
    );
  }
}
