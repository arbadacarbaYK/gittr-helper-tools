/**
 * Network abuse reports (draft NIP-1B, kind 31984).
 *
 * Same grouping the gittr relay uses when an operator blocks an address:
 * one addressable event per UTC day and label. The event lists who showed
 * up. It does not say they were blocked, and it does not copy free-text notes.
 *
 * Spec: https://github.com/nostr-protocol/nips/pull/2548
 * Relay: pyramid abuse_report.go
 *
 * MIT — keep this attribution when copying into your project.
 */

export const KIND_NETWORK_ABUSE_REPORT = 31984;

const CVE = /^CVE-\d{4}-\d{4,}$/;
const GHSA = /^GHSA-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const ATTACK = /^T\d{4}(\.\d{3})?$/;
const NINETY_DAYS = 90 * 24 * 60 * 60;

export type AbuseSource = {
  ip: string;
  /** Operator note. Only CVE, GHSA, ATT&CK ids, and "crawl" are published. */
  reason?: string;
  /** Unix seconds when the address was first kept. */
  at: number;
};

export type AbuseTag = string[];

export type AbuseDraft = {
  d: string;
  tags: AbuseTag[];
  empty: boolean;
};

/** IPv4 keeps the /24. IPv6 keeps the /64. Mapped IPv4 is reported as IPv4. */
export function splitAbuseSource(raw: string): { block: string; rest: string } | null {
  const text = raw.trim();
  const v4 = text.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const parts = v4.slice(1).map((n) => Number(n));
    if (parts.some((n) => n > 255)) return null;
    return { block: `${parts[0]}.${parts[1]}.${parts[2]}.`, rest: String(parts[3]) };
  }
  const mapped = text.match(/^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i);
  if (mapped) return splitAbuseSource(mapped[1]);
  if (!text.includes(":")) return null;
  const halves = text.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  if (halves.length === 1 && head.length !== 8) return null;
  const missing = 8 - head.length - tail.length;
  if (missing < 0) return null;
  const groups = [...head, ...Array(missing).fill("0"), ...tail];
  if (groups.length !== 8) return null;
  const norm = groups.map((g) => {
    if (!/^[0-9a-fA-F]{1,4}$/.test(g)) return null;
    return String(parseInt(g, 16));
  });
  if (norm.some((g) => g == null)) return null;
  const hex = norm.map((g) => Number(g).toString(16));
  return { block: `${hex.slice(0, 4).join(":")}:`, rest: hex.slice(4).join(":") };
}

export function classifyAbuseReason(reason: string | undefined): {
  key: string;
  labels: [string, string][];
} {
  const r = (reason ?? "").trim();
  const upper = r.toUpperCase();
  if (CVE.test(upper)) {
    return { key: upper, labels: [[upper, "cve"], ["T1190", "org.mitre.attack"]] };
  }
  if (GHSA.test(upper)) {
    return { key: upper, labels: [[upper, "ghsa"], ["T1190", "org.mitre.attack"]] };
  }
  if (ATTACK.test(upper)) {
    const labels: [string, string][] = [[upper, "org.mitre.attack"]];
    const dot = upper.indexOf(".");
    if (dot > 0) labels.push([upper.slice(0, dot), "org.mitre.attack"]);
    return { key: upper, labels };
  }
  if (r.toLowerCase() === "crawl") {
    return { key: "crawl", labels: [["crawl", "nip-1b"]] };
  }
  return { key: "T1595", labels: [["T1595", "org.mitre.attack"]] };
}

/** First 12 hex chars of sha256("31984\\n" + key + "\\n" + YYYY-MM-DD). */
export function abuseReportD(
  groupKey: string,
  day: string,
  sha256hex: (text: string) => string,
): string {
  return sha256hex(`31984\n${groupKey}\n${day}`).slice(0, 12);
}

function utcDay(unix: number): string {
  return new Date(unix * 1000).toISOString().slice(0, 10);
}

function dayStart(unix: number): number {
  const d = new Date(unix * 1000);
  return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 1000);
}

/**
 * Build the unsigned tag sets. Pass sha256hex from your platform
 * (WebCrypto or node:crypto). previousIds that no longer match a group
 * become an empty event (only the d tag) so readers drop them.
 */
export function buildAbuseReports(
  sources: AbuseSource[],
  previousIds: string[],
  sha256hex: (text: string) => string,
): { drafts: AbuseDraft[]; nextIds: string[] } {
  type Group = {
    key: string;
    day: string;
    labels: [string, string][];
    ips: string[];
    first: number;
    last: number;
  };
  const order: string[] = [];
  const groups = new Map<string, Group>();
  for (const src of sources) {
    if (!splitAbuseSource(src.ip) || !(src.at > 0)) continue;
    const { key, labels } = classifyAbuseReason(src.reason);
    const day = utcDay(src.at);
    const id = `${key}\n${day}`;
    let g = groups.get(id);
    if (!g) {
      g = { key, day, labels, ips: [], first: src.at, last: src.at };
      groups.set(id, g);
      order.push(id);
    }
    if (!g.ips.includes(src.ip)) g.ips.push(src.ip);
    if (src.at < g.first) g.first = src.at;
    if (src.at > g.last) g.last = src.at;
  }

  const drafts: AbuseDraft[] = [];
  const seen = new Set<string>();
  const nextIds: string[] = [];
  for (const id of order) {
    const g = groups.get(id)!;
    g.ips.sort();
    const d = abuseReportD(g.key, g.day, sha256hex);
    seen.add(d);
    nextIds.push(d);
    const tags: AbuseTag[] = [["d", d]];
    for (const ip of g.ips) {
      const split = splitAbuseSource(ip)!;
      tags.push(["s", split.block, split.rest]);
    }
    const namespaces: string[] = [];
    for (const [value, ns] of g.labels) {
      tags.push(["l", value, ns]);
      if (!namespaces.includes(ns)) namespaces.push(ns);
    }
    for (const ns of namespaces) tags.push(["L", ns]);
    tags.push(["count", String(g.ips.length)]);
    const first = dayStart(g.first);
    const last = dayStart(g.last) + 24 * 60 * 60;
    tags.push(["observed", String(first), String(last)]);
    tags.push(["expiration", String(last + NINETY_DAYS)]);
    drafts.push({ d, tags, empty: false });
  }
  for (const prev of previousIds) {
    if (!prev || seen.has(prev)) continue;
    seen.add(prev);
    drafts.push({ d: prev, tags: [["d", prev]], empty: true });
  }
  nextIds.sort();
  return { drafts, nextIds };
}
