import { Link } from "react-router-dom"
import { Home, Search } from "lucide-react"

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-xl text-muted-foreground mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="px-8 py-4 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dull transition inline-flex items-center gap-2"
          >
            <Home size={20} />
            Go Home
          </Link>
          <Link
            to="/concerts"
            className="px-8 py-4 bg-card border border-border text-foreground rounded-lg font-semibold hover:bg-card/80 transition inline-flex items-center gap-2"
          >
            <Search size={20} />
            Browse Events
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
