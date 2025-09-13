import { useNavigate } from 'react-router-dom'
import { useDishes } from '../hooks/useDishes'
import './SearchBar.css'

function SearchBar({ showBackButton = false }) {
  const navigate = useNavigate()
  const { searchTerm, setSearch } = useDishes()

  const handleBackClick = () => {
    navigate(-1)
  }

  return (
    <div className="search-bar">
      <div className="search-input-container">
        {showBackButton ? (
          <button className="back-button" onClick={handleBackClick}>
            <img src="/left-arrow-icon.svg" alt="back" />
          </button>
        ) : (
          <img src="/left-arrow-icon.svg" alt="left-arrow" />
        )}
        <input
          type="text"
          placeholder="Search dish for your party......"
          value={searchTerm}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>
      <img src="/search-icon.svg" alt="search" />
    </div>
  )
}

export default SearchBar
