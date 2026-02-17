import { Pool } from "pg";
import { RouteRepo } from "../../../core/ports/RouteRepo";

export class RouteRepoPG implements RouteRepo {
  constructor(private db: Pool) {}

  async findAll() {
    console.log("Querying all routes from DB");
    const { rows } = await this.db.query("select * from routes order by route_id");
    console.log("Retrieved routes:", rows);
    return rows;
  }

  async setBaseline(id: string) {
    await this.db.query("update routes set is_baseline=false");
    await this.db.query(
      "update routes set is_baseline=true where route_id=$1",
      [id]
    );
  }

  async getBaseline() {
    const { rows } = await this.db.query(
      "select * from routes where is_baseline=true limit 1"
    );
    return rows[0] || null;
  }
}
