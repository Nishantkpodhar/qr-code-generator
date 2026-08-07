import { createSlice } from '@reduxjs/toolkit'
import { SIZE_LIMITS } from '../constants/app.constants'

/** Initial QR customization options. */
export const defaultQrOptions = {
  size: 256,
  fgColor: '#0f172a',
  bgColor: '#ffffff',
  level: 'M',
  margin: 2,
  logo: null,
}

const clampSize = (s) => Math.min(SIZE_LIMITS.MAX, Math.max(SIZE_LIMITS.MIN, Number(s) || defaultQrOptions.size))

/** Redux slice for the QR generator form + live preview. */
const qrSlice = createSlice({
  name: 'qr',
  initialState: {
    typeId: 'url',
    values: {},
    options: defaultQrOptions,
    errors: {},
    isGenerating: false,
    isLive: false,
    livePayload: null,
    liveLabel: '',
  },
  reducers: {
    changeQrType: (state, action) => {
      state.typeId = action.payload
      state.values = {}
      state.errors = {}
      state.isGenerating = false
      state.isLive = false
      state.livePayload = null
      state.liveLabel = ''
    },
    setQrValue: (state, action) => {
      const { key, value } = action.payload
      state.values = { ...state.values, [key]: value }
      if (key in state.errors) {
        const next = { ...state.errors }
        delete next[key]
        state.errors = next
      }
    },
    setOptions: (state, action) => {
      state.options = { ...state.options, ...action.payload }
      state.options.size = clampSize(action.payload.size ?? state.options.size)
    },
    setErrors: (state, action) => {
      state.errors = action.payload
    },
    setGenerating: (state, action) => {
      state.isGenerating = action.payload
    },
    setLive: (state, action) => {
      const { isLive, payload, label } = action.payload
      state.isLive = isLive
      state.livePayload = payload ?? state.livePayload
      state.liveLabel = label ?? state.liveLabel
    },
    loadHistoryItem: (state, action) => {
      const { typeId, payload, label, details, options } = action.payload
      state.typeId = typeId
      state.values = Array.isArray(details) ? { details } : {}
      state.options = { ...defaultQrOptions, ...(options ?? {}) }
      state.errors = {}
      state.isGenerating = false
      state.isLive = true
      state.livePayload = payload
      state.liveLabel = label ?? payload
    },
    resetQr: (state) => {
      state.values = {}
      state.options = defaultQrOptions
      state.errors = {}
      state.isGenerating = false
      state.isLive = false
      state.livePayload = null
      state.liveLabel = ''
    },
  },
})

export const {
  changeQrType,
  setQrValue,
  setOptions,
  setErrors,
  setGenerating,
  setLive,
  loadHistoryItem,
  resetQr,
} = qrSlice.actions
export default qrSlice.reducer