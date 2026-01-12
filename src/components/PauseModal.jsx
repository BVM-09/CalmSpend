import { formatINR } from '../utils/currency'
import './PauseModal.css'

const PauseModal = ({ category, amount = 0, onContinue, onCancel }) => {
  const getCategoryName = (cat) => {
    const names = {
      food: 'Food',
      fun: 'Fun',
      travel: 'Travel',
      emergency: 'Emergency'
    }
    return names[cat] || cat
  }

  return (
    <div className="pause-modal-overlay">
      <div className="pause-modal">
        <div className="pause-modal-content">
          <div className="pause-icon">⏸</div>
          <h2 className="pause-title">Quick pause</h2>
          <p className="pause-message">
            You're about to spend <strong>{formatINR(amount)}</strong> on <strong>{getCategoryName(category)}</strong>.
          </p>
          <p className="pause-submessage">
            This matches a pattern you've regretted before. Take a moment.
          </p>
          <div className="pause-actions">
            <button className="pause-button pause-button-cancel" onClick={onCancel}>
              Cancel
            </button>
            <button className="pause-button pause-button-continue" onClick={onContinue}>
              Continue anyway
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PauseModal
