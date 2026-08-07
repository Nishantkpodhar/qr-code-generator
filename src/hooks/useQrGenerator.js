/**
 * Core QR generation hook.
 * Manages the QR type, form values, validation, debounced live payload
 * generation, loading spinner state, and error mapping.
 */
import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { getQrTypeById } from '../constants/qrTypes'
import { DEFAULT_QR_OPTIONS, DEBOUNCE_DELAY } from '../constants/app.constants'
import { validateQrFields, buildQrPayload, createQrLabel } from '../utils/qrBuilder'
import { useDebounce } from './useDebounce'

export function useQrGenerator() {
  const [typeId, setTypeId] = useState('url')
  const [values, setValues] = useState({})
  const [options, setOptions] = useState(DEFAULT_QR_OPTIONS)
  const [errors, setErrors] = useState({})
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLive, setIsLive] = useState(false)
  const [livePayload, setLivePayload] = useState(null)
  const [liveLabel, setLiveLabel] = useState('')
  const generateTimerRef = useRef(null)

  const currentType = useMemo(() => getQrTypeById(typeId), [typeId])

  // Debounced values drive the live QR preview without regenerating per keystroke
  const debouncedValues = useDebounce(values, DEBOUNCE_DELAY)

  /**
   * Attempt to build a live payload from the debounced values.
   * Returns null if validation fails.
   */
  const tryBuildLive = useCallback(
    (vals) => {
      const { valid } = validateQrFields(typeId, vals)
      if (!valid) return null
      return {
        payload: buildQrPayload(typeId, vals),
        label: createQrLabel(typeId, vals),
      }
    },
    [typeId],
  )

  /**
   * Swap to a different QR type, resetting validation.
   */
  const changeType = useCallback((newTypeId) => {
    setTypeId(newTypeId)
    setValues({})
    setErrors({})
    setIsGenerating(false)
    setIsLive(false)
    setLivePayload(null)
    setLiveLabel('')
    const type = getQrTypeById(newTypeId)
    const firstField = type.fields[0]
    if (firstField?.type === 'select') {
      setValues({ [firstField.key]: firstField.options[0] })
    }
    if (type.dynamic) {
      setValues({ details: [] })
    }
  }, [])

  /**
   * Update a single form value.
   */
  const setFieldValue = useCallback((key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }))

    // Clear per-field error as the user types
    setErrors((prev) => {
      if (!(key in prev)) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }, [])

  /**
   * Run full validation and return { valid, payload, label, errorMap }.
   */
  const generate = useCallback(() => {
    const { valid, errors: newErrors } = validateQrFields(typeId, values)

    if (!valid) {
      setErrors(newErrors)
      return { valid: false, payload: null, label: null, errors: newErrors }
    }

    const payload = buildQrPayload(typeId, values)
    const label = createQrLabel(typeId, values)
    setErrors({})
    return {
      valid: true,
      payload,
      label,
      errors: {},
      details: getQrTypeById(typeId)?.dynamic && Array.isArray(values.details)
        ? values.details
        : undefined,
    }
  }, [typeId, values])

  /**
   * "Generate" action with a brief loading animation.
   */
  const handleGenerate = useCallback(() => {
    clearTimeout(generateTimerRef.current)
    setIsGenerating(true)
    setIsLive(true)

    const result = generate()

    if (result.valid) {
      setLivePayload(result.payload)
      setLiveLabel(result.label)
    }

    generateTimerRef.current = setTimeout(() => {
      setIsGenerating(false)
      if (!result.valid) {
        setIsLive(false)
        setLivePayload(null)
        setLiveLabel('')
      }
    }, 450)

    return result
  }, [generate])

  /**
   * Add a new empty detail row (dynamic key-value field).
   */
  const addDetailField = useCallback(() => {
    setValues((prev) => ({
      ...prev,
      details: [...(Array.isArray(prev.details) ? prev.details : []), { key: '', value: '' }],
    }))
    setErrors((prev) => {
      if (!prev.details) return prev
      const next = { ...prev }
      delete next.details
      return next
    })
  }, [])

  /**
   * Remove a detail row by index.
   */
  const removeDetailField = useCallback((index) => {
    setValues((prev) => {
      const rows = Array.isArray(prev.details) ? prev.details : []
      return { ...prev, details: rows.filter((_, i) => i !== index) }
    })
  }, [])

  /**
   * Update a field (key or value) on a specific detail row.
   */
  const updateDetailField = useCallback((index, field, value) => {
    setValues((prev) => {
      const rows = Array.isArray(prev.details) ? prev.details : []
      return {
        ...prev,
        details: rows.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
      }
    })
    setErrors((prev) => {
      if (!prev.details) return prev
      const next = { ...prev }
      delete next.details
      return next
    })
  }, [])

  /**
   * Load a previously generated QR entry (from history or favorites)
   * directly into the live preview without form reconstruction.
   */
  const loadFromHistory = useCallback(
    ({ payload, label, typeId: itemTypeId, details }) => {
      changeType(itemTypeId)
      if (getQrTypeById(itemTypeId)?.dynamic && Array.isArray(details)) {
        setValues({ details })
      }
      setIsLive(true)
      setLivePayload(payload)
      setLiveLabel(label ?? payload)
      setErrors({})
    },
    [changeType],
  )

  /**
   * Reset everything back to defaults.
   */
  const reset = useCallback(() => {
    clearTimeout(generateTimerRef.current)
    setValues({})
    setErrors({})
    setOptions(DEFAULT_QR_OPTIONS)
    setIsGenerating(false)
    setIsLive(false)
    setLivePayload(null)
    setLiveLabel('')
  }, [])

  // Regenerate live payload after debounced value changes
  // (only when user has already initiated generation)
  useEffect(() => {
    if (!isLive || isGenerating) return
    const built = tryBuildLive(debouncedValues)
    setLivePayload(built?.payload ?? null)
    setLiveLabel(built?.label ?? '')
  }, [debouncedValues, isLive, isGenerating, tryBuildLive])

  return {
    typeId,
    currentType,
    values,
    options,
    setOptions,
    errors,
    isGenerating,
    isLive,
    livePayload,
    liveLabel,
    changeType,
    setFieldValue,
    addDetailField,
    removeDetailField,
    updateDetailField,
    handleGenerate,
    loadFromHistory,
    reset,
  }
}
