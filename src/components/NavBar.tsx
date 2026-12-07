import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Icon, Popover } from 'serious-component-library'
import { SettingsButton } from './SettingsButton'
import styles from './NavBar.module.css'

const NAV_LINKS = [
  { to: '/', label: 'Create Goal' },
  { to: '/bingo', label: 'Goal Bingo' },
  { to: '/achievements', label: 'Achievements' },
]

function linkClassName({ isActive }: { isActive: boolean }) {
  return isActive ? `${styles.link} ${styles.linkActive}` : styles.link
}

//TODO: Replace this svg with an icon from serious component library
const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
)

function AboutGroupLinks({ onLinkClassName }: { onLinkClassName: typeof linkClassName }) {
  return (
    <>
      <NavLink to="/about" className={onLinkClassName}>
        About Us
      </NavLink>
      <NavLink to="/research" className={onLinkClassName}>
        Research
      </NavLink>
      <NavLink to="/faq" className={onLinkClassName}>
        FAQ
      </NavLink>
    </>
  )
}

/**
 * Persistent top nav, rendered once in App.tsx (not per-page). Holds the primary page links,
 * the About/Research/FAQ dropdown, and the account gear icon (far right). Sets --nav-bar-height
 * on <html> so sticky elements below it (GoalSentenceBar) can reserve clearance instead of
 * being covered by this bar.
 */
export function NavBar() {
  const barRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty('--nav-bar-height', `${entry.contentRect.height}px`)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <header className={styles.bar} ref={barRef}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>
          SMART Goal Crafter
        </NavLink>

        <div className={styles.right}>
          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClassName}>
                {link.label}
              </NavLink>
            ))}
            <Popover
              trigger={
                <button type="button" className={styles.link}>
                  About
                  <Icon name="chevron-down" size={14} />
                </button>
              }
            >
              <div className={styles.dropdown}>
                <AboutGroupLinks onLinkClassName={linkClassName} />
              </div>
            </Popover>
          </nav>

          <Popover
            trigger={
              <button type="button" className={styles.mobileMenuButton} aria-label="Menu">
                <MenuIcon />
              </button>
            }
          >
            <div className={styles.dropdown}>
              {NAV_LINKS.map((link) => (
                <NavLink key={link.to} to={link.to} className={linkClassName}>
                  {link.label}
                </NavLink>
              ))}
              <AboutGroupLinks onLinkClassName={linkClassName} />
            </div>
          </Popover>

          <SettingsButton />
        </div>
      </div>
    </header>
  )
}
