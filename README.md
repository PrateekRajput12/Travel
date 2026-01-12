# TravelHub - Travel Agency Website

A modern, professional, and fully responsive Travel Agency website built with React + Vite + JavaScript.

## 🌟 Features

### ✨ Core Features
- **Modern Design**: Clean, professional UI with travel-themed color palette
- **Dark/Light Mode**: Toggle between themes with localStorage persistence
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion animations and CSS transitions
- **Single Page Application**: Smooth scrolling navigation

### 📱 Pages & Sections
- **Home**: Hero section with call-to-action buttons and animated features
- **About Us**: Mission, vision, and company values
- **Services**: Travel packages with filtering (Domestic, International, Honeymoon, Adventure)
- **Contact**: Appointment booking form with validation

### 🔧 Technical Features
- **Form Validation**: Client-side validation with error handling
- **WhatsApp Integration**: Auto-open WhatsApp with pre-filled message
- **Email Integration**: Mailto functionality for form submissions
- **Google Maps**: Embedded office location map
- **WhatsApp Floating Button**: Quick contact button
- **Social Media Links**: Footer with social media icons

## 🛠️ Technology Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Animations**: Framer Motion
- **Styling**: Pure CSS (no Tailwind CSS)
- **State Management**: React Context API
- **Icons**: Emoji icons for lightweight implementation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Production Build

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px

## 🎨 Theme System

### Light Theme
- Primary: Blue (#2563eb)
- Secondary: Sky Blue (#0ea5e9)
- Accent: Amber (#f59e0b)
- Background: White
- Text: Dark Gray

### Dark Theme
- Primary: Lighter Blue (#3b82f6)
- Secondary: Light Sky Blue (#38bdf8)
- Accent: Yellow (#fbbf24)
- Background: Dark Gray (#111827)
- Text: Light Gray

## 📧 WhatsApp & Email Integration

### Form Submission Process
1. User fills out the contact form
2. Form validation occurs client-side
3. On successful validation:
   - WhatsApp opens with pre-filled message
   - Email client opens with pre-filled subject and body
4. Success message is displayed

### WhatsApp Message Format
```
Hello, I want to book a travel package.

Name: {user_name}
Email: {user_email}
Phone: {user_phone}
Destination: {user_destination}
Travel Date: {user_date}
Message: {user_message}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

**Built with ❤️ using React + Vite**
