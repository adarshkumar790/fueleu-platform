import { useEffect,useState } from "react";
import { api } from "../../infrastructure/api";
import { Route } from "../../../core/domain/Route";

export function useRoutes(){
  const [data,setData]=useState<Route[]>([]);
  useEffect(()=>{
    api.getRoutes().then(setData);
  },[]);
  return data;
}
