# Deploying Kryptek Proxy’s

1. **Backend Setup**
   - Ensure MongoDB running (`docker run --name mongo -d -p 27017:27017 mongo`)
   - Set up `.env` for backend:
     ```
     MONGO_URL=mongodb://localhost:27017/kryptekproxys
     JWT_SECRET=chooseasecret
     PORT=5000
     ```
   - Install dependencies and run:
     ```
     npm install
     npm run dev
     ```
   - Schedule proxy updates:
     ```
     npm run update-proxies
     # Or add a crontab to run every X hours
     ```

2. **Frontend Setup**
   - Configure API base URL in axios requests for production if needed.
   - Install front-end dependencies and run:
     ```
     cd frontend
     npm install
     npm run dev
     ```
   - For production build:
     ```
     npm run build
     npm start
     ```

3. **SSL**
   - Set up with nginx, Caddy, or your preferred reverse proxy for HTTPS.
   - Redirect all traffic to secure backend/frontend API endpoints.

4. **Admin Account**
   - Create a user manually in the database with role "admin" for first use or expose an admin registration endpoint (secure this!).

5. **Production**
   - Host on VPS/Docker/Heroku/etc.
   - Use environment variables for secrets, production MongoDB, etc.
   - Monitor proxy update worker logs (for failures in fetching sources).

6. **Kryptek Proxy’s Branding**
   - Update logo, site meta tags, favicon, Footer, etc across `/frontend/components` as needed.

---

**Your platform is now ready for production. Modify, add features, or style as desired!**