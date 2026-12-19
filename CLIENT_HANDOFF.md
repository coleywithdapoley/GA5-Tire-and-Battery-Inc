# Update the GA5 website

The live site is [https://www.ga5tireandbattery.com](https://www.ga5tireandbattery.com).

Vercel is already connected to this GitHub repository. After a change is saved on the `main` branch by someone Vercel allows to deploy this private repository, Vercel builds the site in the `web` folder and publishes it. If a build fails, the last successful version stays live.

## One-time access

The GitHub repository is private. Today only the current owner can push. A person who will change the site and publish it needs both GitHub access and Vercel access.

GitHub access:

1. Open the repository on GitHub: `coleywithdapoley/GA5-Tire-and-Battery-Inc`.
2. Go to **Settings → Collaborators**.
3. Invite each person who should edit the site, with the **Write** role.
4. Each person accepts the invite from their own GitHub account.

Vercel access, because this repository is private:

Vercel publishes a commit from a private GitHub repository only when that commit's author can deploy the connected Vercel project. Check the plan on the Vercel team that owns `ga-5-tire-and-battery-inc`.

If the team is on the Hobby plan, only the team owner can publish. Hobby does not allow another person to deploy a private repository. To let GA5 publish on their own, either transfer the Vercel project to a Vercel account GA5 owns, or move the project to a Pro team.

If the team is on the Pro or Enterprise plan:

1. Each editor creates a Vercel account and connects the same GitHub account they use to commit.
2. Invite that Vercel account to the team that owns the project, or approve the membership request Vercel creates when they first commit.
3. After they are on the team, they push a new commit. A commit that was blocked before they joined does not publish later. They need a fresh commit.

The cleanest handoff is for GA5 to own both the GitHub repository and the Vercel project. Then their own commits publish, and the current owner is no longer in the deploy path.

Keep Stripe secret keys and other private values in **Vercel → Project → Settings → Environment Variables**. Keep them out of the repository, email, and chat.

## How a change goes live

The simplest path, using only a browser:

1. Open the file on GitHub.
2. Click the pencil to edit it.
3. Commit the change to `main`.
4. Wait for the Vercel check on that commit. When it says the deployment completed, refresh the live site. If Vercel blocks the deployment, the commit author is missing the Vercel access in the section above.

A safer path for a larger change:

1. Create a branch.
2. Commit the edits on that branch.
3. Open a pull request into `main`.
4. Vercel posts a preview link on the pull request. The **Website build** check also runs.
5. Merge the pull request when the preview looks right. The merge publishes the live site when the commit author on `main` is allowed to deploy the Vercel project.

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

After changing a Vercel environment variable, redeploy from the Vercel dashboard so the live site picks it up. A content edit in GitHub publishes after the commit lands on `main`, when the commit author is allowed to deploy the Vercel project.

## If the live site does not update

1. Confirm the commit is on `main`. A commit that is only on a branch publishes a preview.
2. Open the commit on GitHub and check the Vercel status.
3. If the status failed, open the Vercel log, fix the file named in the error, and commit again.
4. If Vercel says the commit author cannot deploy this private repository, give that author the Vercel access described above, then push a new commit.
5. If the commit has no Vercel status, reconnect the GitHub repository to the Vercel project. Set **Root Directory** to `web` and **Framework Preset** to Next.js.

## What stays out of this handoff

The iOS app in this repository is separate from the website. Website edits stay on the site. The App Store build is published outside Vercel.
