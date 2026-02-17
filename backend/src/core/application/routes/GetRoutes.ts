import { RouteRepo } from "../../ports/RouteRepo";
export const GetRoutes = (repo: RouteRepo) => () => repo.findAll();
