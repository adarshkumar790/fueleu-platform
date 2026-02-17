import { useState } from "react";
import { usePooling } from "../hooks/usePooling";

export default function PoolingPage(){
const {result,create}=usePooling();

return(
<div>
<button
className="bg-blue-600 text-white px-3 py-2"
onClick={()=>create(2024,[
{shipId:"R001",cb:1000},
{shipId:"R002",cb:-500}
])}>
Create Pool
</button>

<pre>{JSON.stringify(result,null,2)}</pre>
</div>
);
}
