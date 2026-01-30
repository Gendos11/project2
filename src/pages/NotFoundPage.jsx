import { Link } from 'react-router-dom'
import Button from '../components/Button'

const NotFoundPage = () => {
  return (
    <div className="page center-page">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Button as={Link} to="/" variant="primary">
        Back to dashboard
      </Button>
    </div>
  )
}

export default NotFoundPage
