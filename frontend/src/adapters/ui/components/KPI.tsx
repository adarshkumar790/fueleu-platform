export const KPI=({label,value}:{label:string,value:any})=>(
<div className="p-4 bg-red-900 shadow rounded">
<div className="text-gray-500 text-sm">{label}</div>
<div className="text-xl font-bold">{value}</div>
</div>
);
