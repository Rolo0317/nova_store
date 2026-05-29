import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import RatingStars from './RatingStars'

describe('RatingStars', () => {
  it('renders accessible label with average and count', () => {
    render(<RatingStars average={4.7} count={238} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('aria-label', '4.7 de 5 estrellas, 238 reseñas')
  })

  it('renders accessible label without count when not provided', () => {
    render(<RatingStars average={3.5} showCount={false} />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('aria-label', '3.5 de 5 estrellas')
  })

  it('shows the formatted average value', () => {
    render(<RatingStars average={4.0} count={100} />)
    expect(screen.getByText('4.0')).toBeInTheDocument()
  })

  it('shows formatted count', () => {
    render(<RatingStars average={4.5} count={1243} />)
    expect(screen.getByText('(1.243)')).toBeInTheDocument()
  })

  it('hides count when showCount is false', () => {
    render(<RatingStars average={4.5} count={100} showCount={false} />)
    expect(screen.queryByText('(100)')).not.toBeInTheDocument()
  })
})
