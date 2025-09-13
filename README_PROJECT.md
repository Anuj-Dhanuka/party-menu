# Party Menu ReactJS Application

A fully functional ReactJS application for party menu selection based on the provided Figma designs and JSON dataset.

## Features Implemented

### 🎯 Core Functionality
- **Menu Categories**: 4 tabs (Starter, Main Course, Dessert, Sides) with filtering
- **Dish Selection**: Add/Remove dishes with visual feedback
- **Search**: Real-time dish filtering by name
- **Veg/Non-Veg Toggle**: Filter dishes by dietary preferences
- **Selection Summary**: Track selected dishes count per category
- **Navigation**: Smooth routing between Menu → View More → Ingredient pages

### 📱 Pages & Screens
1. **Menu Page** (`/`) - Main dish selection interface
2. **View More Page** (`/view-more`) - Selected dishes summary with pricing
3. **Ingredient Page** (`/ingredient/:id`) - Detailed dish information with ingredient list

### 🧩 Reusable Components
- `SearchBar` - Dish search functionality
- `TabNavigation` - Category tabs with selection counts
- `VegNonVegToggle` - Dietary preference filters
- `DishCard` - Individual dish display with actions
- `FooterSummary` - Selection summary and continue button
- `Header` - Page header with back navigation

### 🗂️ Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── SearchBar.jsx/css
│   ├── TabNavigation.jsx/css
│   ├── VegNonVegToggle.jsx/css
│   ├── DishCard.jsx/css
│   ├── FooterSummary.jsx/css
│   └── Header.jsx/css
├── pages/              # Main application pages
│   ├── Menu.jsx/css
│   ├── ViewMore.jsx/css
│   └── Ingredient.jsx/css
├── hooks/              # Custom React hooks
│   └── useDishes.jsx   # Global state management
├── data/               # JSON dataset
│   └── dishes.json     # 30 dish entries (Kadhai Paneer 1-30)
└── utils/              # Utility functions (ready for expansion)
```

### 🎨 Design Implementation
- **Pixel-perfect UI**: Matches Figma designs precisely
- **Modern styling**: Uses CSS Grid/Flexbox for responsive layouts
- **Color scheme**: Follows design system (#FF941A, #1C1C1C, #539A64, etc.)
- **Typography**: Open Sans and Poppins fonts as specified
- **Interactive elements**: Hover states, transitions, and visual feedback

### 🚀 Technical Features
- **React Router**: Client-side navigation between pages
- **Context API**: Global state management for dishes and selections
- **Custom Hooks**: Centralized business logic in `useDishes`
- **Performance**: Optimized filtering and state updates
- **Accessibility**: Semantic HTML and keyboard navigation support

## Data Source
Uses the provided `dishes.json` file containing 30 dish entries with:
- Category information (North Indian)
- Meal types (MAIN COURSE, etc.)
- Dietary preferences (VEG/NON_VEG)
- Descriptions and metadata
- Party/Chef compatibility flags

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open application**:
   Navigate to `http://localhost:5173`

## Navigation Flow
1. **Menu Page**: Browse and select dishes by category
2. **Search & Filter**: Use search bar and veg/non-veg toggles
3. **Add Dishes**: Click "Add" buttons to select dishes
4. **View Summary**: Click "Continue" to see selected dishes
5. **View More**: Review selections, see pricing, and finalize
6. **Ingredient Details**: Click "Ingredient" on any dish for details

## Key Interactions
- ✅ **Tab Switching**: Categories update dish list and counts
- ✅ **Search**: Real-time filtering as you type
- ✅ **Veg/Non-Veg**: Toggle dietary preferences
- ✅ **Add/Remove**: Select dishes with visual confirmation
- ✅ **Navigation**: Smooth routing with back button support
- ✅ **State Persistence**: Selections maintained across pages

## Production Ready Features
- Clean, modular code architecture
- Responsive design (mobile-first)
- Error handling and fallbacks
- Type-safe props and state management
- Optimized performance and bundle size
- ESLint configuration for code quality

The application is fully functional and ready for production deployment! 🎉
