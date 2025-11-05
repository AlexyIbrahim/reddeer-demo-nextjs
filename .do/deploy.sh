#!/bin/bash
# RedDeer Website - DigitalOcean Deployment Script
# This script helps deploy the static site to DigitalOcean

set -e

echo "🦌 RedDeer Website - DigitalOcean Deployment"
echo "=============================================="
echo ""

# Check if doctl is installed
if ! command -v doctl &> /dev/null; then
    echo "❌ doctl is not installed!"
    echo ""
    echo "Install it with:"
    echo "  macOS:   brew install doctl"
    echo "  Linux:   wget https://github.com/digitalocean/doctl/releases/download/v1.104.0/doctl-1.104.0-linux-amd64.tar.gz && tar xf doctl-*.tar.gz && sudo mv doctl /usr/local/bin"
    echo ""
    exit 1
fi

# Check if authenticated
if ! doctl auth list &> /dev/null; then
    echo "❌ Not authenticated with DigitalOcean!"
    echo ""
    echo "Run: doctl auth init"
    echo ""
    exit 1
fi

echo "✅ doctl is installed and authenticated"
echo ""

# Build the site
echo "📦 Building static site..."
npm run build

if [ ! -d "out" ]; then
    echo "❌ Build failed - 'out' directory not found"
    exit 1
fi

echo "✅ Build completed successfully!"
echo ""

# Check if app exists
APP_NAME="reddeer-website"
APP_ID=$(doctl apps list --format ID,Spec.Name --no-header 2>/dev/null | grep "$APP_NAME" | awk '{print $1}')

if [ -z "$APP_ID" ]; then
    echo "📱 Creating new DigitalOcean App..."
    doctl apps create --spec .do/app.yaml
    echo "✅ App created! Please connect your GitLab repository in the DigitalOcean dashboard."
else
    echo "📱 Updating existing app (ID: $APP_ID)..."
    doctl apps update "$APP_ID" --spec .do/app.yaml
    echo "✅ App updated!"
fi

echo ""
echo "🚀 Deployment initiated!"
echo ""
echo "Next steps:"
echo "1. Visit https://cloud.digitalocean.com/apps"
echo "2. Connect your GitLab repository: git@gitlab.com:reddeer_tech/web.git"
echo "3. Set up your custom domain: reddeer.ai"
echo ""
echo "✨ Your site will be live at: https://reddeer.ai"


















