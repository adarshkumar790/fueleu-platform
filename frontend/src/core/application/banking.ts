import { ApiPort } from "../ports/ApiPort";

export const fetchCB = (api:ApiPort,id:string,year:number)=>
  api.getCB(id,year);

export const bankCB = (api:ApiPort,id:string,year:number,amt:number)=>
  api.bank(id,year,amt);

export const applyCB = (api:ApiPort,id:string,year:number,amt:number)=>
  api.apply(id,year,amt);
