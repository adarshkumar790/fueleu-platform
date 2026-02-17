import express from "express";
import { db } from "../src/infrastructure/db/connection";
import { RouteRepoPG } from "../src/adapters/outbound/postgress/RouteRepoPG";
import { BankRepoPG } from "../src/adapters/outbound/postgress/BankRepoPG";
import { PoolRepoPG } from "../src/adapters/outbound/postgress/PoolRepoPG";
import { RoutesController } from "../src/adapters/inbound/http/routes.controller";
import { ComplianceController } from "../src/adapters/inbound/http/compliance.controller";
import { BankingController } from "../src/adapters/inbound/http/banking.controller";
import { PoolsController } from "../src/adapters/inbound/http/pools.controller";
import cors from "cors";



const app = express();
app.use(express.json());
app.use(cors());


const routeRepo = new RouteRepoPG(db);
const bankRepo = new BankRepoPG(db);
const poolRepo = new PoolRepoPG(db);

app.use("/routes",RoutesController(routeRepo));
app.use("/compliance",ComplianceController(routeRepo,bankRepo));
app.use("/banking",BankingController(bankRepo));
app.use("/pools",PoolsController(poolRepo));

app.listen(3000,()=>console.log("API running on 3000"));
