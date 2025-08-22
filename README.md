# Continental GT 650 - 3D Product Showcase

A cutting-edge, fully dynamic product showcase website featuring advanced 3D effects, responsive design, and modern web technologies.

## 🚀 Features

- **3D Animations**: WebGL-powered background with Three.js integration
- **Responsive Design**: Mobile-first approach supporting all devices
- **Scroll Animations**: GSAP-powered scroll-triggered animations
- **Interactive Elements**: 3D hotspots, zoom functionality, and touch gestures
- **Performance Optimized**: Lazy loading, fallbacks, and mobile optimizations
- **Accessibility**: WCAG 2.1 compliant with screen reader support

## 📁 File Structure


## 🛠️ Setup Instructions

### 1. Quick Start

1. **Clone/Download** the project files
2. **Add Product Image**: Place your Continental GT 650 image as `assets/images/continental-gt-650.png`
3. **Open in Browser**: Simply open `index.html` in a modern web browser
4. **Local Server** (recommended): Use a local server for best performance:


### 2. Customization

#### Product Configuration
Edit `js/config.js` to customize:
- Product name and details
- Specifications
- Features
- Images
- Hotspot information

#### Styling
Modify `styles/main.css` for:
- Color scheme (CSS variables in `:root`)
- Layout adjustments
- Animation timings
- Responsive breakpoints

#### Performance Settings
Adjust `performanceConfig` in `js/config.js`:

### 3. Browser Requirements

#### Recommended Browsers
- **Chrome 60+**
- **Firefox 55+**
- **Safari 12+**
- **Edge 79+**

#### Required Features
- CSS Grid support
- ES6+ JavaScript
- WebGL (for 3D effects)
- Intersection Observer API

#### Fallbacks
- CSS-only animations for unsupported browsers
- Graceful degradation for disabled JavaScript
- Alternative layouts for older mobile devices

## 🎨 Customization Guide

### Adding New Sections

1. **HTML Structure**:
