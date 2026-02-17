import { ApiPort } from "../ports/ApiPort";
import { PoolMember } from "../domain/Pool";

export const createPool =
(api:ApiPort,year:number,members:PoolMember[]) =>
  api.createPool(year,members);
