import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the app name as a heading Pinlayer', () => {
    render(<App />)
    const heading = screen.getByRole('heading', { name: 'PinLayer' })
    expect(heading).toBeInTheDocument()
  })
})
