# -echo404studios.com

# Music Studio - YouTube Music Clone

A modern music streaming platform built with Next.js 14, featuring AI-generated music from Suno AI and integration with YouTube Music as a CMS/backend.

## 🎵 Features

- **6 Distinct Artists**: Each with unique musical styles and identities
- **AI-Generated Music**: Powered by Suno AI for unique compositions
- **YouTube Music Integration**: CMS/backend for content management
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **Real-time Player**: Advanced audio player with visualizations
- **Search & Discovery**: Find music by artist, genre, or mood
- **Studio Dashboard**: Manage releases and track performance

## 🚧 Planned Features

- **User Authentication**: Login/registration system for user accounts
- **Downloads**: Download songs for offline listening (requires authentication)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **State Management**: Zustand
- **Icons**: Lucide React
- **Audio**: Web Audio API
- **AI Integration**: Suno AI API
- **CMS**: YouTube Music API

## 🎨 Design System

### Color Palette (2025)
- **Electric Cyan**: `#00F5FF` - Primary accent
- **Deep Purple**: `#6B46C1` - Secondary accent
- **Neon Pink**: `#FF006E` - Call-to-action
- **Celestial Blue**: `#4CC9F0` - Highlights
- **Dark Background**: `#0F0F23` - Main background
- **Card Background**: `#1A1A2E` - Surface elements
- **Muted Purple**: `#9D4EDD` - Borders and subtle elements
- **Warm Gray**: `#6C7293` - Text and muted content

### Typography
- **Headers**: Inter + Nunito Sans
- **Body**: System UI
- **Code**: JetBrains Mono

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public routes
│   │   ├── artists/       # Artist pages
│   │   ├── catalog/       # Music catalog
│   │   ├── releases/      # Release pages
│   │   └── about/         # About studio
│   ├── api/               # API routes
│   │   ├── artists/       # Artist data
│   │   ├── releases/      # Release data
│   │   ├── search/        # Search functionality
│   │   ├── studio/        # Studio overview
│   │   ├── suno/         # Suno AI integration
│   │   └── sync/         # YouTube sync
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── artists/          # Artist-related components
│   ├── layout/           # Layout components
│   ├── player/           # Audio player components
│   ├── studio/           # Studio management
│   ├── suno/            # Suno AI components
│   └── ui/              # Reusable UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and configurations
├── types/               # TypeScript type definitions
└── styles/              # Additional styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- YouTube Music API key
- Suno AI API key (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ echo404studios.com.git
   cd  echo404studios.com
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your API keys:
   ```env
   YOUTUBE_API_KEY=your_youtube_api_key_here
   YOUTUBE_CHANNEL_IDS=channel_id_1,channel_id_2,channel_id_3
   SUNO_API_KEY=your_suno_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎵 Studio Artists

The platform features 6 distinct artists, each with their own musical identity:

1. **NeonVibe** - Retro-futuristic synthwave
2. **LoFi Dreams** - Chill lo-fi beats
3. **Cosmic Ambient** - Spacey ambient soundscapes
4. **Dark Pulse** - Industrial techno
5. **Melodic Waves** - Progressive electronic
6. **Cinematic Scores** - Epic orchestral compositions

## 🔧 Configuration

### YouTube Music API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable YouTube Data API v3
4. Create credentials (API Key)
5. Add your API key to `.env.local`

### Suno AI Integration

1. Sign up at [Suno AI](https://suno.ai)
2. Get your API key
3. Add to `.env.local`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Adding New Artists

1. Update `src/lib/studio-config.ts`
2. Add artist data to the `STUDIO_ARTISTS` array
3. Create corresponding YouTube channel integration

### Styling

- Colors: Update `tailwind.config.ts`
- Typography: Modify `src/app/globals.css`
- Components: Edit individual component files

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy

### Other Platforms

- **Netlify**: Build command: `npm run build`
- **Railway**: Auto-detects Next.js
- **DigitalOcean App Platform**: Supports Next.js

### Environment Variables for Production

- `YOUTUBE_API_KEY` - Your YouTube API key
- `YOUTUBE_CHANNEL_IDS` - Comma-separated channel IDs
- `SUNO_API_KEY` - Your Suno AI API key
- `NEXT_PUBLIC_APP_URL` - Your production URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Suno AI](https://suno.ai) - AI music generation
- [YouTube Music](https://music.youtube.com/) - Content platform
- [Lucide](https://lucide.dev/) - Beautiful icons
