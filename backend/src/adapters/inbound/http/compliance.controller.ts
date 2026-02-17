import { Router } from "express";
import { ComputeCB } from "../../../core/application/compliance/ComputeCB";
import { AdjustedCB } from "../../../core/application/compliance/AdjustedCB";

export const ComplianceController = (routeRepo:any, bankRepo:any) => {
  const r = Router();

  r.get("/cb", async (req,res)=>{
    const { shipId } = req.query as any;
    res.json(await ComputeCB(routeRepo)(shipId));
  });

  r.get("/adjusted-cb", async (req,res)=>{
    const { shipId, year } = req.query as any;
    res.json(await AdjustedCB(routeRepo,bankRepo)(shipId,Number(year)));
  });

  return r;
};
