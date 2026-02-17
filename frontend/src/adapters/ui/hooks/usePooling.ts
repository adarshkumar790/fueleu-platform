import { useState } from "react";
import { api } from "../../infrastructure/api";

export function usePooling(){
  const [result,setResult]=useState<any>();

  const create=async(year:number,members:any[])=>{
    setResult(await api.createPool(year,members));
  };

  return {result,create};
}
