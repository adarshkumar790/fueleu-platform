import { Route } from "../domain/Route";

export interface RouteRepo {
  findAll(): Promise<Route[]>;
  setBaseline(id: string): Promise<void>;
  getBaseline(): Promise<Route | null>;
}
