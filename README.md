# 🏰 Luxury Real Estate Landing: Estate Elite

This is a premium, single-page business card website for a high-end real estate specialist. Built with speed, elegance, and modern web standards in mind.

## 🚀 Getting Started

Follow these steps to run the project locally on your machine:

1. **Navigate to the project folder**:
   ```bash
   cd RealEstate_Project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173`.

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Typography**: [Google Fonts](https://fonts.google.com/) (Playfair Display & Inter)
- **Concept**: Dark Luxury / Glassmorphism
- **Platform**: Client-side Rendering (CSR)

## 📂 Project Structure

- `src/App.jsx`: Main entry point for layout and logic.
- `src/index.css`: Global design system, colors, and global styles.
- `public/realtor.png`: Primary hero visual.

## 💡 Architectural Decisions (ADR)

1. **Vanilla CSS over Tailwind**: Chosen to provide maximum control over custom luxury effects (glassmorphism, radial glows) and to simplify the learning process for the user.
2. **Vite Tooling**: Selected for its ultra-fast Hot Module Replacement (HMR) to ensure better developer experience during design iterations.
3. **Component Structure**: Keep as single-file `App.jsx` for the MVP phase to maintain visibility of the entire project structure in one go.

## 📝 Scripts

- `npm run dev`: Starts the local dev server.
- `npm run build`: Bundles the project for production.
- `npm run preview`: Locally previews the production build.
