import '@testing-library/jest-dom'

// Mock localStorage for test environment
const localStorageMock = {
  getItem: vi.fn((key: string) => {
    const item = (globalThis as any)[`__mock_storage_${key}`]
    return item ?? null
  }),
  setItem: vi.fn((key: string, value: string) => {
    (globalThis as any)[`__mock_storage_${key}`] = value
  }),
  removeItem: vi.fn((key: string) => {
    delete (globalThis as any)[`__mock_storage_${key}`]
  }),
  clear: vi.fn(() => {
    Object.keys(globalThis).forEach(key => {
      if (key.startsWith('__mock_storage_')) {
        delete (globalThis as any)[key]
      }
    })
  }),
  key: vi.fn((index: number) => {
    const keys = Object.keys(globalThis).filter(k => k.startsWith('__mock_storage_'))
    return keys[index]?.replace('__mock_storage_', '') ?? null
  }),
  get length() {
    return Object.keys(globalThis).filter(k => k.startsWith('__mock_storage_')).length
  },
}

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true,
})
