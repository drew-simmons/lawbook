export function calcTtlAmt(cstmr: { lns: { prc: number; q: number }[]; dscPct: number }): number {
  const sbttl = cstmr.lns.reduce((acc, ln) => acc + ln.prc * ln.q, 0);
  const dsc = sbttl * (cstmr.dscPct / 100);
  return sbttl - dsc;
}
