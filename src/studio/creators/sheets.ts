import { JWT } from "google-auth-library";
import { createHash } from "node:crypto";
import {
  appendRequests,
  buildRows,
  headers,
  tabs,
  type SheetIds,
} from "./rows";
import type { Application } from "./schema";

let client: JWT | undefined;
async function sheets(path: string, body?: unknown) {
  const id = process.env.CREATOR_SHEET_ID,
    email = process.env.CREATOR_GOOGLE_CLIENT_EMAIL,
    key = process.env.CREATOR_GOOGLE_PRIVATE_KEY;
  if (!id || !email || !key || !/^[-_a-zA-Z0-9]+$/.test(id))
    throw Error("Missing Sheets configuration");
  client ??= new JWT({
    email,
    key: key.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const { token } = await client.getAccessToken();
  if (!token) throw Error("Missing Google access token");
  const result = await fetch(
    "https://sheets.googleapis.com/v4/spreadsheets/" + id + path,
    {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!result.ok) throw Error("Sheets request failed");
  return result.json();
}

type SheetsRequest = typeof sheets;
type Sheet = { properties: { title: string; sheetId: number } };
export async function writeApplication(
  data: Application,
  id: string,
  request: SheetsRequest = sheets,
) {
  // Only read the column names and opaque IDs, never the private roster.
  const query = new URLSearchParams();
  for (const tab of tabs) query.append("ranges", tab + "!1:1");
  query.append("ranges", "Creators!A2:A");
  const [metadata, values] = await Promise.all([
    request("?fields=sheets(properties(sheetId,title))"),
    request("/values:batchGet?" + query),
  ]);
  const ids = {} as SheetIds;
  for (const [index, tab] of tabs.entries()) {
    const sheet = metadata.sheets.find(
      (s: Sheet) => s.properties.title === tab,
    );
    if (
      !Number.isInteger(sheet?.properties.sheetId) ||
      headers[tab].some(
        (column, i) => column !== values.valueRanges[index].values?.[0]?.[i],
      )
    )
      throw Error("Check the roster template");
    ids[tab] = sheet.properties.sheetId;
  }
  // A retry after a lost response can use the existing atomic commit.
  if (
    values.valueRanges[tabs.length].values?.some(
      ([value]: string[]) => value === id,
    )
  )
    return;
  const requests = appendRequests(buildRows(data, id, new Date()), ids);
  const saved = await request(":batchUpdate", { requests });
  if (saved.replies?.length !== tabs.length) throw Error("Unconfirmed save");
}

const pending = new Map<string, Promise<void>>();
export function saveApplication(data: Application) {
  // Include the random request ID and validated body so editing a failed request
  // cannot silently acknowledge a different set of details.
  const id = createHash("sha256")
    .update(JSON.stringify(data))
    .digest("hex")
    .slice(0, 32);
  let task = pending.get(id);
  if (!task) {
    task = writeApplication(data, id).finally(() => pending.delete(id));
    pending.set(id, task);
  }
  return task;
}
