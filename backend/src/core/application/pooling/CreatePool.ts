import { PoolMember } from "../../domain/Pool";

export function CreatePool(members: PoolMember[]) {
  const sum = members.reduce((s, m) => s + m.cb, 0);
  if (sum < 0) throw Error("Pool invalid");

  const sorted = [...members].sort((a, b) => b.cb - a.cb);
  const deficits = sorted.filter(m => m.cb < 0);
  const surplus = sorted.filter(m => m.cb > 0);

  for (const d of deficits) {
    let need = -d.cb;
    for (const s of surplus) {
      if (s.cb <= 0) continue;
      const t = Math.min(s.cb, need);
      s.cb -= t;
      d.cb += t;
      need -= t;
      if (need <= 0) break;
    }
  }
  return sorted;
}
