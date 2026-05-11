# Al Khair Platform - Frontend (DignityGifts)

This is the frontend application for the **Al Khair Charity Platform**, built with React and Vite. It provides an intuitive, responsive, and dynamic interface for Donors, Volunteers, Beneficiaries, and System Administrators.

## 🚀 Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Vanilla CSS & Tailwind CSS (Utility classes)
- **Routing:** React Router v6
- **State Management:** React Context API (`AuthContext`)
- **Data Fetching:** Axios (with Interceptors for JWT auth)
- **Notifications:** React Hot Toast

## 📂 Folder Structure Overview

```text
src/
├── components/       # Reusable UI components (Sidebar, Navbar, Layout)
├── context/          # React Context providers (AuthContext)
├── layouts/          # Application layouts (MainLayout for authenticated users)
├── pages/            # View-level components separated by domain
│   ├── Admin/        # Admin dashboard & management
│   ├── Beneficiary/  # Beneficiary portals
│   ├── Home/         # Public landing pages
│   ├── Login/        # Authentication
│   └── User/         # Donor & Volunteer portals
├── routes/           # Centralized routing and protected routes configuration
└── services/         # API abstraction layer (Axios services)
```

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Frontend-main
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   *Ensure `VITE_API_URL` points to your active backend (e.g., `https://alkhairplatform.runasp.net`).*

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   *The app will start at `http://localhost:5173`.*

## 🏗️ Build Commands

To create a production-ready bundle:
```bash
npm run build
```
*This generates optimized static files in the `dist/` directory.*

## 🌐 Deployment (Vercel)

This project is optimized for deployment on Vercel. A `vercel.json` file is included in the root directory to handle client-side routing automatically.

1. Install the Vercel CLI: `npm i -g vercel` (or use the Vercel Dashboard via GitHub integration).
2. Run `vercel` in the project root.
3. Add the `VITE_API_URL` variable in the Vercel Dashboard under **Settings > Environment Variables**.

## ⚠️ Known Backend Limitations & Future Improvements

**Current Backend Limitations:**
- The `/api/Campaigns` endpoint currently returns a `500 Internal Server Error`. This must be investigated on the ASP.NET backend.
- The `/api/Volunteering/my-history` endpoint is missing; the UI currently lacks a dynamic data feed for past volunteer activities.
- Certain Admin POST/PUT actions (like toggling user active status) require their corresponding backend endpoints to be finalized.

**Recommended Future Improvements:**
- Implement React Query (or SWR) for caching API responses to reduce redundant network calls.
- Add an interactive Pagination API implementation once the backend supports limit/offset queries.

## 🛠️ Common Troubleshooting

- **White screen on reload (Vercel/Netlify):** Ensure the `vercel.json` (or `_redirects`) file is properly deployed so the server redirects unknown routes to `index.html`.
- **401 Unauthorized Errors:** This means your JWT token has expired. The Axios interceptors will automatically redirect you to the `/login` page to re-authenticate.
- **CORS Errors:** Ensure your frontend URL (`http://localhost:5173` or your Vercel domain) is added to the allowed origins in your ASP.NET backend configuration.
