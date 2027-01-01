import { Icon } from './Icon'

/** Sample rent overview used in the real estate hero and on the Solutions page. */
export function RentSnapshot() {
  return (
    <div
      className="mock"
      role="img"
      aria-label="Example: March rent across three properties. $31,500 due, $28,450 received, $3,750 overdue, and three rent reminders waiting for approval."
    >
      <div className="mock-top">
        <span>March rent · 3 properties</span>
        <span>Example</span>
      </div>
      <div className="rent-total">
        <strong>$28,450</strong>
        <span>received of $31,500 due</span>
      </div>
      <div className="rent-bar">
        <span style={{ width: '90.3%' }} />
      </div>
      <ul className="rent-rows">
        <li>
          <span>Overdue, including February</span>
          <b>$3,750</b>
        </li>
        <li>
          <span>Next notice deadline</span>
          <b>Mar 31</b>
        </li>
        <li>
          <span>Empty units</span>
          <b>3 of 24</b>
        </li>
      </ul>
      <div className="booked-card">
        <span className="check">
          <Icon name="message" size={20} />
        </span>
        <div>
          <strong>3 rent reminders drafted</strong>
          <small>Waiting for your approval</small>
        </div>
      </div>
    </div>
  )
}
