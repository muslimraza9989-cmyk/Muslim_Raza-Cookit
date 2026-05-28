import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'

const mockRecipe = {
  _id: '1',
  title: 'Test Recipe',
  ingredients: ['ingredient 1', 'ingredient 2'],
  cuisine: 'Italian',
  imageURL: 'https://example.com/image.jpg'
}

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('RecipeCard', () => {
  it('renders recipe card with title and ingredients', () => {
    renderWithRouter(<RecipeCard recipe={mockRecipe} />)
    
    expect(screen.getByText('Test Recipe')).toBeInTheDocument()
    expect(screen.getByText('Italian')).toBeInTheDocument()
    expect(screen.getByText('ingredient 1, ingredient 2')).toBeInTheDocument()
    expect(screen.getByText('View Recipe')).toBeInTheDocument()
  })

  it('renders without image when imageURL is not provided', () => {
    const recipeWithoutImage = { ...mockRecipe, imageURL: null }
    renderWithRouter(<RecipeCard recipe={recipeWithoutImage} />)
    
    expect(screen.getByText('No image')).toBeInTheDocument()
  })
})
