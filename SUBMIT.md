# Submitting Swamp Hop to Ape Church

## Before you open the PR (required)

Edit **both** of these files with your real info:

1. `metadata.json` (template repo root)
2. `submission-pack/submissions/swamp-hop/swamp-hop/metadata.json`

Update:

- `authors[].telegram` — your Telegram username
- `revenueShare[].name` — your name
- `revenueShare[].telegram` — your Telegram username
- `revenueShare[].address` — **valid APE payout wallet** (not `0x0000…`)

Payments are sent to the revenue share address automatically after approval.

## Regenerate the submission pack

After any code or asset changes:

```bash
./scripts/prepare-submission.sh
```

This creates `submission-pack/` with:

- `components/games/swamp-hop/` — game code (asset paths use `/submissions/swamp-hop/`)
- `public/submissions/swamp-hop/` — all game assets
- `submissions/swamp-hop/swamp-hop/metadata.json`

## Open the PR

1. Fork [ape-church-game-submissions](https://github.com/ape-church/ape-church-game-submissions)
2. Clone your fork locally
3. Copy the contents of `submission-pack/` into your fork (merge folders)
4. Commit and push
5. Open a PR titled: **`[Swamp Hop] Swamp Hop`**

PR checklist:

- [ ] Real Telegram + payout wallet in metadata
- [ ] `card.png` (1:1) and `banner.png` (2:1) look correct
- [ ] Game plays: bet → hop → cash out / croc / finish
- [ ] Rewatch works after a completed game
- [ ] No `.wav` files included

## Mock wallet note

On-chain betting is mocked for this submission (`console.log` in `playGame()`). Ape Church reviewers can still test the full game loop locally. Live wallet integration will be wired when the game contract is deployed.

## Support

- Email: ministry@ape.church
- Telegram: https://t.me/+wgoE4TSxxcM5Njdh
- Discord: https://discord.gg/3Jxeeqt59W
