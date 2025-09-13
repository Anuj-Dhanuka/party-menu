import SearchBar from '../components/SearchBar'
import TabNavigation from '../components/TabNavigation'
import VegNonVegToggle from '../components/VegNonVegToggle'
import DishCard from '../components/DishCard'
import FooterSummary from '../components/FooterSummary'
import { useDishes } from '../hooks/useDishes'
import './Menu.css'

function Menu() {
  const { getFilteredDishes, selectedCategory, getSelectedCount } = useDishes()
  const filteredDishes = getFilteredDishes()
  const selectedCount = getSelectedCount(selectedCategory)

  const getCategoryDisplayName = (category) => {
    switch (category) {
      case 'MAIN COURSE': return 'Main Courses'
      case 'STARTER': return 'Starters'
      case 'DESSERT': return 'Desserts'
      case 'SIDES': return 'Sides'
      default: return category
    }
  }

  return (
    <div className="menu-page">
      
      <div className="menu-header">
        <SearchBar />
        <TabNavigation />
        
        <div className="category-header">
          <div className="category-info">
            <h2 className="category-title">
              {getCategoryDisplayName(selectedCategory)} ({selectedCount})
            </h2>
          </div>
          <VegNonVegToggle />
        </div>
      </div>

      <div className="menu-content">
        <div className="category-section">
          <div className="category-banner">
            <h3 className="cuisine-title">North Indian</h3>
            <img src="up-icon.svg" alt="up-icon" />
          </div>
          
          <div className="dishes-list">
            {filteredDishes.length > 0 ? (
              filteredDishes.map((dish, index) => (
                <div className='dish-card-container' key={dish.id}>
                  <DishCard dish={dish} />
                  {index < filteredDishes.length - 1 && <div className="dish-separator" />}
                </div>
              ))
            ) : (
              <div className="no-dishes">
                <p>No dishes found for the current filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <FooterSummary />
    </div>
  )
}

export default Menu
