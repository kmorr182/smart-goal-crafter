import { useAuth } from 'react-oidc-context'
import { useNavigate } from 'react-router-dom'
import { Button, Popover } from 'serious-component-library'
import styles from './SettingsButton.module.css'

function signOutRedirect() {
  const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID
  // Returns to the page the user signed out from. Cognito only accepts an exact match from the
  // app client's "Allowed sign-out URLs", so every route (per host) must be listed there.
  const logoutUri = `${window.location.origin}${window.location.pathname}`
  const cognitoDomain = import.meta.env.VITE_COGNITO_DOMAIN
  window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`
}

//TODO: Replace this svg with an icon from serious component library
const GearIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
)

/** A persistent settings entry point */
export function SettingsButton() {
  const auth = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await auth.removeUser()
    signOutRedirect()
  }

  return (
    <Popover
      trigger={
        <button type="button" className={styles.button} aria-label="Settings">
          <GearIcon />
        </button>
      }
    >
      <div className={styles.content}>
        {auth.isAuthenticated && (
          <>
            <div className={styles.title}>Progress</div>
            <Button size="sm" variant="outline" fullWidth onClick={() => navigate('/achievements')}>
              View Achievements
            </Button>

            <div className={styles.title} style={{ marginTop: 16 }}>More</div>
            <Button size="sm" variant="outline" fullWidth onClick={() => navigate('/settings')}>
              Options
            </Button>
          </>
        )}

        <div className={styles.title} style={{ marginTop: auth.isAuthenticated ? 16 : 0 }}>Account</div>
        {auth.isAuthenticated ? (
          <>
            <p className={styles.accountEmail}>{auth.user?.profile.email}</p>
            <Button size="sm" variant="outline" fullWidth onClick={() => void handleSignOut()}>
              Sign out
            </Button>
          </>
        ) : (
          <Button size="sm" variant="outline" fullWidth onClick={() => auth.signinPopup()}>
            Sign in
          </Button>
        )}
      </div>
    </Popover>
  )
}
