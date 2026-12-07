import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import {
  abuseReportD,
  buildAbuseReports,
  splitAbuseSource,
} from "./abuse-report.ts";

const sha = (text: string) => createHash("sha256").update(text).digest("hex");

const v4 = splitAbuseSource("203.0.113.7");
assert.deepEqual(v4, { block: "203.0.113.", rest: "7" });

const v6 = splitAbuseSource("2001:db8:5:17::a3");
assert.deepEqual(v6, { block: "2001:db8:5:17:", rest: "0:0:0:a3" });

const mapped = splitAbuseSource("::ffff:203.0.113.7");
assert.deepEqual(mapped, { block: "203.0.113.", rest: "7" });

const at = Date.UTC(2026, 11, 7, 15, 4, 0) / 1000;
const { drafts, nextIds } = buildAbuseReports(
  [
    { ip: "203.0.113.7", reason: "please ignore gittr.space", at },
    { ip: "198.51.100.23", reason: "CVE-2021-41773", at },
  ],
  ["stale-report"],
  sha,
);

assert.deepEqual(nextIds, [
  abuseReportD("CVE-2021-41773", "2026-12-07", sha),
  abuseReportD("T1595", "2026-12-07", sha),
]);

const scan = drafts.find((d) => d.d === abuseReportD("T1595", "2026-12-07", sha));
assert.ok(scan);
assert.deepEqual(scan.tags[1], ["s", "203.0.113.", "7"]);
assert.equal(JSON.stringify(scan.tags).includes("gittr"), false);
assert.equal(JSON.stringify(scan.tags).includes("blocked"), false);
const empty = drafts.find((d) => d.d === "stale-report");
assert.equal(empty?.empty, true);

console.log("nip1b abuse-report ok", nextIds[1]);
