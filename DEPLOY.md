# Red Century — Deploy Guide

## 1. Supabase Setup

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) → create a new project (or use existing)
2. Open **SQL Editor** → paste the contents of `supabase-schema.sql` → Run
3. Copy your keys from **Settings → API**:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY`

## 2. Resend Setup

1. Go to [resend.com](https://resend.com) → create account
2. **Add domain**: `redcentury.co` — Resend will give you DNS records to add in Cloudflare
3. In Cloudflare DNS, add the MX, TXT (SPF), and CNAME (DKIM) records Resend provides
4. Once verified, create an **API Key** → `RESEND_API_KEY`

## 3. Local Development

```bash
cp .env.local.example .env.local
# Fill in your actual keys
npm install
npm run dev
```

Visit http://localhost:3000

## 4. Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `NOTIFY_EMAIL`
4. Deploy

## 5. Point Domain (Cloudflare → Vercel)

In Cloudflare DNS for `redcentury.co`:
- Add **CNAME** record: `@` → `cname.vercel-dns.com` (proxied)
- Add **CNAME** record: `www` → `cname.vercel-dns.com` (proxied)

In Vercel project settings → Domains → add `redcentury.co` and `www.redcentury.co`

## Replacing Placeholder Images

Swap the `BeforeAfter` component images:
- Add your before/after photos to `/public/images/`
- Update `src/components/BeforeAfter.tsx` to use `<Image>` tags pointing to your files

