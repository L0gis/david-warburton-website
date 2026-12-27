# Content to confirm before launch

Business facts, project stories and photos come from David's current website, dwpolishers.co.uk. Lewis said on 27 December 2026 that its information is accurate. The points below are either in conflict there, or were chosen while building this version.

## Facts to settle

| Point | What the new site says | Why it needs checking |
| --- | --- | --- |
| Years of experience | Over 30 years | The current home page says over 30; its town pages say 27 |
| Landline | 01625 462236, from Yell, chosen by Lewis | David's current site shows 01625 263060. Yell sometimes gives listings a call-forwarding number, so ring it once before launch |
| Insurance | Public liability up to £1,000,000 | The current site gives the number with no £ sign |
| Bowdon | Spelled "Bowdon" | The current site says "Bowden" |
| Maintenance visits | Premium is "a visit every two months" | The current site says "bi-monthly", which can also mean twice a month |
| Postal address | The workshop at Church Farm, Marton | The current privacy page gives a different address, Unit 2, The Green, Macclesfield |
| Project years | "Completed around" the year the project was posted | The current site gives posting dates, not completion dates |

## Wording written for this version

- The answer to "What is French polishing?" is general trade knowledge, not David's words.
- "Yes, in most cases" for removing water marks, heat marks and scratches.
- The answer on cost says David talks a job through before giving a price. No prices are shown.
- "Calling is quickest" on the contact page, and asking people to email photos.
- The mobile is the main number, and the landline is labelled "Workshop phone".
- "If the finish is tired but sound, a clean and revive may be enough" on the staircase page.
- The business is shown as "David Warburton French Polishing". The registered name, David Warburton Limited, is in the footer.

## Choices to check

- The site leads with homeowners and furniture, with one page for commercial work.
- Lewis makes the updates, so there is no editing screen.
- The church doors lead the home page. The "after" photo was straightened to line up with the "before" photo; its colours were not changed.
- 16 of the 33 projects on the current site are included. The others had weaker or no before-and-after pairs, or were items for sale.
- The five reviews are from David's Yell page, dated May to November 2026. Three are shortened by leaving out whole sentences. The short "about" line under each is ours.
- Left out: items for sale with 2015 prices, separate pages for each town, the "factor of 12" sun protection claim, useful links, and the old logo.
- The enquiry form opens a ready-written email in the visitor's own email app. Once a host or form service is chosen, setting `formEndpoint` in `src/data/site.ts` makes it send directly and adds photo upload.

## Needed before launch

- David's yes to using the photos and customer reviews.
- David's check of the privacy page, which is new wording and not legal advice. He should add how long he keeps enquiries. If the site's host logs visitors' addresses, the page should say so.
- The old terms page was not carried over. Decide whether David wants one.
- Recent photos from David. The newest project here is from 2017.
- Set `live: true` in `src/data/site.ts`. Until then each page shows a draft notice and asks search engines not to list it.
