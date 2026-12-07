# HeySalad × Makerversity Le Creuset giveaway

Partner pack for Makerversity: a short brief, the prize list, a suggested newsletter blurb, and ready-to-use images.

HeySalad is based at Makerversity, Somerset House, London. We would like to collaborate on this giveaway by featuring it in the Makerversity newsletter, to help grow HeySalad's social presence and sign-ups and downloads for Sally, HeySalad's AI assistant.

## What HeySalad is

HeySalad is a food and lifestyle membership that brings together planned rewards, dining experiences, and everyday help from Sally.

Sally is HeySalad's AI assistant. On iPhone and in Chrome, Sally helps with meal inspiration and turning recipes into shopping lists. An app download and a HeySalad membership are separate today — people can get Sally now.

- Website: [heysalad.ai](https://heysalad.ai/)
- Sally for iPhone (App Store): [apps.apple.com/gb/app/sally-by-heysalad/id6758121321](https://apps.apple.com/gb/app/sally-by-heysalad/id6758121321)
- Sally for Chrome (Chrome Web Store): [chromewebstore.google.com/detail/sally-by-heysalad®/bocfhkkokpfjcgchdkenflanjbkmdika](https://chromewebstore.google.com/detail/sally-by-heysalad%C2%AE/bocfhkkokpfjcgchdkenflanjbkmdika)

## The giveaway

A free prize draw of HeySalad-owned Le Creuset pieces, all in Cerise unless noted. Weekly Thursday draws run on **19 November, 26 November, 3 December and 10 December 2026**. The grand prize — a Le Creuset Cerise cast iron 2-piece set (22cm round casserole and 25cm round grill) — is drawn on **Thursday 17 December 2026**.

Free to enter. UK, 18+. One entry per person. No purchase necessary. Not affiliated with or endorsed by Le Creuset. Full terms: [GIVEAWAY T&Cs URL].

## Prize list

All items below are in Cerise unless noted.

- 1 × Le Creuset cast iron 2-piece set (22cm round casserole + 25cm round grill) — grand prize
- 8 × tea mugs (290 ml)
- 2 × berry casseroles (400 ml)
- 1 × set of 2 espresso cups and saucers
- 1 × salt mill and 1 × pepper mill
- 1 × set of 2 silicone handle grips
- 1 × silicone heart trivet
- 2 × egg cups

### Suggested weekly draws

| Draw | Date | Prize |
| --- | --- | --- |
| Week 1 | Thu 19 Nov 2026 | Cerise 400 ml berry casserole |
| Week 2 | Thu 26 Nov 2026 | 2 Cerise tea mugs (290 ml) |
| Week 3 | Thu 3 Dec 2026 | Silicone handle grips + heart trivet |
| Week 4 | Thu 10 Dec 2026 | Cerise espresso cup and saucer set |
| Grand prize | Thu 17 Dec 2026 | Cerise cast iron 2-piece set |

Items not assigned to a Thursday (remaining tea mugs and berry casserole, the salt and pepper mills, and the egg cups) are held in reserve for extra draws or runner-up gifts.

## How to enter

1. Follow HeySalad on social media (Instagram is the main account for this campaign).
2. Sign up or download Sally, HeySalad's free AI assistant, from the App Store or the Chrome Web Store.

### Verified links

- Instagram: [@heysalad.app](https://www.instagram.com/heysalad.app/)
- TikTok: [@heysalad.ai](https://www.tiktok.com/@heysalad.ai)
- X: [@heysaladApp](https://x.com/heysaladApp)
- LinkedIn: [linkedin.com/company/heysalad](https://www.linkedin.com/company/heysalad/)
- Website: [heysalad.ai](https://heysalad.ai/)
- Sally for iPhone: [App Store](https://apps.apple.com/gb/app/sally-by-heysalad/id6758121321)
- Sally for Chrome: [Chrome Web Store](https://chromewebstore.google.com/detail/sally-by-heysalad%C2%AE/bocfhkkokpfjcgchdkenflanjbkmdika)

The giveaway page is <https://heysalad-ai.github.io/heysalad-makerversity-giveaway/>. It is published by the GitHub Actions workflow [Deploy static content to Pages](.github/workflows/pages.yml). An admin still needs to turn Pages on for this repo: Settings → Pages → Build and deployment → Source: GitHub Actions, then re-run that workflow. The A6 venue card still shows a placeholder QR graphic — the print PDF was not regenerated. When the card is reprinted, point that QR code at the URL above.

## Member discount codes

The giveaway page reads [`codes.json`](codes.json) at the repo root. It is a JSON object with a `codes` array. While that array is empty, the page shows “Member discount codes coming soon”.

```json
{
  "codes": []
}
```

To publish a code Peter has issued, add an object to `codes` and push to `main`. The page updates on the next GitHub Pages deploy. Do not invent a code, and do not put a placeholder in this file — an object with a `code` is shown on the public page.

```json
{
  "codes": [
    {
      "label": "Makerversity members",
      "code": "paste the issued code",
      "detail": "Optional one-line note, such as what the code is for"
    }
  ]
}
```

- `label` — short name shown above the code. If you leave it out, the page uses “Discount”.
- `code` — the code people should use. Required. Entries with a blank `code` are skipped.
- `detail` — optional second line.

Add one object per code. Codes are public as soon as they are on the page.

## Suggested newsletter blurb

HeySalad, based here at Makerversity, is running a free Le Creuset giveaway in Cerise this winter. Every Thursday from 19 November to 10 December we'll draw a kitchen prize, and on Thursday 17 December one winner will take home a Le Creuset cast iron 2-piece set.

To enter, follow HeySalad on Instagram at [@heysalad.app](https://www.instagram.com/heysalad.app/) and download Sally, HeySalad's free AI assistant, from the [App Store](https://apps.apple.com/gb/app/sally-by-heysalad/id6758121321) or the [Chrome Web Store](https://chromewebstore.google.com/detail/sally-by-heysalad%C2%AE/bocfhkkokpfjcgchdkenflanjbkmdika).

**Follow @heysalad.app and get Sally at [heysalad.ai](https://heysalad.ai/).**

A 600px-wide banner for the newsletter header is in [`assets/06-newsletter-banner-600x220.png`](assets/06-newsletter-banner-600x220.png).

## Asset index

Raw image links can be dropped straight into an email or CMS. Open any file on GitHub and use "Download", or the raw URLs below.

Base: `https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/`

| File | Size / use | Raw link |
| --- | --- | --- |
| [01-launch-post-1080x1350.png](assets/01-launch-post-1080x1350.png) | 1080×1350, Instagram / feed launch post | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/01-launch-post-1080x1350.png) |
| [02-prize-calendar-1080x1350.png](assets/02-prize-calendar-1080x1350.png) | 1080×1350, prize calendar | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/02-prize-calendar-1080x1350.png) |
| [03-weekly-story-week01-1080x1920.png](assets/03-weekly-story-week01-1080x1920.png) | 1080×1920, story — week 1, 19 Nov, berry casserole | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/03-weekly-story-week01-1080x1920.png) |
| [03-weekly-story-week02-1080x1920.png](assets/03-weekly-story-week02-1080x1920.png) | 1080×1920, story — week 2, 26 Nov, two tea mugs | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/03-weekly-story-week02-1080x1920.png) |
| [03-weekly-story-week03-1080x1920.png](assets/03-weekly-story-week03-1080x1920.png) | 1080×1920, story — week 3, 3 Dec, handle grips + trivet | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/03-weekly-story-week03-1080x1920.png) |
| [03-weekly-story-week04-1080x1920.png](assets/03-weekly-story-week04-1080x1920.png) | 1080×1920, story — week 4, 10 Dec, espresso set | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/03-weekly-story-week04-1080x1920.png) |
| [04-grand-prize-teaser-1080x1350.png](assets/04-grand-prize-teaser-1080x1350.png) | 1080×1350, grand prize teaser, 17 Dec | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/04-grand-prize-teaser-1080x1350.png) |
| [05-venue-card-a6-300dpi.png](assets/05-venue-card-a6-300dpi.png) | A6 at 300 dpi (1240×1748), print proof | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/05-venue-card-a6-300dpi.png) |
| [05-venue-card-a6.pdf](assets/05-venue-card-a6.pdf) | A6 print PDF (105×148 mm, no bleed). The QR graphic is still a placeholder. Its destination is <https://heysalad-ai.github.io/heysalad-makerversity-giveaway/>. | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/05-venue-card-a6.pdf) |
| [06-newsletter-banner-600x220.png](assets/06-newsletter-banner-600x220.png) | 600×220, newsletter header / banner | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/06-newsletter-banner-600x220.png) |
| [HeySalad-Logo-Black.svg](assets/HeySalad-Logo-Black.svg) | Official wordmark, black on transparent | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/HeySalad-Logo-Black.svg) |
| [cerise-2pc-grill-set-crop.jpg](assets/cerise-2pc-grill-set-crop.jpg) | Product photo, Cerise cast iron 2-piece set | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/cerise-2pc-grill-set-crop.jpg) |
| [08-stoneware-mug-cerise-crop.png](assets/08-stoneware-mug-cerise-crop.png) | Product photo, Cerise tea mug | [raw](https://raw.githubusercontent.com/heysalad-ai/heysalad-makerversity-giveaway/main/assets/08-stoneware-mug-cerise-crop.png) |

## Notes for partners

- Please always refer to the assistant as **Sally**.
- Brand colours in these assets are cream, ink and cherry red. Please do not recolour them blue, green or purple.
- Graphics use Grandstander for headlines and Figtree for body text.
- Please keep the “Not affiliated with or endorsed by Le Creuset” line whenever the brand or products are shown.
