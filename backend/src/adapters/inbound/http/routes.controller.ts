import { Router } from "express";
import { GetRoutes } from "../../../core/application/routes/GetRoutes";
import { SetBaseline } from "../../../core/application/routes/SetBaseline";
import { CompareRoutes } from "../../../core/application/routes/CompareRoutes";

export const RoutesController = (repo: any) => {
  const r = Router();

  r.get("/", async (_, res) => res.json(await GetRoutes(repo)()));

  r.post("/:id/baseline", async (req, res) => {
    await SetBaseline(repo)(req.params.id);
    res.sendStatus(204);
  });

  r.get("/comparison", async (_, res) =>
    res.json(await CompareRoutes(repo)())
  );

  return r;
};
