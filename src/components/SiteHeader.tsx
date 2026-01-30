import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="container siteHeader__inner">
        <NavLink to="/home" className="brandMark" aria-label="BrandIt">
          <span className="brandMark__dot" aria-hidden="true" />
          BrandIt
        </NavLink>

        <ThemeToggle />
      </div>
    </header>
  )
}
