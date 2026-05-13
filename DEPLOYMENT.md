# 🚀 Deployment Guide - Lumina Study Assistant

Panduan lengkap untuk deploy aplikasi Lumina ke berbagai platform hosting.

## 📋 Prerequisites

Sebelum deploy, pastikan:
- ✅ Aplikasi berjalan dengan baik di local (`npm run dev`)
- ✅ Build berhasil tanpa error (`npm run build`)
- ✅ Semua file sudah di-commit ke Git repository

## 🌐 Option 1: Deploy ke Vercel (Recommended)

Vercel adalah platform terbaik untuk React/Vite apps dengan deployment otomatis.

### Langkah-langkah:

1. **Push code ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Lumina Study Assistant"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy ke Vercel**
   - Buka [vercel.com](https://vercel.com)
   - Login dengan GitHub
   - Click "New Project"
   - Import repository Lumina
   - Vercel akan auto-detect Vite config
   - Click "Deploy"

3. **Done!** 🎉
   - Aplikasi akan live di: `https://your-project-name.vercel.app`
   - Setiap push ke GitHub akan auto-deploy

### Environment Variables (Optional)

Jika menggunakan API key:
1. Di Vercel Dashboard → Settings → Environment Variables
2. Tambahkan:
   - `VITE_OPENAI_API_KEY` = your_api_key
   - `VITE_ANTHROPIC_API_KEY` = your_api_key

## 🟦 Option 2: Deploy ke Netlify

Netlify juga excellent untuk static sites.

### Langkah-langkah:

1. **Push code ke GitHub** (sama seperti di atas)

2. **Deploy ke Netlify**
   - Buka [netlify.com](https://netlify.com)
   - Login dengan GitHub
   - Click "Add new site" → "Import an existing project"
   - Pilih repository Lumina
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Done!** 🎉
   - Aplikasi akan live di: `https://your-site-name.netlify.app`
   - Custom domain bisa diatur di Settings

## 📦 Option 3: Deploy ke GitHub Pages

Gratis dan mudah untuk project open source.

### Langkah-langkah:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Tambahkan di `package.json`:
   ```json
   {
     "homepage": "https://your-username.github.io/lumina-study-assistant",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/lumina-study-assistant/',
     plugins: [react()],
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Buka repository di GitHub
   - Settings → Pages
   - Source: Deploy from branch `gh-pages`
   - Save

6. **Done!** 🎉
   - Aplikasi akan live di: `https://your-username.github.io/lumina-study-assistant`

## 🐳 Option 4: Deploy dengan Docker

Untuk deployment ke VPS atau cloud server.

### Dockerfile

Buat file `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

Buat file `nginx.conf`:
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Build & Run

```bash
# Build image
docker build -t lumina-study-assistant .

# Run container
docker run -p 80:80 lumina-study-assistant
```

## 🔧 Custom Domain Setup

### Vercel
1. Vercel Dashboard → Settings → Domains
2. Add domain → Follow instructions
3. Update DNS records di domain provider

### Netlify
1. Netlify Dashboard → Domain settings
2. Add custom domain → Follow instructions
3. Update DNS records di domain provider

## 🔐 Environment Variables

Jika menggunakan API real (OpenAI, Anthropic, dll):

### Development (.env.local)
```env
VITE_OPENAI_API_KEY=sk-...
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

### Production
- **Vercel**: Settings → Environment Variables
- **Netlify**: Site settings → Environment variables
- **GitHub Pages**: Tidak support env variables (gunakan public API atau backend)

## 📊 Monitoring & Analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Di `main.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>,
)
```

### Google Analytics
Tambahkan di `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

## 🐛 Troubleshooting

### Build Error: "Module not found"
```bash
# Clear cache dan reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Blank page after deployment
- Check browser console untuk error
- Pastikan `base` di `vite.config.ts` sudah benar
- Pastikan routing config sudah benar (vercel.json / netlify.toml)

### Environment variables tidak work
- Pastikan prefix `VITE_` di nama variable
- Restart dev server setelah update .env
- Di production, set di platform dashboard

## 📝 Checklist Sebelum Deploy

- [ ] Test aplikasi di local (`npm run dev`)
- [ ] Build berhasil (`npm run build`)
- [ ] Test build di local (`npm run preview`)
- [ ] Commit semua changes
- [ ] Push ke GitHub
- [ ] Set environment variables (jika perlu)
- [ ] Deploy!
- [ ] Test aplikasi di production URL
- [ ] Setup custom domain (optional)
- [ ] Setup analytics (optional)

## 🎉 Selamat!

Aplikasi Lumina sudah live dan bisa diakses oleh siapa saja! 🚀

---

**Need help?** Check dokumentasi platform:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
