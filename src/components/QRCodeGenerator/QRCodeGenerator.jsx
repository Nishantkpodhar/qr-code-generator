/**
 * Main QR generator panel.
 * Contains QR type selector, dynamic form fields, customization options
 * (colors, size, error correction, margin, logo), and Generate/Reset actions.
 */
import { useMemo } from 'react'
import { FaPlus, FaTrash } from 'react-icons/fa'
import { QR_TYPES } from '../../constants/qrTypes'
import { ERROR_LEVELS } from '../../constants/errorLevels'
import { SIZE_LIMITS } from '../../constants/app.constants'
import Input from '../Input/Input'
import Button from '../Button/Button'
import './QRCodeGenerator.css'

const QRCodeGenerator = ({ generator, onGenerate }) => {
  const {
    typeId,
    currentType,
    values,
    options,
    setOptions,
    errors,
    isGenerating,
    changeType,
    setFieldValue,
    addDetailField,
    removeDetailField,
    updateDetailField,
    handleGenerate,
    reset,
  } = generator

  /** Detail rows for the dynamic "Details" QR type. */
  const detailRows = useMemo(
    () => (Array.isArray(values.details) ? values.details : []),
    [values.details],
  )

  /** Build initial field values for select fields on type change. */
  const initialSelects = useMemo(() => {
    return currentType.fields
      .filter((f) => f.type === 'select')
      .reduce((acc, f) => ({ ...acc, [f.key]: f.options[0] }), {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeId])

  const renderField = (field) => {
    const value = values[field.key] ?? initialSelects[field.key] ?? (field.type === 'checkbox' ? false : '')

    return (
      <Input
        key={field.key}
        label={field.label}
        type={field.type}
        value={value}
        onChange={(e) => setFieldValue(field.key, field.type === 'checkbox' ? e.target.checked : e.target.value)}
        placeholder={field.placeholder}
        error={errors[field.key]}
        required={field.required}
        multiline={field.multiline}
        options={field.options}
        step={field.step}
      />
    )
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setOptions((prev) => ({ ...prev, logo: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onGenerate(handleGenerate())
  }

  return (
    <form className="qr-gen" onSubmit={handleSubmit} noValidate>
      {/* Type selector */}
      <fieldset className="qr-gen__section">
        <legend className="qr-gen__legend">QR Type</legend>
        <div className="qr-gen__types" role="radiogroup" aria-label="QR code type">
          {QR_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              role="radio"
              aria-checked={typeId === type.id}
              className={`qr-gen__type${typeId === type.id ? ' is-active' : ''}`}
              onClick={() => changeType(type.id)}
              title={type.hint}
            >
              <span className="qr-gen__type-icon" aria-hidden="true">{type.icon}</span>
              <span className="qr-gen__type-label">{type.label}</span>
            </button>
          ))}
        </div>
        <p className="qr-gen__type-hint">{currentType.hint}</p>
      </fieldset>

      {/* Dynamic fields */}
      <fieldset className="qr-gen__section">
        <legend className="qr-gen__legend">Details</legend>
        {currentType.dynamic ? (
          <div className="qr-gen__dynamic">
            <p className="qr-gen__dynamic-hint">
              Add labeled fields — name, URL, address, email and any other detail. Each row becomes a
              <code> Name:Value</code> line in the QR code.
            </p>

            {errors.details && <p className="qr-gen__dynamic-error" role="alert">{errors.details}</p>}

            {detailRows.length > 0 && (
              <div className="qr-gen__dynamic-rows">
                {detailRows.map((row, index) => (
                  <div className="qr-gen__dynamic-row" key={index}>
                    <div className="qr-gen__dynamic-inputs">
                      <Input
                        label={`Field ${index + 1} name`}
                        type="text"
                        value={row.key}
                        onChange={(e) => updateDetailField(index, 'key', e.target.value)}
                        placeholder="e.g. Name, URL, Address"
                        aria-label={`Field ${index + 1} name`}
                      />
                      <Input
                        label={`Field ${index + 1} value`}
                        type="text"
                        value={row.value}
                        onChange={(e) => updateDetailField(index, 'value', e.target.value)}
                        placeholder="e.g. John Doe, https://example.com"
                        aria-label={`Field ${index + 1} value`}
                      />
                    </div>
                    <button
                      type="button"
                      className="qr-gen__dynamic-remove"
                      onClick={() => removeDetailField(index)}
                      aria-label={`Remove field ${index + 1}`}
                      title="Remove field"
                    >
                      <FaTrash />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button type="button" className="qr-gen__dynamic-add" onClick={addDetailField}>
              <FaPlus aria-hidden="true" />
              Add Field
            </button>
          </div>
        ) : (
          <div className="qr-gen__fields">
            {currentType.fields.map(renderField)}
          </div>
        )}
      </fieldset>

      {/* Customization */}
      <fieldset className="qr-gen__section">
        <legend className="qr-gen__legend">Customize</legend>

        <div className="qr-gen__controls">
          {/* Size slider */}
          <div className="qr-gen__control">
            <div className="qr-gen__control-header">
              <label className="qr-gen__control-label" htmlFor="qr-size">Size</label>
              <span className="qr-gen__control-value">{options.size}px</span>
            </div>
            <input
              id="qr-size"
              type="range"
              min={SIZE_LIMITS.MIN}
              max={SIZE_LIMITS.MAX}
              step={SIZE_LIMITS.STEP}
              value={options.size}
              onChange={(e) => setOptions((prev) => ({ ...prev, size: Number(e.target.value) }))}
              className="qr-gen__range"
            />
          </div>

          {/* Error correction */}
          <div className="qr-gen__control">
            <div className="qr-gen__control-header">
              <label className="qr-gen__control-label" htmlFor="qr-level">Error Correction</label>
              <span className="qr-gen__control-value">
                {ERROR_LEVELS.find((l) => l.value === options.level)?.percent}
              </span>
            </div>
            <select
              id="qr-level"
              className="qr-gen__select"
              value={options.level}
              onChange={(e) => setOptions((prev) => ({ ...prev, level: e.target.value }))}
            >
              {ERROR_LEVELS.map((level) => (
                <option key={level.value} value={level.value} title={level.description}>
                  {level.label} ({level.percent})
                </option>
              ))}
            </select>
          </div>

          {/* Margin */}
          <div className="qr-gen__control">
            <div className="qr-gen__control-header">
              <label className="qr-gen__control-label" htmlFor="qr-margin">Margin</label>
              <span className="qr-gen__control-value">{options.margin} blocks</span>
            </div>
            <input
              id="qr-margin"
              type="range"
              min={0}
              max={4}
              step={1}
              value={options.margin}
              onChange={(e) => setOptions((prev) => ({ ...prev, margin: Number(e.target.value) }))}
              className="qr-gen__range"
            />
          </div>

          {/* Colors */}
          <div className="qr-gen__colors">
            <div className="qr-gen__color-field">
              <label className="qr-gen__control-label" htmlFor="qr-fg">Foreground</label>
              <div className="qr-gen__color-input">
                <input
                  id="qr-fg"
                  type="color"
                  value={options.fgColor}
                  onChange={(e) => setOptions((prev) => ({ ...prev, fgColor: e.target.value }))}
                />
                <code className="qr-gen__color-code">{options.fgColor}</code>
              </div>
            </div>
            <div className="qr-gen__color-field">
              <label className="qr-gen__control-label" htmlFor="qr-bg">Background</label>
              <div className="qr-gen__color-input">
                <input
                  id="qr-bg"
                  type="color"
                  value={options.bgColor}
                  onChange={(e) => setOptions((prev) => ({ ...prev, bgColor: e.target.value }))}
                />
                <code className="qr-gen__color-code">{options.bgColor}</code>
              </div>
            </div>
          </div>

          {/* Logo upload */}
          <div className="qr-gen__control">
            <label className="qr-gen__control-label" htmlFor="qr-logo">Center Logo</label>
            <input
              id="qr-logo"
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="qr-gen__file"
            />
            {options.logo && (
              <div className="qr-gen__logo-preview">
                <img src={options.logo} alt="Logo preview" />
                <button
                  type="button"
                  className="qr-gen__logo-remove"
                  onClick={() => setOptions((prev) => ({ ...prev, logo: null }))}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>
      </fieldset>

      {/* Actions */}
      <div className="qr-gen__actions">
        <Button type="submit" loading={isGenerating} fullWidth>
          Generate QR Code
        </Button>
        <Button type="button" variant="secondary" onClick={reset}>
          Reset
        </Button>
      </div>
    </form>
  )
}

export default QRCodeGenerator