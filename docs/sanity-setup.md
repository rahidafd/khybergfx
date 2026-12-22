# Sanity setup (the blog)

The blog and its admin are built. They need a free Sanity project, which only you can create. Until you do, `/en/blog` shows a short "no articles yet" message and `/admin` shows these steps.

## 1. Create the project (about 5 minutes)
1. Go to https://www.sanity.io/get-started and sign in (Google or GitHub is fine).
2. Create a project named `Khyber Graphics`, dataset `production`, plan Free.
3. Copy the **Project ID** (a short string like `ab12cd34`) from the project page at https://www.sanity.io/manage.

## 2. Allow the website to talk to it
In https://www.sanity.io/manage, open the project, then **API**, then **CORS origins**. Add each address with **Allow credentials** ticked:
- `http://localhost:3000`
- `https://khybergfx.vercel.app`
- every preview address you want to log in to `/admin` from

## 3. Give the site the project ID
Local: create `.env.local` in the project folder (copy `.env.example`) and fill in:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=<the Project ID>
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=<a long random string>
```
Hosting: add the same three names in the Vercel project settings (Environment Variables), then redeploy.

## 4. Publishing makes the site update at once (webhook)
In the Sanity project, **API**, then **Webhooks**, then **Create webhook**:
- URL: `https://khybergfx.vercel.app/api/revalidate`
- Trigger on: Create, Update, Delete
- Filter: `_type in ["post","author","category"]`
- Secret: the same value as `SANITY_REVALIDATE_SECRET`
- HTTP method POST, projection empty

Without the webhook the site still picks up changes within about an hour.

## 5. Write
Open `/admin`, sign in with the same account, choose **Post**. Fill in:
- **Language**: English, Urdu (اردو script) or Roman Urdu. English and Roman Urdu posts show under `/en/blog`; Urdu posts under `/ur/blog`.
- **Publish on**: the post is live once this date and time pass. A future date schedules it.
- A short **excerpt**, an **author** (create one named `Khyber Graphics`), and optional **topics**, **related service** and **questions and answers** (these also become FAQ markup for search engines).
- Headings: use "Heading 2" and phrase them as questions people really ask.

Do not invent customer stories, ratings or prices. Prices come from `docs/business-brief.md`.
