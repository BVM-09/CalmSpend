import { useMemo } from 'react'
import { getBucketEmoji, getBucketName } from '../utils/buckets'
import { formatINR } from '../utils/currency'
import './History.css'

const formatTimestamp = (value) => {
  if (!value) return 'Moments ago'
  try {
    return new Date(value).toLocaleString('en-IN', {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short'
    })
  } catch {
    return value
  }
}

const toTime = (value) => {
  const time = value ? new Date(value).getTime() : 0
  return Number.isNaN(time) ? 0 : time
}

const History = ({ transactions = [] }) => {
  const ordered = useMemo(
    () => [...transactions].sort((a, b) => toTime(b.timestamp) - toTime(a.timestamp)),
    [transactions]
  )

  return (
    <div className="history">
      <div className="history-header">
        <h1>History</h1>
        <p>Quiet record of your recent choices.</p>
      </div>

      {!ordered.length && (
        <div className="history-empty">
          <p>No spends yet. Calm is good.</p>
        </div>
      )}

      <div className="history-list">
        {ordered.map((transaction) => (
          <div key={transaction.id} className="history-item">
            <div className="history-icon">{getBucketEmoji(transaction.category)}</div>
            <div className="history-details">
              <div className="history-primary">
                <span className="history-name">{getBucketName(transaction.category)}</span>
                <span className="history-amount">{formatINR(transaction.amount)}</span>
              </div>
              <div className="history-meta">
                <span>{formatTimestamp(transaction.timestamp)}</span>
                {transaction.feedback && (
                  <span className={`history-feedback history-feedback-${transaction.feedback}`}>
                    {transaction.feedback === 'regret' ? 'Not really' : 'Worth it'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default History
