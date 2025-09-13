import { useNavigate } from 'react-router-dom'
import './Header.css'

function Header({ title, showBackButton = false }) {
  const navigate = useNavigate()

  const handleBackClick = () => {
    navigate(-1)
  }

  return (
    <div className="header">
      {showBackButton && (
        <button className="back-button" onClick={handleBackClick}>
          <img src="/left-arrow-icon.svg" alt="left-arrow" />
        </button>
      )}
      <h1 className="header-title">{title}</h1>
    </div>
  )
}

export default Header
