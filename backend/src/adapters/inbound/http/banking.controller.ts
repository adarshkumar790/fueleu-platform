import { Router } from "express";
import { BankSurplus } from "../../../core/application/banking/BankSurplus";
import { ApplyBanked } from "../../../core/application/banking/ApplyBanked";

export const BankingController = (repo:any) => {
  const r = Router();

  r.post("/bank", async (req,res)=>{
    const { shipId,year,amount } = req.body;
    await BankSurplus(repo)(shipId,year,amount);
    res.sendStatus(200);
  });

  r.post("/apply", async (req,res)=>{
    const { shipId,year,amount } = req.body;
    await ApplyBanked(repo)(shipId,year,amount);
    res.sendStatus(200);
  });

  return r;
};
