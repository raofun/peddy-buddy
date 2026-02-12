# 🐾 Peddy - Adopt Happiness

A beautiful, responsive pet adoption platform built with **Tailwind CSS**, **DaisyUI**, and **Vanilla JavaScript**. This web application allows users to browse, like, and adopt pets from various categories.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📋 Table of Contents

- [Features](#-features)
- [Live Demo](#-live-demo)
- [Technologies Used](#-technologies-used)
- [Key Functionalities](#-key-functionalities)
- [Responsive Design](#-responsive-design)

## ✨ Features

### Core Features
- 🏠 **Responsive Navbar** - Fully responsive navigation with mobile hamburger menu
- 🎯 **Hero Banner** - Eye-catching banner with smooth scroll functionality
- 🐕 **Dynamic Categories** - Four pet categories (Dogs, Cats, Rabbits, Birds) fetched from API
- 🎴 **Pet Cards** - Beautiful pet cards with detailed information
- ❤️ **Like System** - Like your favorite pets and view them in a dedicated section
- 🏆 **Adoption System** - Adopt pets with a countdown animation (3, 2, 1)
- 📊 **Sort by Price** - Sort pets by price in descending order
- 🔍 **Pet Details Modal** - View complete pet information in a modal
- 🎨 **Beautiful UI/UX** - Modern, clean design with smooth animations

### Challenge Features Implemented
1. ⏳ **Loading Spinner** - Displays for minimum 2 seconds when fetching data
2. 💰 **Sort by Price** - Sort pets by price in descending order
3. ⏱️ **Adoption Countdown** - 3-2-1 countdown animation before adoption
4. 🛡️ **Null Handling** - Gracefully handles missing/null values from API

## 🚀 Live Demo

[View Live Demo](#) _(https://peddy-buddy.netlify.app/)_



## 🛠️ Technologies Used

- **HTML5** - Markup language
- **CSS3** - Styling with custom animations
- **JavaScript (ES6+)** - Vanilla JavaScript for functionality
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Tailwind CSS component library
- **Font Awesome** - Icons
- **Google Fonts** - Lato font family


## 🎯 Key Functionalities

### 1. Category Filtering
- Click on any category to filter pets
- "All Pets" shows all available pets
- Active category is highlighted with teal background
- Loading spinner appears during data fetch

### 2. Like System
- Click the thumbs-up icon to like a pet
- Liked pets appear in the right sidebar
- 2-column grid layout
- Prevents duplicate likes

### 3. Adoption Process
- Click "Adopt" button on any pet card
- Countdown modal appears (3, 2, 1)
- After countdown, button changes to "Adopted"
- Adopted pets cannot be adopted again

### 4. Pet Details Modal
- Click "Details" button to view full pet information
- Shows all pet data including:
  - Full-size image
  - Name, breed, gender
  - Birth date
  - Vaccination status
  - Price
  - Detailed description
- Click outside modal or "Cancel" button to close

### 5. Sort by Price
- Click "Sort by Price" button
- Pets are sorted in descending order (highest to lowest)
- Brief loading animation for better UX
- Works on currently displayed category

### 6. Null/Undefined Handling
- Missing breed → "Not specified"
- Missing birth date → "Unknown"
- Missing gender → "Not specified"
- Missing price → "Not specified"
- Missing image → Placeholder image
- Missing details → Default message

## 📱 Responsive Design

The platform is fully responsive across all devices:

### Breakpoints (Tailwind CSS)
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Responsive Features
- ✅ Collapsible mobile navigation menu
- ✅ Flexible grid layouts (1/2/3 columns based on screen size)
- ✅ Touch-friendly buttons and interactions
- ✅ Optimized font sizes and spacing
- ✅ Responsive modal dialogs
- ✅ Adaptive images

## 📝 Code Features

### Clean Code Practices
- ✅ Semantic HTML5
- ✅ Modern ES6+ JavaScript
- ✅ Async/await for API calls
- ✅ Error handling with try-catch
- ✅ Modular function structure
- ✅ Commented code for clarity
- ✅ Consistent naming conventions


## 📊 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/yourusername/peddy-pet-adoption)
![GitHub stars](https://img.shields.io/github/stars/yourusername/peddy-pet-adoption?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/peddy-pet-adoption?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/peddy-pet-adoption)
![GitHub pull requests](https://img.shields.io/github/issues-pr/yourusername/peddy-pet-adoption)
![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/peddy-pet-adoption)
