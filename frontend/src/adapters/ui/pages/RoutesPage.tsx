import { useRoutes } from "../hooks/useRoutes";
import { api } from "../../infrastructure/api";

export default function RoutesPage(){
  const routes=useRoutes();

  return(
<div>
<table className="w-full">
<thead>
<tr>
<th>ID</th><th>Fuel</th><th>GHG</th><th></th>
</tr>
</thead>
<tbody>
{routes.map(r=>(
<tr key={r.route_id}>
<td>{r.route_id}</td>
<td>{r.fuel_type}</td>
<td>{r.ghg_intensity}</td>
<td>
<button className="bg-blue-500 text-white px-2"
onClick={()=>api.setBaseline(r.route_id)}>
Baseline
</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
);
}
