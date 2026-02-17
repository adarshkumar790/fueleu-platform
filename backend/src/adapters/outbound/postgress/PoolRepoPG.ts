import { Pool } from "pg";
import { PoolRepo } from "../../../core/ports/PoolRep";

export class PoolRepoPG implements PoolRepo {
  constructor(private db: Pool) {}

  async savePool(year: number, members: any[]) {
    const { rows } = await this.db.query(
      "insert into pools(year) values($1) returning id",
      [year]
    );
    const id = rows[0].id;

    for (const m of members) {
      await this.db.query(
        "insert into pool_members(pool_id,ship_id,cb_before,cb_after) values($1,$2,$3,$4)",
        [id, m.shipId, m.before, m.after]
      );
    }
  }
}
