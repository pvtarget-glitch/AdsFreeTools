---

### **SSL_SETUP.md**

```markdown
# 🔒 SSL Certificate Setup

## Option 1: Cloudflare Pages (Recommended - FREE)

Cloudflare Pages provides **automatic SSL** with zero configuration.

### Steps:

1. **Sign up** at https://pages.cloudflare.com/
2. **Connect your GitHub repo**
3. **Deploy settings:**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. **Done!** SSL is automatic via Cloudflare's network

**Pros:**
- ✅ Free SSL (Let's Encrypt)
- ✅ Global CDN
- ✅ DDoS protection
- ✅ Analytics (privacy-friendly)
- ✅ Auto-renewals

---

## Option 2: Vercel (Also FREE)

1. Go to https://vercel.com/
2. Import GitHub repository
3. Deploy → SSL is automatic
4. Custom domain: Add in settings → DNS will be configured

---

## Option 3: Let's Encrypt (Self-Hosted)

If you're hosting on your own server:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d adsfreetools.com -d www.adsfreetools.com

# Auto-renewal (already configured by certbot)
sudo systemctl status certbot.timer
```
