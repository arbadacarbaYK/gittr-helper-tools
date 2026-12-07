# gittr helper tools & snippets

**Cookbook (Nostr Page):** [gittr-snips](https://3un05jr4dnwh6njreq6uhzgv67st83jxi5lnpsbf8y3dkdq1qkgittr-snips.pages.gittr.space/) — screenshots from gittr plus copy-paste snippets. Root [`index.html`](./index.html) is that page. After **Push Manifest** it is listed on [gittr.space/pages](https://gittr.space/pages) as **gittr-snips**. Browse the folders on [gittr](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr-helper-tools?branch=main).

**Docs hub:** [gittr-docu](https://3un05jr4dnwh6njreq6uhzgv67st83jxi5lnpsbf8y3dkdq1qkgittr-docu.pages.gittr.space/) — what you can do on gittr and the clickable platform map.

Production **code snippets** from [gittr.space](https://gittr.space) for developers and coding agents building Nostr-native Git clients. Copy a folder, read its README, adapt URLs and relay lists for your app. Source: [gittr on gittr.space](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?branch=main).

Clone and git: **`git.gittr.space`**. Nostr relay: **`relay.gittr.space`** (`wss://`). Pages blobs: [gittr-blossom](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr-blossom?branch=master) at **`blossom.gittr.space`**. SSH is laptop git to the bridge; **gittr-mcp uses HTTPS + nsec**. The bridge keeps a bare repo when `clone[]` includes `git.gittr.space` — gittr [SETUP_INSTRUCTIONS.md](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=docs/SETUP_INSTRUCTIONS.md&branch=main) / [gittr-git-bridge](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr-git-bridge?branch=main). Code-tab fetch map: [`snippets/file-fetching`](./snippets/file-fetching).

Do not commit secrets into examples; use placeholders in `.env.example`.

## What's in here

| Folder | What it does |
| --- | --- |
| [`snippets/file-fetching/`](./snippets/file-fetching) | Parse NIP-34 `clone` URLs — GRASP vs **self-hosted `/npub/`** (Freebox), EOSE-gated GRASP inference, **`htree://`** (Iris, not HTTPS git) |
| [`snippets/url-normalization/`](./snippets/url-normalization) | SSH / `git://` / `nostr://` → HTTPS (from `git-source-fetcher.ts`) |
| [`snippets/grasp-detection/`](./snippets/grasp-detection) | GRASP servers vs normal relays; Push `clone[]` uses `git.gittr.space` |
| [`snippets/grasp-list/`](./snippets/grasp-list) | NIP-34 kind `10317` GRASP preference lists (`g` tags) |
| [`snippets/clone-url-quality/`](./snippets/clone-url-quality) | Host-only / unusable clone detection + announce normalize |
| [`snippets/repair-host-only-clones/`](./snippets/repair-host-only-clones) | “Please republish” predicates (no push coupling) |
| [`snippets/repo-status/`](./snippets/repo-status) | Local → live_soon → live status helpers |
| [`snippets/filter-display-clone-urls/`](./snippets/filter-display-clone-urls) | Sidebar: hide extra GRASP mirrors when primary host present |
| [`snippets/filter-grasp-mirror-pollution/`](./snippets/filter-grasp-mirror-pollution) | Strip mirror `npub`/`hex` roots from file trees |
| [`snippets/nip46-remote-signer/`](./snippets/nip46-remote-signer) | NIP-46 pairing + **unified signer resolver** (browser; bridge does not do NIP-46) |
| [`snippets/nip47-nwc/`](./snippets/nip47-nwc) | NIP-47 **Nostr Wallet Connect** — `pay_invoice` / balance (browser; not NIP-46) |
| [`snippets/nip25-stars-nip51-following/`](./snippets/nip25-stars-nip51-following) | **Star** (NIP-25) + **Watch** (NIP-51 kind `10018`) |
| [`snippets/nip34-issue-bounties/`](./snippets/nip34-issue-bounties) | Bounties **offer / take** (kind `9806` + LNURL-withdraw) |
| [`snippets/nip5a-gittr-pages/`](./snippets/nip5a-gittr-pages) | **Make a Page** — NIP-5A named sites (`35128` + Pages Blossom) |
| [`snippets/nip1b-network-abuse/`](./snippets/nip1b-network-abuse) | **Relay IP block → draft NIP-1B** kind `31984` (not the Pages pubkey mute list) |
| [`snippets/nip82-software-announce/`](./snippets/nip82-software-announce) | **Announce app** — NIP-82 (`32267` / `30063` / `3063`) + optional public Blossom pin |
| [`snippets/markdown-media-handling/`](./snippets/markdown-media-handling) | Markdown images, embeds, relative links (`markdown-anchor.ts`) |
| [`snippets/nip-c0-code-snippets/`](./snippets/nip-c0-code-snippets) | NIP-C0 kind `1337` events + renderer |
| [`snippets/nip34-repository-events/`](./snippets/nip34-repository-events) | NIP-34 `30617` / `30618` — clone, **docs `link`**, **private `public-read`**, paywall tags |
| [`snippets/nip34-push-paywall/`](./snippets/nip34-push-paywall) | Optional `push_cost_sats` on `30617` (links + private documented in repository-events) |
| [`snippets/wot-trust-badges/`](./snippets/wot-trust-badges) | Viewer-relative Web of Trust badges |
| [`snippets/github-oauth-writeback/`](./snippets/github-oauth-writeback) | **Plan:** GH OAuth write-back for ToDo/Discussions (not a NIP; identity + forge bridge) |
| [`snippets/todos-discussions-kanban/`](./snippets/todos-discussions-kanban) | How gittr handles ToDo / Kanban / Discussions today + future NIP notes |

### Product features → snippet map

| Feature | Where |
| --- | --- |
| Watch a repo | [`nip25-stars-nip51-following`](./snippets/nip25-stars-nip51-following) (kind `10018`) |
| Offer / take bounty | [`nip34-issue-bounties`](./snippets/nip34-issue-bounties) |
| Make a Page | [`nip5a-gittr-pages`](./snippets/nip5a-gittr-pages) |
| Relay publishes a blocked address | [`nip1b-network-abuse`](./snippets/nip1b-network-abuse) (kind `31984`, draft) |
| Announce app (NIP-82 / Zapstore) | [`nip82-software-announce`](./snippets/nip82-software-announce) |
| Push: docs links + private repo | Same `30617` announce — [`nip34-repository-events`](./snippets/nip34-repository-events) (no extra snapshot) |
| Push: pay-to-push | [`nip34-push-paywall`](./snippets/nip34-push-paywall) |
| Pay invoice / NWC wallet | [`nip47-nwc`](./snippets/nip47-nwc) (NIP-47; separate from remote signer) |
| Pair remote signer (auth) | [`nip46-remote-signer`](./snippets/nip46-remote-signer) (NIP-46) |
| Web of Trust badges | [Leon Acosta](https://github.com/leonacostaok): [extension](https://github.com/nostr-wot/nostr-wot-extension) and [oracle](https://github.com/nostr-wot/nostr-wot-oracle). Snippet [`wot-trust-badges`](./snippets/wot-trust-badges) is labels only. gittr wiring: [`wot.ts`](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=ui/src/lib/nostr/wot.ts&branch=main), [`useWoTDistance.ts`](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=ui/src/lib/nostr/useWoTDistance.ts&branch=main), [`trust-badge.tsx`](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=ui/src/components/ui/trust-badge.tsx&branch=main), [`pages/api/wot/distance.ts`](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=ui/src/pages/api/wot/distance.ts&branch=main). Write-up: [WOT.md](https://github.com/arbadacarbaYK/gittr/blob/main/docs/WOT.md) |
| GitHub write-back (ToDo / Discussions) | [`github-oauth-writeback`](./snippets/github-oauth-writeback) (planned; OAuth bridge, not a kind) |
| ToDo / Kanban / Discussions (NIP prep) | [`todos-discussions-kanban`](./snippets/todos-discussions-kanban) |

## Getting started

1. Open the snippet folder you need; read its README.
2. Copy the `.ts` / `.tsx` files into your project (MIT, keep attribution).
3. Snippets are self-contained: no `@/` imports. Stub private-key storage yourself where noted.
4. For full file-fetch / bridge behaviour see gittr [FILE_FETCHING_INSIGHTS.md](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=docs/FILE_FETCHING_INSIGHTS.md&branch=main).

## More on gittr

- [Nostr schemata (NIPs / kinds)](https://gittr.space/npub1zafcms4xya5ap9zr7xxr0jlrtrattwlesytn2s42030lzu0dwlzqpd26k5/schemata?file=README.md) · [NIP-34](https://gittr.space/npub1zafcms4xya5ap9zr7xxr0jlrtrattwlesytn2s42030lzu0dwlzqpd26k5/schemata?file=README.md&path=nips%2Fnip-34)
- [NIPS_AND_EVENT_KINDS.md](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=docs/NIPS_AND_EVENT_KINDS.md&branch=main)
- [WOT.md](https://github.com/arbadacarbaYK/gittr/blob/main/docs/WOT.md) — gittr's badges. Hop distance is [Leon Acosta](https://github.com/leonacostaok)’s [extension](https://github.com/nostr-wot/nostr-wot-extension) and [oracle](https://github.com/nostr-wot/nostr-wot-oracle)
- [NIP46_REMOTE_SIGNER_INTEGRATION.md](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=docs/NIP46_REMOTE_SIGNER_INTEGRATION.md&branch=main)
- [NWC_IMPLEMENTATION_NOTES.md](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr?file=ui/NWC_IMPLEMENTATION_NOTES.md&branch=main)
- [gittr-git-bridge docs](https://gittr.space/npub1n2ph08n4pqz4d3jk6n2p35p2f4ldhc5g5tu7dhftfpueajf4rpxqfjhzmc/gittr-git-bridge?branch=main)

## License

MIT © [gittr.space](https://gittr.space). Keep this attribution when you copy snippets.
