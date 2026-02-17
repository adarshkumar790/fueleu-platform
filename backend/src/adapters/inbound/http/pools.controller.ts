import { Router } from "express";
import { CreatePool } from "../../../core/application/pooling/CreatePool";

export const PoolsController = (repo:any) => {
  const r = Router();

  r.post("/", async (req,res)=>{
    const members = req.body.members;
    const result = CreatePool(members);
    await repo.savePool(req.body.year,result);
    res.json(result);
  });

  return r;
};
