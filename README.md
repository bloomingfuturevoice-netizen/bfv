# Blooming Future Voice - NGO Website

A modern, responsive web application for **Blooming Future Voice**, an NGO dedicated to empowering communities and transforming lives through sustainable development programs.

## 📋 Project Overview

**Blooming Future Voice** is a non-governmental organization created in 2022 with a mission to address poverty and social inequality. The website showcases the organization's initiatives, programs, and impact in key areas including:

- **Education Development** - Empowering underprivileged children through quality education
- **Rural Development** - Transforming rural communities through infrastructure and skill training
- **Food and Support** - Providing basic necessities to homeless and underprivileged families
- **Healthcare, Livelihood Enhancement, Sports, Environment** - Additional community impact programs

## 🎯 Key Features

### Pages & Sections
- **Home Page** - Hero section, organization overview, featured projects, call-to-action
- **Projects Gallery** - Browse all NGO initiatives with detailed descriptions
- **Project Details** - In-depth view of individual projects with objectives, impact metrics, and photo galleries
- **Volunteer Form** - External form link for community members to sign up
- **Donate** - Support the organization's mission
- **Contact** - Get in touch with the team
- **Footer** - Quick navigation and social links

### Technical Features
- **Client-side Routing** - Smooth navigation with React Router (v6)
- **Responsive Design** - Mobile-friendly, works on all device sizes
- **Dynamic Project Data** - Centralized project information in `projectData.js`
- **Modern UI** - Clean, accessible component-based architecture
- **Font Awesome Icons** - Professional icon library for visual elements
- **Google Fonts** - Professional typography with Inter font family

## 🛠️ Tech Stack

| Technology | Version |
|------------|---------|
| **React** | 18.2.0 |
| **React Router DOM** | 6.8.0 |
| **React Scripts** | 5.0.1 |
| **Node.js** | Recommended: 14+ |
| **npm/yarn** | Package manager |

## 📁 Project Structure

```
blooming-future-voice/
├── public/
│   ├── index.html           # Main HTML template
│   ├── favicon.ico
│   ├── manifest.json
│   └── pics/                # Project images
│
├── src/
│   ├── index.js             # React entry point
│   ├── App.js               # Main App component with routing
│   ├── App.css              # Application styles
│   ├── index.css            # Global styles
│   ├── projectData.js       # Project information & metadata
│   │
│   └── components/
│       ├── Header.js        # Navigation header
│       ├── Hero.js          # Landing hero section
│       ├── About.js         # Organization about section
│       ├── Projects.js      # Projects grid/gallery
│       ├── ProjectDetail.js # Individual project detail view
│       ├── VolunteerForm.js # Volunteer signup
│       ├── Donate.js        # Donation page
│       ├── Contact.js       # Contact information
│       ├── Footer.js        # Footer section
│       └── constants.js     # Shared constants (URLs, etc.)
│
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd c:\Users\chari\OneDrive\Desktop\blooming-future-voice
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open in browser:**
   The app will automatically open at `http://localhost:3000`

## 📝 Available Scripts

### `npm start`
Runs the app in development mode with hot reload. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`
Builds the app for production. Creates an optimized production build in the `build/` folder.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**
Exposes all configuration files and dependencies.

## 🗂️ Core Files Explained

### `src/projectData.js`
Contains all project information including:
- Project titles, descriptions, and full details
- Objectives and impact metrics
- Gallery images for each project
- Used by `ProjectDetail.js` and `Projects.js`

### `src/App.js`
Main application component with routing:
- **`/`** - Home page (Hero, About, Projects)
- **`/project/:projectId`** - Project detail page
- **`/volunteer`** - External volunteer form
- **`/donate`** - Donation page
- **`/contact`** - Contact page

### `src/components/Header.js`
Navigation component with:
- Logo click to go home
- Navigation menu with smooth scrolling
- Mobile-responsive design

## 🎨 Styling

The project uses:
- **CSS files**: `App.css`, `index.css` for component and global styles
- **External Libraries**: 
  - Font Awesome 6.4.0 for icons
  - Google Fonts (Inter family) for typography

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| IE 11 | ❌ Not supported |

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop** - Full-featured navigation and layout
- **Tablet** - Adapted layout for medium screens
- **Mobile** - Touch-friendly interface and mobile menu

## 🤝 Contributing

To contribute to this project:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request with description of changes

## 📧 Contact

For questions or support regarding the website:
- Visit: [/contact](http://localhost:3000/contact)
- Email: Refer to contact page for current email

## 📜 License

This project is maintained by Blooming Future Voice NGO.

---

## 🔧 Troubleshooting

### Port 3000 Already in Use
If port 3000 is already in use, the app will prompt to use another port (3001, 3002, etc.)

### Dependencies Issues
Clear node_modules and reinstall:
```bash
rm -r node_modules package-lock.json
npm install
```

### Images Not Loading
Ensure images are placed in `public/pics/` directory and referenced correctly using `process.env.PUBLIC_URL`

---

**Created:** 2024 | **Updated:** November 2025
