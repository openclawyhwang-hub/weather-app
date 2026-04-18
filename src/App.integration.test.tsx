import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from './App'
import type { City } from './hooks/useCityManager'

// Mock useCityManager
vi.mock('./hooks/useCityManager', () => ({
  useCityManager: () => ({
    cities: [
      { id: '1', name: '台北', lat: 25.033, lon: 121.5654 },
      { id: '2', name: '新竹', lat: 24.8095, lon: 120.974 },
    ],
    selectedCityId: '1',
    setSelectedCityId: vi.fn(),
    addCity: vi.fn(),
    removeCity: vi.fn(),
  }),
}))

// Mock fetch
global.fetch = vi.fn()

describe('App Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('應該渲染標題', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ 
          current: { temperature_2m: 25, relative_humidity_2m: 80, wind_speed_10m: 8, weather_code: 0 },
        }),
      } as Response)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ 
          daily: { time: [], temperature_2m_max: [], temperature_2m_min: [], weather_code: [] }
        }),
      } as Response)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('天氣預報')).toBeInTheDocument()
    })
  })

  it('應該顯示載入狀態', () => {
    // Mock 一個延遲的 response
    vi.mocked(fetch).mockResolvedValueOnce({
      json: () => new Promise(() => {}), // 永遠不解析
    } as Response)

    render(<App />)

    expect(screen.getByText('載入中...')).toBeInTheDocument()
  })

  it('應該渲染天氣數據', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({
          current: {
            temperature_2m: 25,
            relative_humidity_2m: 80,
            wind_speed_10m: 8,
            weather_code: 95,
          },
        }),
      } as Response)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({
          daily: { time: [], temperature_2m_max: [], temperature_2m_min: [], weather_code: [] },
        }),
      } as Response)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('25°')).toBeInTheDocument()
    })
  })

  it('應該能切換城市', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ 
          current: { temperature_2m: 25, relative_humidity_2m: 80, wind_speed_10m: 8, weather_code: 0 },
        }),
      } as Response)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ 
          daily: { time: [], temperature_2m_max: [], temperature_2m_min: [], weather_code: [] }
        }),
      } as Response)

    render(<App />)

    await waitFor(() => {
      const select = screen.getByRole('combobox')
      expect(select).toHaveValue('1')
    })
  })

  it('應該顯示我的位置按鈕', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      json: () => Promise.resolve({ 
        current: { temperature_2m: 25, relative_humidity_2m: 80, wind_speed_10m: 8, weather_code: 0 },
        daily: { time: [], temperature_2m_max: [], temperature_2m_min: [], weather_code: [] }
      }),
    } as Response)

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('📍 我的位置')).toBeInTheDocument()
    })
  })
})
