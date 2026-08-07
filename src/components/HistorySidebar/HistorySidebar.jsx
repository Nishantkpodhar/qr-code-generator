/**
 * History & favorites sidebar.
 * Shows recent QR codes and favorited ones with quick re-generate
 * and delete actions.
 */
import { useState } from 'react'
import toast from 'react-hot-toast'
import { FaHistory, FaHeart, FaTrash, FaCopy } from 'react-icons/fa'
import { formatTime, truncate } from '../../utils/formatters'
import './HistorySidebar.css'

const HistorySidebar = ({ history, favorites, onSelect, onDelete, onClear, onToggleFavorite }) => {
  const [activeTab, setActiveTab] = useState('recent')

  const items = activeTab === 'recent' ? history : favorites
  const isEmpty = items.length === 0

  const handleCopy = async (payload) => {
    try {
      await navigator.clipboard.writeText(payload)
      toast.success('Copied to clipboard!')
    } catch {
      toast.error('Copy failed')
    }
  }

  return (
    <aside className="history" aria-label="QR code history">
      <div className="history__header">
        <h3 className="history__title">
          <FaHistory aria-hidden="true" /> Library
        </h3>

        <div className="history__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'recent'}
            className={`history__tab${activeTab === 'recent' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('recent')}
          >
            Recent
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'favorites'}
            className={`history__tab${activeTab === 'favorites' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <FaHeart aria-hidden="true" /> Favorites
          </button>
        </div>
      </div>

      {isEmpty ? (
        <div className="history__empty">
          <span aria-hidden="true">{activeTab === 'recent' ? '🕘' : '🤍'}</span>
          <p>{activeTab === 'recent' ? 'No QR codes yet' : 'No favorites yet'}</p>
          <p className="history__empty-sub">
            {activeTab === 'recent' ? 'Generate your first QR code above' : 'Tap the heart to save a QR code'}
          </p>
        </div>
      ) : (
        <>
          <ul className="history__list">
            {items.map((item) => (
              <li key={item.payload} className="history__item">
                <button
                  type="button"
                  className="history__item-main"
                  onClick={() => onSelect(item)}
                  title="Regenerate this QR"
                >
                  <span className="history__item-icon" aria-hidden="true">
                    {(() => {
                      const icons = { url: '🌐', text: '📝', email: '✉️', phone: '📞', whatsapp: '💬', sms: '📱', wifi: '📶', location: '📍', details: '📇' }
                      return icons[item.typeId] ?? '▦'
                    })()}
                  </span>
                  <span className="history__item-meta">
                    <span className="history__item-label" title={item.label}>
                      {truncate(item.label, 32)}
                    </span>
                    <span className="history__item-time">
                      {formatTime(item.createdAt ?? item.favoritedAt ?? Date.now())}
                    </span>
                  </span>
                </button>
                <div className="history__item-actions">
                  <button
                    type="button"
                    className="history__icon-btn"
                    onClick={() => handleCopy(item.payload)}
                    aria-label="Copy QR content"
                    title="Copy content"
                  >
                    <FaCopy />
                  </button>
                  {activeTab === 'favorites' ? (
                    <button
                      type="button"
                      className="history__icon-btn"
                      onClick={() => {
                        onToggleFavorite(item)
                        toast.success('Removed from favorites')
                      }}
                      aria-label="Remove from favorites"
                      title="Remove from favorites"
                    >
                      <FaHeart />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="history__icon-btn"
                      onClick={() => {
                        onDelete(item.payload)
                        toast.success('Removed from history')
                      }}
                      aria-label="Delete from history"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {activeTab === 'recent' && history.length > 0 && (
            <button type="button" className="history__clear" onClick={onClear}>
              Clear all history
            </button>
          )}
        </>
      )}
    </aside>
  )
}

export default HistorySidebar