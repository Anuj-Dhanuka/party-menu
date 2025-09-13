import { useDishes } from '../hooks/useDishes'
import './VegNonVegToggle.css'

function VegNonVegToggle() {
  const { isVegSelected, isNonVegSelected, setVegFilter, setNonVegFilter } = useDishes()

  return (
    <div className="veg-nonveg-toggle">
      <div className="toggle-item">
        <span className="toggle-label">VEG</span>
        <button 
          className={`toggle-switch veg ${isVegSelected ? 'active' : ''}`}
          onClick={() => setVegFilter(!isVegSelected)}
        >
          <div className={`toggle-circle ${isVegSelected ? 'active' : ''}`} />
        </button>
      </div>
      
      <div className="toggle-item">
        <span className="toggle-label">NON VEG</span>
        <button 
          className={`toggle-switch nonveg ${isNonVegSelected ? 'active' : ''}`}
          onClick={() => setNonVegFilter(!isNonVegSelected)}
        >
          <div className={`toggle-circle ${isNonVegSelected ? 'active' : ''}`} />
        </button>
      </div>
    </div>
  )
}

export default VegNonVegToggle
