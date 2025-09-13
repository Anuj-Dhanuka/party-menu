import { useNavigate } from 'react-router-dom'
import { useDishes } from '../hooks/useDishes'
import './FooterSummary.css'

function FooterSummary() {
  const navigate = useNavigate()
  const { selectedDishes } = useDishes()
  
  const totalSelected = selectedDishes.length

  const handleContinue = () => {
    if (totalSelected > 0) {
      navigate('/view-more')
    }
  }

  return (
    <div className="footer-summary">
      <div className="summary-content">
        <div className="summary-info">
          <span className="total-text">Total Dish Selected {totalSelected}</span>
          <img src="right-arrow.svg" alt="right-arrow" />
        </div>
      </div>
      <div className="footer-bottom">
        <button 
          className={`continue-button ${totalSelected > 0 ? 'active' : 'disabled'}`}
          onClick={handleContinue}
          disabled={totalSelected === 0}
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default FooterSummary
