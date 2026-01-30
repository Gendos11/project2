import Card from './Card'

const StatCard = ({ title, value, trend, tone = 'neutral' }) => {
  return (
    <Card className={`stat-card tone-${tone}`}>
      <span className="stat-title">{title}</span>
      <strong className="stat-value">{value}</strong>
      {trend && <span className="stat-trend">{trend}</span>}
    </Card>
  )
}

export default StatCard
