import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CurrentWeather } from './CurrentWeather'
import type { WeatherData } from '../types/weather'

describe('CurrentWeather', () => {
  const mockWeatherData: WeatherData = {
    temperature: 25,
    condition: '雷雨',
    humidity: 80,
    windSpeed: 8,
    city: '台北',
  }

  it('應該渲染城市名稱', () => {
    render(<CurrentWeather data={mockWeatherData} />)
    expect(screen.getByText('台北')).toBeInTheDocument()
  })

  it('應該渲染溫度', () => {
    render(<CurrentWeather data={mockWeatherData} />)
    expect(screen.getByText('25°')).toBeInTheDocument()
  })

  it('應該渲染天氣狀況', () => {
    render(<CurrentWeather data={mockWeatherData} />)
    expect(screen.getByText('雷雨')).toBeInTheDocument()
  })

  it('應該渲染濕度', () => {
    render(<CurrentWeather data={mockWeatherData} />)
    expect(screen.getByText('80%')).toBeInTheDocument()
  })

  it('應該渲染風速', () => {
    render(<CurrentWeather data={mockWeatherData} />)
    // 風速文字被分成 "8" 和 "km/h" (在 span 中)
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('km/h')).toBeInTheDocument()
  })
})
