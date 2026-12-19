# Update the GA5 website

The live site is [https://www.ga5tireandbattery.com](https://www.ga5tireandbattery.com).

Vercel is already connected to this GitHub repository. After a change is saved on the `main` branch, Vercel builds the site in the `web` folder and publishes it. If a build fails, the last successful version stays live.

## One-time access

The GitHub repository is private. Today only the current owner can push. To let GA5, or anyone GA5 chooses, change the site on their own:

1. Open the repository on GitHub: `coleywithdapoley/GA5-Tire-and-Battery-Inc`.
2. Go to **Settings → Collaborators**.
3. Invite each person who should edit the site, with the **Write** role.
4. Each person accepts the invite from their own GitHub account.

The Write role lets a person commit to `main` and publish. Keep the owner role with whoever should control billing, secrets, and who else can get in.

Optional, if GA5 should also see deploy logs and environment variables:

1. Open the Vercel project `ga-5-tire-and-battery-inc`.
2. Invite the same people to that Vercel team, or transfer the project to a Vercel team GA5 owns.

Stripe secret keys and other private values stay in **Vercel → Project → Settings → Environment Variables**. Keep them out of the repository, email, and chat.

## How a change goes live

The simplest path, using only a browser:

1. Open the file on GitHub.
2. Click the pencil to edit it.
3. Commit the change to `main`.
4. Wait for the Vercel check on that commit. When it says the deployment completed, refresh the live site.

A safer path for a larger change:

1. Create a branch.
2. Commit the edits on that branch.
3. Open a pull request into `main`.
4. Vercel posts a preview link on the pull request. The **Website build** check also runs.
5. Merge the pull request when the preview looks right. Merging publishes the live site.

Local preview, if someone is working on a computer:

```bash
cd web
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Files for common updates

Edit the quoted text and the numbers. Keep the surrounding code, commas, and quotes in place. If a build fails, GitHub and Vercel show the error, and the live site stays on the last successful version.

| What to change | File |
|---|---|
| Phone, email, hours, service-area cities, homepage text | `web/src/content/site.ts` |
| Service prices, call-out fee, mount and balance rates | `web/src/content/pricing.ts` |
| Manufacturer rebates and offer dates | `web/src/content/tireOffers.ts` |
| FAQ questions and answers | `web/src/content/faq.ts` |
| Service names and descriptions | `web/src/content/services.ts` |
| Brand logos on the homepage | `web/src/content/brands.ts` |
| Contact page wording | `web/src/content/contact.ts` |
| Tire or battery products GA5 lists itself | `web/src/content/catalog.ts` |
| Photos | Replace the matching file in `web/public/images/` and keep the same file name |

Live tire prices, stock, and the shopping cart come from the TireWeb search. Update those values in TireWeb.

The TireWeb script address is in `web/src/content/tireweb.ts`. Change that file only when TireWeb sends a new embed.

## Payments and forms

| Setting | Where it lives |
|---|---|
| Stripe keys and payment link | Vercel environment variables |
| Formspree inbox | Already connected. Set `NEXT_PUBLIC_FORMSPREE_ID` in Vercel only to send forms to a different inbox |
| Public site address used after Stripe checkout | `NEXT_PUBLIC_SITE_URL` in Vercel, set to `https://www.ga5tireandbattery.com` |

After changing a Vercel environment variable, redeploy from the Vercel dashboard so the live site picks it up. A content edit in GitHub publishes on its own after the commit lands on `main`.

## If the live site does not update

1. Confirm the commit is on `main`. A commit that is only on a branch publishes a preview.
2. Open the commit on GitHub and check the Vercel status.
3. If the status failed, open the Vercel log, fix the file named in the error, and commit again.
4. If the commit has no Vercel status, reconnect the GitHub repository to the Vercel project. Set **Root Directory** to `web` and **Framework Preset** to Next.js.

## What stays out of this handoff

The iOS app in this repository is separate from the website. Website edits stay on the site. The App Store build is published outside Vercel.
