import { useParams, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { useDishes } from '../hooks/useDishes'
import './Ingredient.css'

function Ingredient() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getDishById } = useDishes()
  
  const dish = getDishById(id)

  if (!dish) {
    return (
      <div className="ingredient-page">
        <Header title="Ingredient list" showBackButton />
        <div className="error-message">
          <p>Dish not found</p>
          <button onClick={() => navigate('/')}>Go back to menu</button>
        </div>
      </div>
    )
  }


  const ingredients = [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onions', quantity: '2 medium' },
    { name: 'Tomatoes', quantity: '3 medium' },
    { name: 'Capsicum', quantity: '1 large' },
    { name: 'Ginger Garlic Paste', quantity: '1 tbsp' },
    { name: 'Red Chili Powder', quantity: '1 tsp' },
    { name: 'Turmeric Powder', quantity: '1/2 tsp' },
    { name: 'Coriander Powder', quantity: '1 tsp' },
    { name: 'Garam Masala', quantity: '1/2 tsp' },
    { name: 'Oil', quantity: '2 tbsp' },
    { name: 'Salt', quantity: 'to taste' },
    { name: 'Fresh Coriander', quantity: '2 tbsp' }
  ]

  return (
    <div className="ingredient-page">
      <Header title="Ingredient list" showBackButton />
      
      <div className="ingredient-content">
        <div className="dish-image-container">
          <div className="dish-image-large">
            {dish?.category?.image ? (
              <img src={dish?.category?.image} alt={dish.name} />
            ) : (
              <div className="dish-placeholder-large" />
            )}
          </div>
        </div>

        <div className="dish-info-section">
          <div className="dish-header">
            <div className="dish-title-section">
              <h2 className="dish-title">{dish.name}</h2>
              
            </div>
          </div>

          <div className="dish-details">
            <p className="dish-description-full">
              {dish.description} {dish.description} {dish.description}
            </p>
            
            <div className="dish-meta">
              <div className="dish-icon-section">
                <img 
                  src="/ingredient.svg" 
                  alt="ingredient" 
                  onError={(e) => {
                    console.log('Image failed to load:', e.target.src);
                    e.target.style.display = 'none';
                  }}
                  onLoad={() => console.log('Image loaded successfully')}
                />
                <button className="ingredient-button-active">
                  Ingredient
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="ingredients-section">
          <div className="ingredients-header">
            <h3 className="ingredients-title">Ingredients</h3>
            <span className="serving-info">For 2 people</span>
          </div>
          
          <div className="ingredients-divider" />
          
          <div className="ingredients-list">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="ingredient-item">
                <span className="ingredient-name">{ingredient.name}</span>
                <span className="ingredient-quantity">{ingredient.quantity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Ingredient
