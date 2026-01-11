# Trippy Mobile

A React Native mobile app built with Expo SDK 54, featuring a beautiful login/registration flow with OTP verification.

## Tech Stack

- **Expo SDK 54** - Latest Expo development platform
- **React Native** - Cross-platform mobile development
- **TypeScript** - Type-safe development
- **NativeWind** - TailwindCSS for React Native
- **React Navigation** - Native navigation solution
- **React Native SVG** - SVG support for icons
- **Expo Google Fonts** - Custom fonts (Poppins, Inter, Mochiy Pop One, Nunito Sans)

## Features

- 📱 Phone number input with Indian flag
- 🔐 OTP verification modal
- 📝 Registration and Login flows
- 🎠 Testimonial carousel
- 🎨 Custom Trippy brand colors and styling
- 📐 Responsive design for all screen sizes

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

### Installation

```bash
# Navigate to the project directory
cd trippy-mobile

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

## Project Structure

```
trippy-mobile/
├── App.tsx                    # Main app entry with font loading and navigation
├── global.css                 # TailwindCSS global styles
├── tailwind.config.js         # Tailwind configuration with custom colors
├── metro.config.js            # Metro bundler config for NativeWind
├── babel.config.js            # Babel config for NativeWind
├── src/
│   ├── components/
│   │   ├── OtpModal.tsx       # OTP verification modal
│   │   ├── SvgIcons.tsx       # All SVG icons
│   │   └── TestimonialCarousel.tsx  # Testimonial carousel
│   ├── screens/
│   │   ├── HomeScreen.tsx     # Main login/register screen
│   │   └── NotFoundScreen.tsx # 404 screen
│   └── types/
│       └── navigation.ts      # Navigation type definitions
└── assets/                    # App icons and splash screen
```

## Customization

### Colors

Custom Trippy colors are defined in `tailwind.config.js`:

- `trippy-cream` - Background color (#FBF6E9)
- `trippy-green` - Primary brand color (#2E8B57)
- `trippy-peach` - Testimonial card color (#FFDAB9)
- `trippy-pink` - Testimonial card color (#FFB6C1)
- `trippy-blue` - Testimonial card color (#A9B4E5)

### Fonts

- **Poppins** - Primary UI font
- **Mochiy Pop One** - Logo and headings
- **Inter** - Testimonial text
- **Nunito Sans** - Input labels and buttons

## Building for Production

```bash
# Create a production build
npx expo build:android
npx expo build:ios

# Or use EAS Build
npx eas build --platform android
npx eas build --platform ios
```

## License

Private - All rights reserved.

