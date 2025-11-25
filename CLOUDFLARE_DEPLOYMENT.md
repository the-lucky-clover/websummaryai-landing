# Deploying to Cloudflare Pages (Free Tier)

## Method 1: GitHub Integration (Recommended)

### Step 1: Push to GitHub

```bash
cd ~/Development/websummaryai-landing

# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial landing page deployment"

# Create GitHub repo and push
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/websummaryai-landing.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click **Pages** in the left sidebar
3. Click **Create a project**
4. Select **Connect to Git**
5. Authorize GitHub access
6. Select your repository: `websummaryai-landing`
7. Configure build settings:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Root directory**: `/`
   - **Environment variables**: (none needed)
8. Click **Save and Deploy**

### Step 3: Add Custom Domain

1. In your Cloudflare Pages project, go to **Custom domains**
2. Click **Set up a custom domain**
3. Enter: `websummaryai.com`
4. Click **Continue**
5. Cloudflare will guide you through DNS setup
6. Add CNAME record: `websummaryai.com` → `your-project.pages.dev`
7. Wait for DNS propagation (usually 5-10 minutes)

## Method 2: Direct Upload via Wrangler CLI

### Install Wrangler

```bash
npm install -g wrangler
```

### Login to Cloudflare

```bash
wrangler login
```

### Build and Deploy

```bash
cd ~/Development/websummaryai-landing

# Build the project
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages deploy out --project-name=websummaryai
```

### Set Custom Domain (via Dashboard)

After deployment, go to the Cloudflare Pages dashboard and add `websummaryai.com` as a custom domain.

## Method 3: Automatic Deployments (CI/CD)

For automatic deployments on every push:

1. Use **Method 1** (GitHub Integration)
2. Every push to `main` branch will automatically deploy
3. Pull requests create preview deployments
4. Zero configuration needed

## Cloudflare Pages Free Tier Benefits

✅ **500 builds per month**
✅ **Unlimited bandwidth**
✅ **Unlimited requests**
✅ **Automatic HTTPS**
✅ **Global CDN (275+ cities)**
✅ **Preview deployments**
✅ **Custom domains**
✅ **DDoS protection**

## Verify Deployment

Once deployed, your site will be available at:
- `https://websummaryai.pages.dev` (Cloudflare subdomain)
- `https://websummaryai.com` (your custom domain)

Test all features:
- [ ] Hero section animations
- [ ] Bento grid interactions
- [ ] Download buttons
- [ ] Onboarding modals (iOS & macOS)
- [ ] Mobile responsiveness
- [ ] Performance (should score 95+ on Lighthouse)

## Performance Optimizations

The landing page is optimized for Cloudflare's edge network:
- Static HTML export (no server needed)
- Optimized images
- Minified CSS/JS
- Aggressive caching headers
- Edge-ready animations

## Troubleshooting

**Build fails?**
```bash
# Clear cache and rebuild
rm -rf .next out node_modules
npm install
npm run build
```

**Domain not working?**
- Check DNS propagation: [whatsmydns.net](https://www.whatsmydns.net)
- Verify CNAME points to `websummaryai.pages.dev`
- Wait 24 hours for full propagation

**Images not loading?**
- Ensure `next.config.ts` has `images: { unoptimized: true }`
- Check that images are in `/public` directory

## Cost Estimate

**Cloudflare Pages Free Tier: $0/month**
- Covers 500 builds/month
- Unlimited traffic
- Perfect for landing pages

No credit card required to start! 🎉
