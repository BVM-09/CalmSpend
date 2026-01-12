import './NavBar.css'

const NavBar = ({ active, onNavigate, displayName }) => {
  const links = [
    { key: 'home', label: 'Home' },
    { key: 'history', label: 'History' },
    { key: 'profile', label: 'Profile' },
  ]

  return (
    <div className="nav">
      <div className="nav-brand">CalmSpend</div>
      <div className="nav-links">
        {links.map((link) => (
          <button
            key={link.key}
            className={`nav-link ${active === link.key ? 'nav-link-active' : ''}`}
            onClick={() => onNavigate(link.key)}
          >
            {link.label}
          </button>
        ))}
      </div>
      <div className="nav-user">{displayName || 'You'}</div>
    </div>
  )
}

export default NavBar
