import { ApplyBanked } from "../../core/application/banking/ApplyBanked";

test("reject overdraw", async ()=>{
  const repo:any={
    getTotal:async()=>10,
    add:async()=>{}
  };
  await expect(
    ApplyBanked(repo)("S1",2024,50)
  ).rejects.toThrow();
});
