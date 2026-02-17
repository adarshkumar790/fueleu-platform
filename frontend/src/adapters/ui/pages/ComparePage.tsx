import { useComparison } from "../hooks/useComparison";

export default function ComparePage(){
const data=useComparison();

return(
<table className="w-full bg-red-900/10 rounded-lg overflow-hidden">
<thead>
<tr>
<th>ID</th><th>Diff%</th><th>OK</th>
</tr>
</thead>
<tbody>
{data.map(r=>(
<tr key={r.route_id}>
<td>{r.route_id}</td>
<td>{r.percentDiff.toFixed(2)}%</td>
<td>{r.compliant?"✅":"❌"}</td>
</tr>
))}
</tbody>
</table>
);
}
