# Well Care Dental Clinic - Netlify Deployment Guide

This project is a React SPA built with Vite, Tailwind CSS, and integrated with Supabase. It is fully ready and optimized for a zero-config, one-click deployment to **Netlify**!

---

## 🚀 Easy Deployment Steps

### Option 1: Deploy with Netlify UI (Recommended)

1. **Commit and Push to GitHub**
   Ensure all files (including the newly generated `netlify.toml`) are pushed to your GitHub/GitLab repository.

2. **Connect to Netlify**
   - Go to [Netlify App](https://app.netlify.com/).
   - Click **Add new site** > **Import an existing project**.
   - Choose your Git provider (GitHub, GitLab, etc.) and select this repository.

3. **Configure Build Settings**
   Netlify will automatically read the `netlify.toml` file we created. The settings will pre-fill:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. **Add Environment Variables (Optional)**
   Under the **Environment Variables** section in Netlify during setup (or in *Site configuration* > *Environment variables* later), add your custom Supabase credentials:
   - `VITE_SUPABASE_URL`: Your custom Supabase Project URL.
   - `VITE_SUPABASE_ANON_KEY`: Your custom Supabase Anon/Public Key.
   
   *(Note: If you do not add these variables, the application gracefully falls back to the active pre-configured demonstration database so the app stays functional out of the box!)*

5. **Deploy!**
   Click **Deploy site**. Netlify will build and host your clinic website in seconds!

---

### Option 2: Deploy with Netlify CLI

If you prefer deploying directly from your terminal:

1. Install the Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```
2. Log in to your Netlify account:
   ```bash
   netlify login
   ```
3. Run the production build:
   ```bash
   npm run build
   ```
4. Deploy the production folder (`dist`):
   ```bash
   netlify deploy --prod
   ```

---

## 🛠️ Configuration Details

- **`netlify.toml`:** Tells Netlify exactly how to compile the code (`npm run build`) and which folder to serve (`dist`). It also contains dynamic routing rules (`_redirects` replacement) ensuring refreshes on any hypothetical routes won't trigger 404s.
- **Supabase Fault-Tolerance:** The code has been designed to fail-safe. If the custom environment variables are not yet configured on Netlify, it routes transactions to the active demonstration database seamlessly.
