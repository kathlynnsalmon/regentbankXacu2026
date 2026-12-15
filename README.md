# Regent Bank · Campus Portfolio Hub

Everything the ACU Accelerator built for Regent Bank in Fall 2026, in one link: the ORU launch plan, the creative, the Regent Watch redesign, the Journey, and each team member's page.

**Live site:** https://kathlynnsalmon.github.io/regentbankXacu2026/

Every page has its own link, so you can send someone straight to one part:

| Page | Link ending |
|---|---|
| Home | `#home` |
| Market (Maebry and Asher) | `#market`, `#market/plan`, `#market/atm`, `#market/money`, `#market/ambassadors`, `#market/partners`, `#market/numbers` |
| Brand and Creative (Lillia) | `#brand`, `#brand/creators`, `#brand/campus`, `#brand/partners`, `#brand/designs` |
| Regent Watch (Austin-David) | `#regent-watch`, `#regent-watch/tour`, `#regent-watch/before-after`, `#regent-watch/phone`, `#regent-watch/details` |
| The Journey | `#journey` |
| Team | `#team`, `#team/katie`, `#team/maebry`, `#team/asher`, `#team/lillia`, `#team/austin-david` |

---

## How to make a change (no installs needed)

1. Open the file you want in the `src` folder (the table below shows which file holds what).
2. Click the pencil icon, make your edit, then click **Commit changes**.
3. Wait about a minute. GitHub rebuilds the site and the live link updates on its own. You can watch the progress under the **Actions** tab. A green check means it's live.

If the check turns red, open it to see why. The most common reason is an em dash or en dash; the message shows the exact line to fix.

### Where everything lives

| To change... | Edit this file |
|---|---|
| Home page text, the phone story, the hero | `src/pages/home.html` |
| Market pages | `src/pages/market.html` |
| Brand and Creative pages | `src/pages/brand.html` |
| Money in 60 Seconds episodes, the ORU feed, story frames | `src/js/brand.js` |
| Regent Watch page | `src/pages/regent-watch.html` |
| Regent Watch captions (tour, before and after, details) | `src/js/rw.js` |
| The Journey and Team pages | `src/pages/journey-team.html` |
| Bios, "How they built it," timelines, links on each profile | `src/js/router.js` (the `PEOPLE` list at the top) |
| Colors, spacing, fonts | `src/css/site.css` |
| Headshots | `src/images/photos/` (`name.jpg` is the large photo, `name-circle.jpg` is the round one) |
| Site screenshots | `src/images/screens/today/` (the current site), `concept/` (the redesign), `tour/` (the concept tour) |

**Swapping a photo or screenshot:** upload a new image with the exact same file name into the same folder (**Add file → Upload files**). It replaces the old one, with no code changes.

---

## House rules

These apply to every edit:

- **No em dashes or en dashes.** Use a comma, a period, or the word "to." The build stops if it finds one.
- **Never invent rates, APYs, dollar amounts, or bank data.** Use a visible placeholder like `[X.XX% APY]` or `[CONFIRM WITH REGENT]` until Regent confirms the number.
- **Keep the compliance marks:** #ad on creator content, Member FDIC on customer-facing mocks, official rules notes on giveaways. Sample stories stay labeled as illustrative.
- **No AI-generated faces.** Use real photos with permission, or keep the photo slot.
- **Bios are in third person** ("Lillia leads...", not "I lead...").
- **The test before anything ships:** would Alec forward this to Sean Kouplen without adding a caveat?
- ACU appears in the footer only. The Regent wordmark is set in type until official logo files arrive.

The open items for the team and for Regent are in [`docs/Regent Bank Hub Confirm List.pdf`](docs/).

---

## Moving it to its own domain

1. Buy or choose the domain (for example `campus.regent.bank`, which Regent would set up).
2. In this repo, go to **Settings → Pages → Custom domain**, type the domain, and save. GitHub adds a `CNAME` file.
3. At the domain provider, add a **CNAME** record that points the domain to `kathlynnsalmon.github.io`.
4. Back in **Settings → Pages**, check **Enforce HTTPS** once it becomes available (usually within an hour).
5. Change the address in `site.txt` to the new domain so link previews show the share card.

## Handing the repo to someone else

**Settings → General → Danger Zone → Transfer ownership**, then type the new owner's GitHub username or organization. To keep ownership and just let teammates edit, use **Settings → Collaborators → Add people** instead.

## Previewing on your own computer (optional)

```
python3 build.py
```

Then open `dist/index.html` in any browser. You only need Python 3; nothing to install.

---

Prepared by the ACU Accelerator · Austin Christian University
