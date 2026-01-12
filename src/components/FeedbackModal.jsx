import './FeedbackModal.css'

const FeedbackModal = ({ onFeedback }) => {
  return (
    <div className="feedback-modal-overlay">
      <div className="feedback-modal">
        <div className="feedback-modal-content">
          <h2 className="feedback-title">Worth it?</h2>
          <p className="feedback-subtitle">
            Your feedback helps us learn your patterns
          </p>
          <div className="feedback-actions">
            <button 
              className="feedback-button feedback-button-worth"
              onClick={() => onFeedback('worth')}
            >
              <span className="feedback-emoji">👍</span>
              <span className="feedback-label">Worth it</span>
            </button>
            <button 
              className="feedback-button feedback-button-regret"
              onClick={() => onFeedback('regret')}
            >
              <span className="feedback-emoji">👎</span>
              <span className="feedback-label">Not really</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeedbackModal
