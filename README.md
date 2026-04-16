# Emergency Response Optimization Dashboard

A cutting-edge AI-powered emergency response routing and optimization system designed for rapid medical response coordination. This project is a college final year submission featuring a futuristic cyberpunk interface with advanced tactical routing capabilities.

## 🚀 Features

### 1. Multi-Factor Authentication (MFA)
- **Unit ID Verification**: 4-6 alphanumeric characters
- **PIN Authentication**: 4-digit personal identification
- **6-Digit MFA Code**: Additional security layer
- **Personnel Initialization**: Role, asset class, and vehicle type selection

### 2. Dynamic Emergency Response Dashboard
- **Survival Buffer Countdown**: 60-minute golden hour timer
- **Protocol Selection**: Trauma, Cardiac, Accident, General, Pediatric, Stroke
- **Real-time Mission Tracking**: Active mission status
- **Personnel Information Display**: Unit info and device status

### 3. Intelligent Facility Selection
- **Dynamic Hospital Listings**: Based on protocol type
- **Capacity Monitoring**: Real-time bed availability with color-coded status
- **Hospital Ratings**: Star rating system
- **Distance & ETA**: Calculated in real-time

### 4. AI-Powered Routing Engine
- **Three Route Options**: Alpha, Beta, Gamma
- **Route Metrics**: ETA, distance, complexity, signal overrides
- **Intelligent Recommendations**: AI suggests optimal route

### 5. Supreme Map Comparison Feature ⭐
- **Google Maps vs Mapbox GL**: Side-by-side comparison
- **Real-time ETA Comparison**: Different times for each provider
- **Feature Comparison Table**: Detailed provider features
- **User Selection Interface**: Choose preferred navigation service

### 6. Real-Time Mission Execution
- **Live Progress Tracking**: Visual execution percentage
- **Live Map Simulation**: Ambulance location animation
- **ETA Countdown**: Real-time remaining time
- **System Status Monitoring**: GPS, Network, Communication

### 7. Post-Mission Analytics
- **Survival Probability**: AI-calculated percentage
- **Golden Hour Preservation**: Minutes preserved analysis
- **Efficiency Grade**: A+ to D rating
- **Shareable Report**: Mission summary export

## 🎨 Design System

### Color Palette
- **Primary Cyan**: `#00f2ff` (Neon Cyan)
- **Primary Blue**: `#0080ff` (Deep Blue)
- **Accent Amber**: `#fbbf24` (Warm Amber)
- **Background Dark**: `#050a0e` (Dark Navy)

## 📚 Technology Stack

- **Framework**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Node.js**: v20.11.0+

## 🚀 Quick Start

### Installation
```bash
cd c:\Users\User\Desktop\AutoPilot
npm install
```

### Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 🔐 Demo Credentials

Any values in the correct format work:
- Unit ID: 4-6 alphanumeric (e.g., `UNIT01`)
- PIN: 4 digits (e.g., `1234`)
- MFA Code: 6 digits (e.g., `123456`)
- Name: Any text
- Other fields: Select from dropdowns

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── Auth/              # Authentication flow
│   ├── Dashboard/         # Main dashboard
│   ├── Maps/              # Map comparison
│   ├── Mission/           # Mission execution
│   └── Analytics/         # Analytics display
└── lib/                   # Utilities and state
    ├── types/            # TypeScript types
    ├── store/            # Zustand store
    └── utils/            # Helper functions
```

## 🎮 Usage

1. **Login**: Enter credentials (any valid format)
2. **Select Protocol**: Choose emergency type
3. **Select Hospital**: Pick from available facilities
4. **Compare Maps**: View Google Maps vs Mapbox options
5. **Execute Mission**: Start real-time simulation
6. **View Analytics**: Review post-mission report

## ✨ Key Features Highlighted

- ✅ Advanced MFA system with 3-step verification
- ✅ Survival Buffer with 60-minute golden hour countdown
- ✅ Dynamic hospital selection with capacity monitoring
- ✅ AI tactical routing engine with 3 route options
- ✅ **Google Maps vs Mapbox comparison with ETA differences**
- ✅ Real-time mission execution tracker
- ✅ Post-mission analytics with efficiency grades
- ✅ Cyberpunk aesthetic with smooth animations
- ✅ Fully responsive design
- ✅ Mock AI recommendations

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
