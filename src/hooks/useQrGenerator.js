/**
 * Redux-backed QR generator hook.
 * Bridges the UI components to the global qr slice via selectors + dispatch.
 */
import { useEffect, useMemo, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getQrTypeById } from '../constants/qrTypes'
import {
  changeQrType,
  setQrValue,
  setOptions,
  setErrors,
  setGenerating,
  setLive,
  loadHistoryItem,
  resetQr,
} from '../redux/qrSlice'
import { validateQrFields, buildQrPayload, createQrLabel } from '../utils/qrBuilder'
import { useDebounce } from './useDebounce'

export function useQrGenerator() {
  const dispatch = useDispatch()
  const qr = useSelector((s) => s.qr)
  const timerRef = useRef(null)

  const { typeId, values, options, errors, isGenerating, isLive, livePayload, liveLabel } = qr
  const currentType = useMemo(() => getQrTypeById(typeId), [typeId])

  /** Mutate a single form value. */
  const setFieldValue = (key, value) => dispatch(setQrValue({ key, value }))

  /** Validate + build the payload (no loading animation). */
  const generate = () => {
    const { valid, errors: errs } = validateQrFields(typeId, values)
    if (!valid) {
      dispatch(setErrors(errs))
      return { valid: false, payload: null, label: null, errors: errs }
    }
    const payload = buildQrPayload(typeId, values)
    const label = createQrLabel(typeId, values)
    dispatch(setErrors({}))
    return {
      valid: true,
      payload,
      label,
      errors: {},
      details: currentType?.dynamic && Array.isArray(values.details) ? values.details : undefined,
    }
  }

  /** Public generate action with brief loading spinner. */
  const handleGenerate = () => {
    clearTimeout(timerRef.current)
    dispatch(setGenerating(true))
    dispatch(setLive({ isLive: true, payload: null, label: null }))
    const result = generate()
    if (result.valid) {
      dispatch(setLive({ isLive: true, payload: result.payload, label: result.label }))
    }
    timerRef.current = setTimeout(() => {
      dispatch(setGenerating(false))
      if (!result.valid) {
        dispatch(setLive({ isLive: false, payload: null, label: null }))
      }
    }, 450)
    return result
  }

  // Debounced live preview after the user has generated at least once
  const debounced = useDebounce(values, 350)
  useEffect(() => {
    if (!isLive || isGenerating) return
    const built = (() => {
      const { valid } = validateQrFields(typeId, debounced)
      if (!valid) return null
      return { payload: buildQrPayload(typeId, debounced), label: createQrLabel(typeId, debounced) }
    })()
    dispatch(setLive({ isLive, payload: built?.payload, label: built?.label }))
  }, [debounced, isLive, isGenerating, typeId, dispatch])

  /** Load saved QR item (history/favorites). */
  const loadFromHistory = (item) => dispatch(loadHistoryItem(item))

  return {
    typeId,
    currentType,
    values,
    options,
    setOptions: (patch) => dispatch(setOptions(patch)),
    errors,
    isGenerating,
    isLive,
    livePayload,
    liveLabel,
    changeType: (id) => dispatch(changeQrType(id)),
    setFieldValue,
    addDetailField: () => {
      const rows = Array.isArray(values.details) ? values.details : []
      dispatch(setQrValue({ key: 'details', value: [...rows, { key: '', value: '' }] }))
    },
    removeDetailField: (index) => {
      const rows = Array.isArray(values.details) ? values.details : []
      dispatch(setQrValue({ key: 'details', value: rows.filter((_, i) => i !== index) }))
    },
    updateDetailField: (index, field, value) => {
      const rows = Array.isArray(values.details) ? values.details : []
      dispatch(
        setQrValue({
          key: 'details',
          value: rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)),
        }),
      )
    },
    handleGenerate,
    loadFromHistory,
    reset: () => dispatch(resetQr()),
  }
}