import { RouteRepo } from "../../ports/RouteRepo";
import { TARGET_INTENSITY } from "../../domain/Compliance";

export const CompareRoutes =
  (repo: RouteRepo) =>
  async () => {
    const routes = await repo.findAll();
    const baseline = routes.find(r => r.is_baseline);
    if (!baseline) throw Error("No baseline set");

    return routes.map(r => {
      const percent =
        ((r.ghg_intensity / baseline.ghg_intensity) - 1) * 100;

      return {
        ...r,
        percentDiff: percent,
        compliant: r.ghg_intensity <= TARGET_INTENSITY
      };
    });
  };
