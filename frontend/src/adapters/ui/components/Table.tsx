export const Table=({cols,rows}:{cols:string[],rows:any[]})=>(
<table className="w-full border">
<thead className="bg-gray-800">
<tr>{cols.map(c=><th key={c} className="p-2">{c}</th>)}</tr>
</thead>
<tbody>
{rows.map((r,i)=>(
<tr key={i} className="border-t">
{cols.map(c=><td key={c} className="p-2">{r[c]}</td>)}
</tr>
))}
</tbody>
</table>
);
