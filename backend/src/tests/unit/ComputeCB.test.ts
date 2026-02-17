import { computeCB } from "../../core/domain/Compliance";

test("CB positive when intensity below target",()=>{
  expect(computeCB(80,1000)).toBeGreaterThan(0);
});
