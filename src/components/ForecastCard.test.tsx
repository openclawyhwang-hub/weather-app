import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ForecastCard } from './ForecastCard'
import type { ForecastDay } from '../types/weather'

describe('ForecastCard', () => {
  const mockForecastDay: ForecastDay = {
    date: '4/18 週六',
    maxTemp: 27,
    minTemp: 22,
    condition: '雷雨',
  }

  it('應該渲染日期', () => {
    render(<ForecastCard day={mockForecastDay} />)
    expect(screen.getByText('4/18 週六')).toBeInTheDocument()
  })

  it('應該渲染最高溫度', () => {
    render(<ForecastCard day={mockForecastDay} />)
    expect(screen.getByText('27°')).toBeInTheDocument()
  })

  it('應該渲染最低溫度', () => {
    render(<ForecastCard day={mockForecastDay} />)
    expect(screen.getByText('最低 22°')).toBeInTheDocument()
  })

  it('應該渲染天氣狀況', () => {
    render(<ForecastCard day={mockForecastDay} />)
    expect(screen.getByText('雷雨')).toBeInTheDocument()
  })
})
