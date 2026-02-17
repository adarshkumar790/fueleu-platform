export interface BankRepo {
  getTotal(shipId: string, year: number): Promise<number>;
  add(shipId: string, year: number, amount: number): Promise<void>;
}
