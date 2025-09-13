import { useDishes } from '../hooks/useDishes'
import './TabNavigation.css'

function TabNavigation() {
  const { selectedCategory, setCategory, getTotalDishCount } = useDishes()

  const categories = [
    { id: 'STARTER', name: 'Starter' },
    { id: 'MAIN COURSE', name: 'Main Course' },
    { id: 'DESSERT', name: 'Dessert' },
    { id: 'SIDES', name: 'Sides' }
  ]

  return (
    <div className="tab-navigation">
      {categories.map(category => (
        <button
          key={category.id}
          className={`tab-button ${selectedCategory === category.id ? 'active' : ''}`}
          onClick={() => setCategory(category.id)}
        >
          {category.name} ({getTotalDishCount(category.id)})
        </button>
      ))}
    </div>
  )
}

export default TabNavigation
