# DigitalOcean Configuration Fix

## Issue
The app was being deployed as a Node.js service instead of a static site.

## Solution
The `.do/app.yaml` is configured correctly as a `static_sites` deployment. 

**Important**: When creating the app in DigitalOcean dashboard:
1. Make sure to select **"Static Site"** not "Web Service"
2. Or let DigitalOcean auto-detect from the `app.yaml` file

## Manual Configuration in DigitalOcean Dashboard

If you're setting it up manually (not using app.yaml):

### Select: Static Site
- **Build Command**: `npm ci && npm run build`
- **Output Directory**: `out`
- **Environment Variables**:
  - `NODE_VERSION=20`
  - `NEXT_PUBLIC_SITE_URL=https://reddeer.ai`

### Do NOT select: Web Service
(Web Service tries to run `next start` which doesn't work with static export)

## Redeploy
After fixing the configuration, redeploy the app.

















