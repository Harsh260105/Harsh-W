# 🚀 Harsh Patel - Portfolio Website

A modern, responsive portfolio website built with React, featuring a beautiful glassmorphism design, smooth animations, and a comprehensive showcase of projects and skills.

![Portfolio Preview](https://harsh-w.vercel.app/)

## ✨ Features

### 🎨 **Modern Design**

- **Glassmorphism Effects**: Beautiful frosted glass design elements
- **Gradient Backgrounds**: Dynamic color schemes with blue-purple gradients
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Responsive Design**: Perfect on desktop, tablet, and mobile devices

### 📱 **Interactive Components**

- **Animated Hero Section**: Typewriter effect with real-time clock
- **Tabbed About Section**: Organized information with smooth transitions
- **Project Filtering**: Category-based project filtering system
- **Contact Form**: Functional contact form with EmailJS integration
- **Social Media Integration**: Direct links to professional profiles

### 🛠️ **Technical Features**

- **React Router**: Seamless navigation between pages
- **Tailwind CSS**: Utility-first styling with custom components
- **Framer Motion**: Professional animations and transitions
- **EmailJS**: Contact form functionality
- **React Icons**: Comprehensive icon library
- **Type Animation**: Dynamic text effects

## 🏗️ Project Structure

```
harsh-patel-portfolio/
├── public/
│   ├── HARSH-PATEL-Resume.pdf
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── icons/          # Technology icons
│   │   ├── images/         # Project and company images
│   │   └── 3d/            # 3D models (if needed)
│   ├── components/
│   │   ├── Alert.jsx      # Notification component
│   │   ├── BackToTop.jsx  # Scroll to top button
│   │   ├── CTA.jsx        # Call-to-action component
│   │   ├── Navbar.jsx     # Navigation component
│   │   ├── ThemeToggle.jsx # Dark/light mode toggle
│   │   └── PageTransition.jsx # Page transition effects
│   ├── constants/
│   │   └── index.js       # Project data and configurations
│   ├── hooks/
│   │   └── useAleart.js   # Custom alert hook
│   ├── pages/
│   │   ├── Home.jsx       # Hero section
│   │   ├── About.jsx      # About and skills section
│   │   ├── Projects.jsx   # Projects showcase
│   │   ├── Contact.jsx    # Contact form
│   │   └── index.js       # Page exports
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles and animations
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Harsh260105/harsh-patel-portfolio.git
   cd harsh-patel-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   VITE_APP_EMAILJS_SEVICE_ID=your_emailjs_service_id
   VITE_APP_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   VITE_APP_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

## 🎯 Key Sections

### 🏠 **Home Page**

- Animated hero section with typewriter effect
- Real-time clock display
- Social media links
- Call-to-action buttons

### 👨‍💻 **About Page**

- **Tabbed Interface**: About Me, Skills, Experience
- **Skills Showcase**: Categorized technical skills with glassmorphism cards
- **Experience Timeline**: Professional experience with company details
- **Quick Stats**: Project count, technologies, and experience summary

### 🚀 **Projects Page**

- **Project Cards**: High-quality images with hover effects
- **Category Filtering**: Filter projects by type (Finance, Job Portal, Real Estate, AI/Quiz)
- **Tech Stack Display**: Detailed technology information
- **Live Links**: Direct access to project repositories and demos

### 📞 **Contact Page**

- **Contact Form**: Functional form with EmailJS integration
- **Contact Information**: Email, phone, and location details
- **Social Links**: Direct access to professional profiles
- **Response Time**: Clear communication expectations

## 🛠️ Technologies Used

### **Frontend**

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React

### **Styling & UI**

- **Glassmorphism Design** - Modern frosted glass effects
- **Gradient Backgrounds** - Dynamic color schemes
- **Responsive Design** - Mobile-first approach
- **Dark/Light Mode** - Theme switching capability

### **Functionality**

- **React Router** - Client-side routing
- **EmailJS** - Contact form integration
- **React Icons** - Icon library
- **Type Animation** - Dynamic text effects

### **Deployment**

- **GitHub Pages** - Static site hosting
- **Vercel** - Alternative deployment option

## 🎨 Design Features

### **Color Scheme**

- **Primary**: Blue to Purple gradients
- **Secondary**: Gray tones for text and backgrounds
- **Accent**: Various colors for project categories

### **Typography**

- **Font**: Inter (modern, readable font)
- **Hierarchy**: Clear heading and text hierarchy
- **Responsive**: Scales appropriately across devices

### **Animations**

- **Page Transitions**: Smooth page-to-page navigation
- **Hover Effects**: Interactive element feedback
- **Loading States**: Professional loading animations
- **Scroll Effects**: Parallax and reveal animations

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:

- **Desktop**: 1920px and above
- **Laptop**: 1024px - 1919px
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🔧 Customization

### **Personal Information**

Update your information in `src/constants/index.js`:

- Personal details
- Social media links
- Project information
- Skills and experience

### **Styling**

Modify the design in:

- `src/index.css` - Global styles and animations
- `tailwind.config.js` - Tailwind configuration
- Individual component files for specific styling

### **Content**

- Replace project images with your own screenshots
- Update project descriptions and links
- Modify contact information
- Add or remove sections as needed

## 🚀 Deployment

### **GitHub Pages**

1. Update `package.json` homepage field
2. Run `npm run deploy`

### **Vercel**

1. Connect your GitHub repository
2. Vercel will automatically deploy on push

### **Netlify**

1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: harshpatel17079@gmail.com
- **LinkedIn**: [Harsh Patel](https://www.linkedin.com/in/harshpatel2601/)
- **GitHub**: [Harsh260105](https://github.com/Harsh260105)
- **Instagram**: [@harsh_patel_0265](https://www.instagram.com/harsh_patel_0265/)

---

⭐ **Star this repository if you found it helpful!**
