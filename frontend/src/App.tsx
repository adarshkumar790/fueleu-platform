import { useState } from "react";
import { Tabs } from "./adapters/ui/components/Tabs";

import Routes from "./adapters/ui/pages/RoutesPage";
import Compare from "./adapters/ui/pages/ComparePage";
import Banking from "./adapters/ui/pages/BankingPage";
import Pooling from "./adapters/ui/pages/PoolingPage";

export default function App(){
const [tab,setTab]=useState("routes");

return(
<div className="p-6 space-y-4">

<Tabs tab={tab} set={setTab}/>

{tab==="routes"&&<Routes/>}
{tab==="compare"&&<Compare/>}
{tab==="banking"&&<Banking/>}
{tab==="pooling"&&<Pooling/>}

</div>
);
}
