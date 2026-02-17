export const Tabs=({tab,set}:{tab:string,set:(t:string)=>void})=>(
<div className="flex gap-4 mb-6">
{["routes","compare","banking","pooling"].map(t=>(
<button key={t}
onClick={()=>set(t)}
className={`px-4 py-2 rounded ${tab===t?"bg-blue-600 text-white":"bg-gray-200"}`}>
{t}
</button>
))}
</div>
);
