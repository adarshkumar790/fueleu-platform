import { BankRepo } from "../../ports/BankRepo";
import { ComputeCB } from "./ComputeCB";
import { RouteRepo } from "../../ports/RouteRepo";

export const AdjustedCB =
  (routeRepo: RouteRepo, bankRepo: BankRepo) =>
  async (shipId: string, year: number) => {
    const base = await ComputeCB(routeRepo)(shipId);
    const banked = await bankRepo.getTotal(shipId, year);
    return base + banked;
  };
