import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchWeather, fetchForecast } from './weatherApi'

// Mock fetch
const mockFetch = vi.fn()
global.fetch = mockFetch as any

describe('weatherApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('fetchWeather', () => {
    it('應該獲取天氣數據', async () => {
      const mockResponse = {
        current: {
          temperature_2m: 25.2,
          relative_humidity_2m: 80,
          wind_speed_10m: 8.3,
          weather_code: 95,
        },
      }

      mockFetch.mockResolvedValueOnce({
        json: () => Promise.resolve(mockResponse),
      } as Response)

      const result = await fetchWeather(25.033, 121.5654)

      expect(result.temperature).toBe(25)
      expect(result.humidity).toBe(80)
      expect(result.windSpeed).toBe(8)
      expect(result.condition).toBe('雷雨')
    })
  })

  describe('fetchForecast', () => {
    it('應該獲取預報數據', async () => {
      const mockResponse = {
        daily: {
          time: ['2026-04-18', '2026-04-19'],
          temperature_2m_max: [27, 28],
          temperature_2m_min: [22, 20],
          weather_code: [95, 3],
        },
      }

      mockFetch.mockResolvedValueOnce({
        json: () => Promise.resolve(mockResponse),
      } as Response)

      const result = await fetchForecast(25.033, 121.5654)

      expect(result.length).toBe(2)
      expect(result[0].maxTemp).toBe(27)
      expect(result[0].minTemp).toBe(22)
      expect(result[0].condition).toBe('雷雨')
    })
  })
})
