import { Icon } from './Icon'
import { DAY_ITEMS } from '@/lib/real-estate'

/** Sample day in a real estate business: sales on top, rentals below. */
export function RealEstateDay() {
  return (
    <div className="mock">
      <div className="mock-top">
        <span>Today at your real estate business</span>
        <span>Example</span>
      </div>
      <ul className="day-rows">
        {DAY_ITEMS.map((d) => (
          <li key={d.title}>
            <Icon name={d.icon} size={20} />
            <div>
              <b>{d.title}</b>
              <span>{d.detail}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="booked-card">
        <span className="check">
          <Icon name="message" size={20} />
        </span>
        <div>
          <strong>3 rent reminders drafted</strong>
          <small>One for each unit with an overdue balance</small>
        </div>
      </div>
    </div>
  )
}
