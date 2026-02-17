import { Route } from "../domain/Route";
import { ComparisonRoute } from "../domain/Comparison";
import { PoolMember } from "../domain/Pool";

export interface ApiPort {
  getRoutes(): Promise<Route[]>;
  setBaseline(id:string): Promise<void>;
  getComparison(): Promise<ComparisonRoute[]>;

  getCB(shipId:string,year:number):Promise<number>;
  bank(shipId:string,year:number,amount:number):Promise<void>;
  apply(shipId:string,year:number,amount:number):Promise<void>;

  createPool(year:number,members:PoolMember[]):Promise<any>;
}
