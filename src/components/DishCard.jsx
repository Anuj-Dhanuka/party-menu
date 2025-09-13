import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDishes } from '../hooks/useDishes'
import './DishCard.css'

function DishCard({ dish }) {
  const navigate = useNavigate()
  const { addDish, removeDish, isDishSelected } = useDishes()
  const [isExpanded, setIsExpanded] = useState(false)
  const isSelected = isDishSelected(dish.id)

  const handleAddRemove = () => {
    if (isSelected) {
      removeDish(dish.id)
    } else {
      addDish(dish)
    }
  }

  const handleIngredientClick = () => {
    navigate(`/ingredient/${dish.id}`)
  }

  const handleReadMore = () => {
    setIsExpanded(!isExpanded)
  }

  const getVegIndicatorClass = () => {
    return dish.type === 'VEG' ? 'veg-indicator' : 'nonveg-indicator'
  }

  const getDescription = () => {
    if (isExpanded) {
      return dish.description
    }
    return dish.description.length > 40 
      ? dish.description.substring(0, 40)
      : dish.description
  }

  return (
    <div className="dish-card">
      <div className="dish-info">
        <div className="dish-header">
          <h3 className="dish-name">{dish.name}</h3>
          <div className={`veg-indicator-container ${getVegIndicatorClass()}`}>
            <div className="veg-dot" />
          </div>
        </div>
        
        <p className="dish-description">
          {getDescription()}
          {dish.description.length > 40 && (
            <button className="read-more-button" onClick={handleReadMore}>
              {isExpanded ? ' Read less' : '... Read more'}
            </button>
          )}
        </p>
        
        <div className="dish-actions">
          <div className="dish-price">
            <span className="price-text">{dish.price} ₹</span>
          </div>
          <div className="dish-icon">
            {/* Dish illustration placeholder */}
            <img src="ingredient.svg" alt="ingredient" />
          </div>
          <button className="ingredient-button" onClick={handleIngredientClick}>
            Ingredient
          </button>
        </div>
      </div>
      
      <div className="dish-image-section">
        
        <div className="dish-image">
          {dish?.category?.image ? (
            <img src={dish?.category?.image} alt={dish.name} />
          ) : (
            <div className="dish-placeholder" />
          )}
        </div>
        <button 
          className={`add-remove-button ${isSelected ? 'remove' : 'add'}`}
          onClick={handleAddRemove}
        >
          {isSelected ? 'Remove' : 'Add'}
          <div className="button-icon">
            {isSelected ? '-' : '+'}
          </div>
        </button>
      </div>
    </div>
  )
}

export default DishCard
