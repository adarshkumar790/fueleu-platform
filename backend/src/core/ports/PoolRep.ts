export interface PoolRepo {
  savePool(year: number, members: any[]): Promise<void>;
}
