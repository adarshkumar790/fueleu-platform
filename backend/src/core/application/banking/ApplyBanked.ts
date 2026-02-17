import { BankRepo } from "../../ports/BankRepo";

export const ApplyBanked =
  (repo: BankRepo) =>
  async (shipId: string, year: number, amount: number) => {
    const total = await repo.getTotal(shipId, year);
    if (amount > total) throw Error("Insufficient banked");

    await repo.add(shipId, year, -amount);
  };
