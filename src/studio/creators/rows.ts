import { platformName, type Application } from "./schema";
import headers from "./headers.json";
export { headers };
export type Tab = keyof typeof headers;
export type Cell = string | number | boolean;
export type Rows = Record<Tab, Cell[][]>;
function selected(values: string[], other: string) {
  return values.map((v) => (v === "Other" ? other : v)).join(", ");
}
export function buildRows(data: Application, id: string, now: Date): Rows {
  const { profile: p, social: s } = data;
  const niches = selected(p.niches, p.nicheOther),
    countries = selected(p.countries, p.countryOther);
  const main = s.accounts[s.primary];
  const rows: Rows = {
    Creators: [
      [
        id,
        p.name,
        now.toISOString(),
        p.telegram,
        p.email,
        niches,
        selected(p.languages, p.languageOther),
        countries,
        platformName(main),
        main.handle,
        s.example,
        s.second,
        s.campaigns,
        data.kit,
        data.turnaround,
        data.packages,
        data.consent,
      ],
    ],
    Accounts: [],
    Rates: [],
  };
  s.accounts.forEach((a, i) => {
    const platform = platformName(a);
    rows.Accounts.push([
      id,
      p.name,
      platform,
      a.handle,
      a.url,
      s.primary === i,
      a.followers,
      a.low,
      a.high,
    ]);
    const base = [id, p.name, niches, countries, platform, a.handle];
    const o = data.offers[i];
    if (o.quote)
      rows.Rates.push([...base, "To be agreed", "", "Quote after brief"]);
    else
      for (const [format, amount] of Object.entries(o.prices)) {
        rows.Rates.push([
          ...base,
          a.platform === "Other" ? o.custom : format,
          amount,
          "Fixed rate",
        ]);
      }
  });
  return rows;
}
export type SheetIds = Record<Tab, number>;
export const tabs = Object.keys(headers) as Tab[];
export function appendRequests(rows: Rows, ids: SheetIds) {
  return tabs.map((tab) => ({
    appendCells: {
      sheetId: ids[tab],
      fields: "userEnteredValue",
      rows: rows[tab].map((row) => ({
        values: row.map((value) => ({
          userEnteredValue:
            typeof value === "number"
              ? { numberValue: value }
              : typeof value === "boolean"
                ? { boolValue: value }
                : { stringValue: value },
        })),
      })),
    },
  }));
}
