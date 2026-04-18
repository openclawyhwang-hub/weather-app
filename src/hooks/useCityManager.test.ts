import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { useCityManager } from './useCityManager'

// Mock localStorage
const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(global, 'localStorage', {
  value: mockLocalStorage,
})

describe('useCityManager', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockLocalStorage.getItem.mockReturnValue(null)
    mockLocalStorage.setItem.mockClear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('應該初始化預設城市', async () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useCityManager())

    await waitFor(() => {
      expect(result.current.cities.length).toBeGreaterThan(0)
    })

    expect(result.current.cities[0].name).toBe('台北')
  })

  it('應該從 localStorage 載入城市', async () => {
    const storedCities = JSON.stringify([
      { id: 'test-1', name: '高雄', lat: 22.6273, lon: 120.3014 },
    ])
    mockLocalStorage.getItem.mockReturnValue(storedCities)

    const { result } = renderHook(() => useCityManager())

    await waitFor(() => {
      expect(result.current.cities.length).toBe(1)
      expect(result.current.cities[0].name).toBe('高雄')
    })
  })

  it('應該能添加城市', async () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useCityManager())

    await waitFor(() => {
      expect(result.current.cities.length).toBeGreaterThan(0)
    })

    const initialCount = result.current.cities.length

    act(() => {
      result.current.addCity({
        id: 'test-new',
        name: '台南',
        lat: 22.9999,
        lon: 120.2333,
      })
    })

    await waitFor(() => {
      expect(result.current.cities.length).toBe(initialCount + 1)
    })

    expect(mockLocalStorage.setItem).toHaveBeenCalled()
  })

  it('應該能刪除城市', async () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useCityManager())

    await waitFor(() => {
      expect(result.current.cities.length).toBeGreaterThan(0)
    })

    const cityToDelete = result.current.cities[0]

    act(() => {
      result.current.removeCity(cityToDelete.id)
    })

    await waitFor(() => {
      expect(result.current.cities.some(c => c.id === cityToDelete.id)).toBe(false)
    })
  })

  it('應該能切換城市', async () => {
    mockLocalStorage.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useCityManager())

    await waitFor(() => {
      expect(result.current.cities.length).toBeGreaterThan(0)
    })

    act(() => {
      result.current.setSelectedCityId('2')
    })

    expect(result.current.selectedCityId).toBe('2')
  })
})
