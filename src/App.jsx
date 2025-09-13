import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Menu from './pages/Menu'
import ViewMore from './pages/ViewMore'
import Ingredient from './pages/Ingredient'
import { DishProvider } from './hooks/useDishes'
import './App.css'

function App() {
  return (
    <DishProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Menu />} />
            <Route path="/view-more" element={<ViewMore />} />
            <Route path="/ingredient/:id" element={<Ingredient />} />
          </Routes>
        </div>
      </Router>
    </DishProvider>
  )
}

export default App
