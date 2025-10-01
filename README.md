# 🎯 Digital Business Card

A modern, responsive digital business card built with **React** and **Vite**. Features a clean, professional design that looks great on both mobile and desktop devices.

![Digital Business Card Preview](https://via.placeholder.com/800x400/1A1B21/FFFFFF?text=Digital+Business+Card+Preview)

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for mobile devices
- 🖥️ **Responsive Layout** - Scales beautifully for desktop screens  
- 🎨 **Modern UI** - Clean, professional design with smooth animations
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🔗 **Social Links** - Quick access to social media profiles
- 💼 **Contact Buttons** - Direct email and LinkedIn integration
- 🌙 **Dark Theme** - Elegant dark color scheme

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with Flexbox
- **Fonts**: Inter (Google Fonts)
- **Icons**: Custom PNG icons
- **Deployment**: Ready for Vercel/Netlify

## 📦 Project Structure

```
digital-business-card/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Profile image section
│   │   ├── Main.jsx            # Name, title, and buttons
│   │   ├── Buttons.jsx         # Email and LinkedIn buttons
│   │   ├── Footer.jsx          # Social media icons
│   │   └── subComponents/
│   │       └── Intro.jsx       # About and Interests sections
│   ├── styles/
│   │   ├── Header.css
│   │   ├── Main.css
│   │   ├── Buttons.css
│   │   ├── Footer.css
│   │   └── Intro.css
│   ├── assets/
│   │   ├── images/
│   │   │   └── header-img.png  # Profile picture
│   │   └── icons/              # Social media icons
│   │       ├── twitter-icon.png
│   │       ├── facebook-icon.png
│   │       ├── insta-icon.png
│   │       └── github-icon.png
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── index.html
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd digital-business-card
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🎨 Customization

### Personal Information
1. Replace `src/assets/images/header-img.png` with your profile picture
2. Update personal details in `src/components/Main.jsx`
3. Modify the About and Interests sections in `src/components/subComponents/Intro.jsx`

### Social Links
1. Replace icons in `src/assets/icons/` with your preferred social media icons
2. Update `src/components/Footer.jsx` with your social media URLs

### Styling
- **Colors**: Modify CSS custom properties in component stylesheets
- **Fonts**: Change font family in Google Fonts link and CSS files
- **Layout**: Adjust responsive breakpoints in media queries

## 📱 Responsive Design

The card automatically adapts to different screen sizes:

- **Mobile (< 768px)**: 317px width, stacked layout
- **Desktop (≥ 768px)**: Up to 550px width, enhanced spacing and hover effects

## 🎯 Key Components

| Component | Purpose |
|-----------|---------|
| `Header` | Profile image with responsive sizing |
| `Main` | Name, title, website, and action buttons |
| `Buttons` | Email and LinkedIn contact buttons |
| `Intro` | About and Interests text sections |
| `Footer` | Social media icon links |

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)  
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Shardul Joshi**
- 💼 Frontend Developer
- 🌐 [Your Website](https://yourwebsite.com)
- 📧 [Contact](mailto:your.email@example.com)
- 💼 [LinkedIn](https://linkedin.com/in/yourprofile)

---

⭐ Star this repo if you found it helpful!
