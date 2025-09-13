import { createContext, useContext, useReducer, useEffect } from 'react'
import dishesData from '../data/dishes.json'

const DishContext = createContext()

const initialState = {
  dishes: [],
  selectedDishes: [],
  selectedCategory: 'MAIN COURSE',
  searchTerm: '',
  isVegSelected: true,
  isNonVegSelected: true,
  loading: false
}

function dishReducer(state, action) {
  switch (action.type) {
    case 'SET_DISHES':
      return { ...state, dishes: action.payload }
    
    case 'ADD_DISH':
      return {
        ...state,
        selectedDishes: [...state.selectedDishes, action.payload]
      }
    
    case 'REMOVE_DISH':
      return {
        ...state,
        selectedDishes: state.selectedDishes.filter(dish => dish.id !== action.payload)
      }
    
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload }
    
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload }
    
    case 'SET_VEG_FILTER':
      return { ...state, isVegSelected: action.payload }
    
    case 'SET_NON_VEG_FILTER':
      return { ...state, isNonVegSelected: action.payload }
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    
    default:
      return state
  }
}

export function DishProvider({ children }) {
  const [state, dispatch] = useReducer(dishReducer, initialState)

  useEffect(() => {
    dispatch({ type: 'SET_DISHES', payload: dishesData })
  }, [])

  const addDish = (dish) => {
    dispatch({ type: 'ADD_DISH', payload: dish })
  }

  const removeDish = (dishId) => {
    dispatch({ type: 'REMOVE_DISH', payload: dishId })
  }

  const setCategory = (category) => {
    dispatch({ type: 'SET_CATEGORY', payload: category })
  }

  const setSearch = (searchTerm) => {
    dispatch({ type: 'SET_SEARCH', payload: searchTerm })
  }

  const setVegFilter = (isSelected) => {
    dispatch({ type: 'SET_VEG_FILTER', payload: isSelected })
  }

  const setNonVegFilter = (isSelected) => {
    dispatch({ type: 'SET_NON_VEG_FILTER', payload: isSelected })
  }

  const getFilteredDishes = () => {
    let filtered = state.dishes

    filtered = filtered.filter(dish => dish.mealType === state.selectedCategory)

    if (state.searchTerm) {
      filtered = filtered.filter(dish => 
        dish.name.toLowerCase().includes(state.searchTerm.toLowerCase())
      )
    }

    if (!state.isVegSelected || !state.isNonVegSelected) {
      filtered = filtered.filter(dish => {
        if (state.isVegSelected && dish.type === 'VEG') return true
        if (state.isNonVegSelected && dish.type === 'NON_VEG') return true
        return false
      })
    }

    return filtered
  }

  const getSelectedCount = (category) => {
    return state.selectedDishes.filter(dish => dish.mealType === category).length
  }

  const getTotalDishCount = (category) => {
    return state.dishes.filter(dish => dish.mealType === category).length
  }

  const isDishSelected = (dishId) => {
    return state.selectedDishes.some(dish => dish.id === dishId)
  }

  const getDishById = (dishId) => {
    return state.dishes.find(dish => dish.id === parseInt(dishId))
  }

  const value = {
    ...state,
    addDish,
    removeDish,
    setCategory,
    setSearch,
    setVegFilter,
    setNonVegFilter,
    getFilteredDishes,
    getSelectedCount,
    getTotalDishCount,
    isDishSelected,
    getDishById
  }

  return (
    <DishContext.Provider value={value}>
      {children}
    </DishContext.Provider>
  )
}

export function useDishes() {
  const context = useContext(DishContext)
  if (!context) {
    throw new Error('useDishes must be used within a DishProvider')
  }
  return context
}
