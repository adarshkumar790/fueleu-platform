import { RouteRepo } from "../../ports/RouteRepo";

export const SetBaseline =
  (repo: RouteRepo) =>
  async (id: string) => {
    await repo.setBaseline(id);
  };
