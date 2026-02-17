import { useState } from "react";
import { api } from "../../infrastructure/api";

export function useBanking(){
  const [cb,setCb]=useState<number>();

  const load=async(id:string,year:number)=>{
    setCb(await api.getCB(id,year));
  };

  return {cb,load,bank:api.bank,apply:api.apply};
}
