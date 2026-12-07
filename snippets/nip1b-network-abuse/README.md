# Network abuse reports (draft NIP-1B, kind 31984)

When the gittr relay refuses an IP address, it also publishes a short signed note about that address so another operator can look it up. The note follows [draft NIP-1B](https://github.com/nostr-protocol/nips/pull/2548). Kind **`31984`**.

This is **not** the Pages mute list. Pages and the website hide **people** (Nostr pubkeys) with a kind `10000` mute list. This note is about **network addresses** that hit the relay.

The real address list is not in git. The relay keeps it in `$DATA_PATH/settings.json` on the server (`blocked_ips`). Examples below use documentation ranges only (`203.0.113.0/24`, `198.51.100.0/24`, `2001:db8::/32`).

## What gets published

The relay key signs one replaceable event per UTC day and per kind of problem. A password-guessing run and a named CVE on the same day are two events.

| Tag | Meaning |
| --- | --- |
| `d` | Stable id: first 12 hex characters of SHA-256 of `31984`, the label, and the UTC day, each on its own line |
| `s` | Address split so it can be searched by network. IPv4 `203.0.113.7` becomes `203.0.113.` and `7`. IPv6 keeps the first four groups, then the last four |
| `l` / `L` | What it looked like. Empty notes and ordinary text become active scanning, `T1595`. A reason of `CVE-…`, `GHSA-…`, `T1595.002`, or `crawl` is kept as that label |
| `count` | How many addresses are in this event |
| `observed` | That UTC day, from midnight to the next midnight |
| `expiration` | 90 days after the end of that day |

The event content is empty. It does not say the address was blocked. A sentence the operator typed is not copied in, because that sentence might name the server.

Removing the block publishes the same `d` again with only the `d` tag, which means “drop this one”.

## How to read them

On `wss://relay.gittr.space`, ask for kind `31984` from the relay’s own key. To see if anyone has reported the same /24, filter `#s` with the first value, for example `203.0.113.`.

Trust reports from relays you chose. Anyone can publish a kind `31984` about any address.

## How gittr acts on a report

The website’s crawler handling is mostly not an address list. One named crawler is slowed down. One network that pretended to be several famous crawlers while asking for secret files is denied in nginx, and that network is published here as a block (`rest` `*`) with the paths it tried. Famous crawler names are not copied into the report, because a reader might then block the real crawler. A `*` block is a signal. The relay does not refuse every address inside it.

The relay does not ban an address just because a report exists.

It refuses the address for a while only when the label is password-guessing, an exploit, a CVE, or a denial of service. A scan or a crawl is ignored. A whole network block and a Tor or VPN exit are ignored. A report this relay signed itself is enough. A report from someone else counts only if that person is on the server’s trust list, and two different trusted people name the same full address. The refusal ends when the report expires, and never lasts more than 7 days. Replacing the report with an empty one lifts it on the next check.

## Copy

`abuse-report.ts` builds the same tags the relay builds. You still sign and send the event yourself.

Synced from pyramid `abuse_report.go`.
