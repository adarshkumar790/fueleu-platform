import { BankRepo } from "../../ports/BankRepo";

export const BankSurplus =
  (repo: BankRepo) =>
  async (shipId: string, year: number, amount: number) => {
    if (amount <= 0) throw Error("Must be positive");
    await repo.add(shipId, year, amount);
  };
