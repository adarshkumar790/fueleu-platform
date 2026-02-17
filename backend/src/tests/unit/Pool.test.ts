import { CreatePool } from "../../core/application/pooling/CreatePool";

test("pool balances deficit",()=>{
  const result = CreatePool([
    {shipId:"A",cb:100},
    {shipId:"B",cb:-50}
  ]);
  expect(result.find(r=>r.shipId==="B")!.cb).toBe(0);
});
