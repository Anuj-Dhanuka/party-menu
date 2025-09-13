import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import DishCard from '../components/DishCard'
import { useDishes } from '../hooks/useDishes'
import './ViewMore.css'

function ViewMore() {
  const navigate = useNavigate()
  const { selectedDishes } = useDishes()
  
  const totalSelected = selectedDishes.length
  
  const totalPrice = selectedDishes.reduce((sum, dish) => sum + (dish.price || 0), 0)

  const handleFinalizeMenu = () => {
    alert(`Menu finalized with ${totalSelected} dishes!`)
    navigate('/')
  }

  return (
    <div className="view-more-page">
      <Header title="Your Cart" showBackButton={true} />

      <div className="view-more-content">
        <div className="category-section">
          <div className="dishes-list">
            {selectedDishes.length > 0 ? (
              selectedDishes.map((dish, index) => (
                <div key={dish.id} className="dish-card-container">
                  <DishCard dish={dish} />
                  {index < selectedDishes.length - 1 && <div className="dish-separator" />}
                </div>
              ))
            ) : (
              <div className="no-dishes">
                <p>No dishes selected yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="view-more-footer">
        <div className="summary-content">
          <div className="summary-info">
            <span className="total-text">Total Dish Selected {totalSelected}/10</span>
            <img src="/right-arrow.svg" alt="right-arrow" />
          </div>
        </div>
        <div className="footer-bottom">
          <div className="price-details">
            <div className="price-info">
              <span className="price">{totalPrice} ₹</span>
            </div>
            <div className="stats">
              <div className="stat">
                <span className="stat-number">{totalSelected}</span>
                <span className="stat-label">Dishes</span>
              </div>
              <div className="stat">
                <span className="stat-number">8</span>
                <span className="stat-label">People</span>
              </div>
            </div>
          </div>
          <button className="finalize-button" onClick={handleFinalizeMenu}>
            Finalise menu later
          </button>
        </div>
      </div>
    </div>
  )
}

export default ViewMore
