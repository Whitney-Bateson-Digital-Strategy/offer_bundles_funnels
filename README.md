# WBDS bundle site

One Astro site for every WBDS bundle, live at bundle.whitneybateson.com.

## The pages

| Address | What it's for | When it's on |
| --- | --- | --- |
| `/contributor/` | Contributors review the details and submit a resource | Always |
| `/` | Public sign-up page | `pagesLive.signup` |
| `/thank-you/` | Where Kit sends people after they sign up | `pagesLive.thankYou` |
| `/gifts/` | Claim page with every link and coupon code | `pagesLive.gifts` |

A page that's off sends visitors to `/contributor/`.

## Where things live

- `src/bundles/2027-grow-your-email-list/`: everything specific to this bundle
  - `settings.ts`: dates, prices, form links, sponsor spots, which pages are on
  - `contributor-copy.ts`: the words on the contributor page
  - `gifts.ts`: accepted gifts, used by the sign-up and claim pages
  - `images/`: the bundle logo (replace the file, keep its name)
  - `art/`: the flower and petal artwork
- `src/bundles/current.ts`: the one line that says which bundle is showing
- `src/components/`: page sections, shared by every bundle
- `src/styles/global.css`: Whitney's colors, fonts and buttons

## Common changes

- **Sponsors sold out:** set `sponsor.open` to `false`.
- **Reminder list:** the "Remind me" box sends names to the Kit form in `forms.remind`. For a new bundle, make a new form in Kit and put its address there. If it's empty, the box is hidden. The success message is `remindDone` in the copy file.
- **Contributor headshots:** the row at the top shows every photo in `src/assets/faces/`. To remove someone, delete their photo.
- **Deadline:** the contributor page closes itself at `submissionsClose`. If you extend it, change `deadline` and `deadlineShort` too. Add `?preview=closed` to the address to see the closed version.
- **Next bundle:** copy the 2027 folder, rename it, update it, then change the line in `current.ts`. Tag the last version of the old bundle in GitHub first.

## Run it

    npm install
    npm run dev      # http://localhost:4321/contributor/
    npm run build

## Going live

1. Create the `bundle` subdomain in SiteGround and turn on SSL.
2. Create an FTP account for that subdomain, set up like the `offers` one.
3. Add `FTP_HOST`, `FTP_USER`, `FTP_PASS` and `FTP_PORT` as secrets in this repo.
4. Push to `main`. GitHub builds and uploads the site. The upload path is `/public_html/`.
5. Redirect `whitneybateson.com/bundle-contributor/` to `https://bundle.whitneybateson.com/contributor/` with a temporary (302) redirect.

**Make the repo private before real links or coupon codes go into `gifts.ts`.** The history keeps them even if you delete them later.
