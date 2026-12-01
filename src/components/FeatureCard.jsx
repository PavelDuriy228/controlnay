export function FeatureCard({ number, title }) {
  return (
    <li className="feature-card">
      <span className="card-number">{String(number).padStart(2, '0')}</span>
      <span>{title}</span>
    </li>
  )
}
