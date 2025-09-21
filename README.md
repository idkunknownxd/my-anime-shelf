# MyAnimeShelf 📚

A modern, beautiful anime tracker built with React. Organize your anime collection with intuitive drag-and-drop functionality across three lists: Available Anime, Watchlist, and Watched.

![MyAnimeShelf Screenshot](https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200&h=600&fit=crop&crop=top)

## ✨ Features

- **🎯 Drag & Drop Interface**: Smooth drag-and-drop between columns with keyboard accessibility
- **🎬 Animated Background**: Beautiful Lake Sunset video background (toggleable)
- **🔍 Smart Search**: Search by anime title or genre with real-time filtering  
- **📊 Multiple Sort Options**: Sort by popularity, alphabetical, or year
- **💾 Local Storage**: All data persists in your browser - no account needed
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI**: Beautiful glassmorphism design with Tailwind CSS
- **⚡ Performance**: Optimized with lazy loading images and smooth animations
- **♿ Accessibility**: Full keyboard navigation and screen reader support
- **📤 Export/Import**: Backup and restore your anime lists as JSON

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/my-anime-shelf.git
   cd my-anime-shelf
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
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview  # Preview the build locally
```

## 📖 How to Use

### Basic Operations
- **Drag & Drop**: Click and drag the grip handle (⋮) on the left of any anime card
- **Quick Actions**: Hover over cards to see action buttons (⏰ Watchlist, ✅ Watched, 👁️ Available)
- **Search**: Use the search bar to find anime by title or genre
- **Sort**: Change sorting between Popularity, A-Z, or Year
- **Undo**: Recent moves can be undone within 5 seconds

### Keyboard Navigation
- **Tab**: Navigate between elements
- **Enter**: Activate focused element
- **Arrow Keys**: Reorder items within lists (when focused)
- **Escape**: Close modals or cancel operations

### Mobile Usage
- **Tab Navigation**: Switch between Available/Watchlist/Watched using top tabs
- **Touch Gestures**: Drag cards between sections
- **Responsive Layout**: Automatically adapts to screen size

## 🛠️ Customization

### Changing the Anime Dataset

Edit `src/data/animeList.js` to modify the anime collection:

```javascript
export const animeList = [
  {
    id: 'unique-slug',
    title: 'Anime Title',
    year: 2023,
    genres: ['Action', 'Adventure'],
    image: 'https://example.com/poster.jpg' // or null for placeholder
  },
  // ... more anime
];
```

### Adding New Anime Images

If you want to add real poster images:

1. **Using AniList API** (CORS-enabled):
   ```javascript
   const fetchPoster = async (title) => {
     const query = `
       query ($search: String) {
         Media (search: $search, type: ANIME) {
           coverImage {
             large
           }
         }
       }
     `;
     // Implementation details in comments
   };
   ```

2. **Using MyAnimeList URLs** (recommended):
   - Format: `https://cdn.myanimelist.net/images/anime/[id]/[hash].jpg`
   - These are already included in the default dataset

3. **Using Local Images**:
   - Place images in `public/images/anime/`
   - Reference as `/images/anime/one-piece.jpg`

### Styling Customization

The app uses Tailwind CSS. Key customization files:

- `tailwind.config.js` - Colors, fonts, animations
- `src/index.css` - Global styles and custom scrollbars
- Individual components - Modify className props

### Background Video

To change the background video:

1. Update the video source in `src/App.jsx`:
   ```jsx
   <source 
     src="your-video-url.mp4" 
     type="video/mp4" 
   />
   ```

2. Ensure the video is:
   - Web-optimized (H.264 codec)
   - Reasonable file size (< 10MB recommended)
   - Appropriate aspect ratio (16:9 preferred)

## 📁 Project Structure

```
my-anime-shelf/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AnimeCard.jsx      # Individual anime card
│   │   ├── Board.jsx          # Three-column layout
│   │   ├── Column.jsx         # Individual column
│   │   ├── EmptyState.jsx     # Empty list placeholder
│   │   ├── Filters.jsx        # Sort controls
│   │   ├── SearchBar.jsx      # Search input
│   │   ├── Toast.jsx          # Notification system
│   │   └── TopBar.jsx         # Header with controls
│   ├── data/
│   │   └── animeList.js       # 100-anime dataset
│   ├── hooks/
│   │   └── useLocalStorage.js # LocalStorage hooks
│   ├── App.jsx                # Main app component
│   ├── LocalStorageService.js # Storage utilities
│   ├── index.css              # Global styles
│   └── main.jsx               # App entry point
├── package.json
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Deployment

### Netlify (Recommended)

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Connect your GitHub repo to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy!

### Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

### GitHub Pages (Automated)

**Option 1: Automatic Deployment with GitHub Actions**

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/my-anime-shelf.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repo → Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` (will be created automatically)
   - Click Save

3. **Automatic Deployment**:
   - The GitHub Action will automatically build and deploy on every push to `main`
   - Your site will be available at: `https://yourusername.github.io/my-anime-shelf/`

**Option 2: Manual Deployment**

1. **Install gh-pages**:
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json** (already configured):
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**:
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Source: Deploy from a branch  
   - Branch: `gh-pages`
   - Your site will be at: `https://yourusername.github.io/my-anime-shelf/`

### Manual Static Hosting

1. Run `npm run build`
2. Upload the `dist/` folder contents to any static hosting service
3. Ensure your server serves `index.html` for all routes

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Drag & Drop**: @dnd-kit
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Storage**: Browser LocalStorage
- **Deployment**: Static site (Netlify/Vercel compatible)

### LocalStorage Schema

Data is stored under `myAnimeShelf_v1`:

```javascript
{
  version: "1.0.0",
  animes: [...],      // Available anime
  watchlist: [...],   // Want to watch
  watched: [...],     // Already watched
  lastUpdated: "2023-12-01T10:00:00.000Z"
}
```

Settings stored under `myAnimeShelf_settings`:

```javascript
{
  backgroundVideoEnabled: true,
  compactMode: false,
  sortBy: "popularity"
}
```

### Migration Support

The app includes migration logic for future schema changes. When updating the schema:

1. Increment `STORAGE_VERSION` in `LocalStorageService.js`
2. Add migration logic in the `migrateData()` function
3. Test with existing user data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Feature Ideas

- **Ratings System**: Add 1-5 star ratings
- **Categories**: Custom user-defined categories
- **Statistics**: Viewing time, completion rates
- **Social Features**: Share lists, recommendations
- **API Integration**: Real-time anime data from AniList/MAL
- **Advanced Search**: Filter by studio, year range, rating
- **Themes**: Multiple color schemes

## 🐛 Troubleshooting

### Images Not Loading
- Check browser console for CORS errors
- Verify image URLs are accessible
- Images will fallback to colorful placeholders

### Data Not Persisting
- Ensure localStorage is enabled in browser
- Check browser storage limits (usually 5-10MB)
- Try clearing browser data and refreshing

### Performance Issues
- The app handles 100+ anime efficiently
- If experiencing lag, try compact mode
- Disable background video on low-end devices

### Video Not Playing
- Ensure browser supports HTML5 video
- Check internet connection
- Video will fallback to gradient background

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Anime data compiled from popular community rankings
- Poster images courtesy of MyAnimeList
- Background video from Pixabay
- Icons by Lucide
- Built with love for the anime community ❤️

---

**Happy anime tracking! 🎌**

For support or feature requests, please open an issue on GitHub.