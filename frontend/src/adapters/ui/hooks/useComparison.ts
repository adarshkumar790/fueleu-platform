import { useEffect,useState } from "react";
import { api } from "../../infrastructure/api";

export function useComparison(){
  const [data,setData]=useState<any[]>([]);
  useEffect(()=>{
    api.getComparison().then(setData);
  },[]);
  return data;
}
