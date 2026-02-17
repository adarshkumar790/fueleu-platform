import { computeCB } from "../../domain/Compliance";
import { RouteRepo } from "../../ports/RouteRepo";

export const ComputeCB =
  (repo: RouteRepo) =>
  async (shipId: string) => {
    const routes = await repo.findAll();
    const r = routes.find(r => r.route_id === shipId);
    if (!r) throw Error("Ship not found");

    return computeCB(r.ghg_intensity, r.fuel_consumption);
  };
