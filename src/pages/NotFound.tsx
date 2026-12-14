import { Seo } from '../components/common/Seo'
import { Button } from '../components/common/Button'

export default function NotFound() {
  return (
    <section className="section">
      <Seo title="Page Not Found" description="The page you are looking for could not be found." />
      <div className="container-site text-center">
        <p className="font-display text-7xl font-semibold text-gold-ink">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page you are looking for may have moved or no longer exists.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button to="/" arrow>Go to Home</Button>
          <Button to="/contact" variant="secondary">Contact Us</Button>
        </div>
      </div>
    </section>
  )
}
