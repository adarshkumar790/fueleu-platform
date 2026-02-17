import { useState } from "react";
import { useBanking } from "../hooks/useBanking";

export default function BankingPage(){
const {cb,load,bank,apply}=useBanking();
const [ship,setShip]=useState("R001");
const year=2024;

return(
<div className="space-y-4">

<button onClick={()=>load(ship,year)}
className="bg-blue-600 text-white px-3 py-1">
Load CB
</button>

<div>CB: {cb}</div>

<button onClick={()=>bank(ship,year,500)}
className="bg-green-600 text-white px-3 py-1">
Bank 500
</button>

<button onClick={()=>apply(ship,year,200)}
className="bg-purple-600 text-white px-3 py-1">
Apply 200
</button>

</div>
);
}
