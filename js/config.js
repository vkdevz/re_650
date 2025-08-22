// Product Configuration
const productConfig = {
  name: "Continental GT 650",
  brand: "Royal Enfield",
  tagline: "Pure Café Racer DNA",
  description: "Born from the spirit of the swinging sixties, the Continental GT 650 embodies the essence of café racer culture with modern engineering excellence.",
  
  images: {
    main: "assets/images/continental-gt-650.png",
    gallery: [
      "assets/images/continental-gt-650.png",
      "assets/images/continental-gt-650.png",
      "assets/images/continental-gt-650.png"
    ]
  },
  
  features: [
    {
      icon: "🏍️",
      title: "649cc Twin Engine",
      description: "Parallel twin cylinder engine delivering smooth power",
      details: {
        title: "Engine Specifications",
        specs: [
          "Max Power: 47 bhp @ 7250 rpm",
          "Max Torque: 52 Nm @ 5250 rpm",
          "Air/Oil Cooled",
          "SOHC, 4 Valves per Cylinder"
        ]
      }
    },
    {
      icon: "⚡",
      title: "Premium Suspension",
      description: "41mm front forks with twin shock absorbers",
      details: {
        title: "Suspension Details",
        specs: [
          "Front: 41mm telescopic forks",
          "Rear: Twin gas-charged shocks",
          "Adjustable preload",
          "Superior road handling"
        ]
      }
    },
    {
      icon: "🎯",
      title: "Café Racer Design",
      description: "Authentic 1960s café racer aesthetics",
      details: {
        title: "Design Elements",
        specs: [
          "Classic peanut fuel tank",
          "Clip-on handlebars",
          "Single seat configuration",
          "Chrome finish details"
        ]
      }
    },
    {
      icon: "🛡️",
      title: "Advanced Braking",
      description: "Dual-channel ABS with disc brakes",
      details: {
        title: "Braking System",
        specs: [
          "Front: 320mm disc brake",
          "Rear: 240mm disc brake",
          "Dual-channel ABS",
          "ByBre calipers"
        ]
      }
    }
  ],
  
  specifications: {
    "Engine & Performance": {
      "Engine": "649cc, Parallel Twin",
      "Max Power": "47 bhp @ 7250 rpm",
      "Max Torque": "52 Nm @ 5250 rpm",
      "Top Speed": "160+ km/h"
    },
    "Dimensions & Weight": {
      "Length": "2122 mm",
      "Width": "789 mm",
      "Height": "1057 mm",
      "Kerb Weight": "198 kg"
    },
    "Fuel & Mileage": {
      "Fuel Tank": "12.5 Liters",
      "Mileage": "25-28 km/l",
      "Range": "312-350 km",
      "Fuel Type": "Petrol"
    }
  },
  
  hotspots: [
    {
      id: "engine",
      title: "649cc Parallel Twin Engine",
      description: "Smooth and powerful twin-cylinder engine with modern fuel injection technology.",
      position: { top: "45%", left: "35%" }
    },
    {
      id: "tank",
      title: "Classic Peanut Tank Design",
      description: "Iconic fuel tank shape that defines the café racer aesthetic.",
      position: { top: "25%", left: "50%" }
    },
    {
      id: "exhaust",
      title: "Twin Exhaust System",
      description: "Dual exhaust pipes delivering that distinctive Royal Enfield sound.",
      position: { top: "65%", right: "25%" }
    }
  ],
  
  socialProof: {
    owners: 50000,
    satisfaction: 98,
    serviceCenters: 500
  }
};

// Animation Configuration
const animationConfig = {
  duration: {
    fast: 300,
    medium: 600,
    slow: 1000
  },
  easing: {
    ease: "cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    elastic: "cubic-bezier(0.175, 0.885, 0.32, 1.275)"
  },
  delays: {
    stagger: 100,
    section: 200
  }
};

// Performance Configuration
const performanceConfig = {
  lazyLoading: true,
  preloadImages: true,
  webglFallback: true,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  devicePixelRatio: window.devicePixelRatio || 1,
  isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
  isTouch: 'ontouchstart' in window
};

// Export configurations
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { productConfig, animationConfig, performanceConfig };
}
