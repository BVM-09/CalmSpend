import './Welcome.css'

const Welcome = ({ onContinue }) => {
  return (
    <div className="welcome">
      <div className="welcome-content">
        <h1 className="welcome-title">CalmSpend</h1>
        <p className="welcome-subtitle">
          A calm companion for your spending decisions
        </p>
        <p className="welcome-description">
          We watch quietly and pause gently when patterns suggest you might regret a purchase.
        </p>
        <button className="welcome-button" onClick={onContinue}>
          Begin
        </button>
      </div>
    </div>
  )
}

export default Welcome
