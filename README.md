# CryptoPulse - Base Mini App

A real-time crypto market monitoring and alert application designed for Base Wallet MiniApps and Farcaster users.

## Features

- **Real-time Price Alerts**: Set custom alerts for significant price movements
- **Short-term Trend Indicators**: AI-driven indicators for market trends
- **Curated Sentiment Snapshot**: Aggregated market sentiment analysis
- **Base Wallet Integration**: Seamless integration with Base ecosystem
- **Mobile-First Design**: Optimized for mobile and MiniApp experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit)
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for data visualization
- **APIs**: CoinGecko for crypto data, OpenAI for sentiment analysis
- **Database**: Supabase (for production)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your API keys:
   ```bash
   cp .env.local .env.local
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and design system
├── components/            # Reusable UI components
│   ├── StatCard.tsx       # Metric display cards
│   ├── AlertConfigurator.tsx  # Alert creation interface
│   ├── AlertsList.tsx     # Active alerts management
│   ├── CryptoChart.tsx    # Market data visualization
│   ├── TrendIndicators.tsx    # Trend analysis display
│   └── MiniAppFrame.tsx   # Main app container
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Helper functions
│   └── api.ts             # API integration functions
└── public/                # Static assets
```

## Key Components

### StatCard
Displays key metrics with trend indicators and loading states.

### AlertConfigurator
Interface for creating price change and sentiment alerts.

### TrendIndicators
Shows AI-driven trend analysis with confidence scores.

### CryptoChart
Interactive chart displaying market data and volume.

## API Integration

- **CoinGecko API**: Real-time cryptocurrency prices and market data
- **OpenAI API**: Sentiment analysis of market data
- **Base RPC**: Blockchain integration for future features
- **Supabase**: User data and alert storage

## Design System

The app uses a custom design system with:
- **Colors**: Purple/blue gradient theme with accent colors
- **Typography**: Inter font with semantic sizing
- **Spacing**: Consistent 8px grid system
- **Components**: Glass morphism effects and smooth animations

## Deployment

The app is optimized for deployment on Vercel or similar platforms:

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
