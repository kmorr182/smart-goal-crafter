import { useEffect } from 'react'

const SITE_URL = 'https://smartgoalcrafter.com'

/**
 * Sets this route's own <title>, meta-description, and canonical link while mounted, restoring
 * index.html's defaults on unmount. Client-side only: Googlebot renders JS and reads the final
 * DOM, so this is enough for search results, but a crawler that doesn't execute JS (social-share
 * bots like Facebook's or Slack's) still sees index.html's static tags for every route.
 *
 * `canonicalPath` matters beyond just correctness-for-its-own-sake: index.html's canonical tag
 * is hardcoded to "/", so without this every route asserts the homepage is its "real" URL —
 * which tells Google to fold the page into the homepage instead of indexing it separately.
 */
export function useDocumentTitle(title: string, description?: string, canonicalPath?: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const descriptionMeta = document.querySelector('meta[name="description"]')
    const previousDescription = descriptionMeta?.getAttribute('content') ?? null
    if (description && descriptionMeta) descriptionMeta.setAttribute('content', description)

    const canonicalLink = document.querySelector('link[rel="canonical"]')
    const previousCanonical = canonicalLink?.getAttribute('href') ?? null
    if (canonicalPath && canonicalLink) canonicalLink.setAttribute('href', `${SITE_URL}${canonicalPath}`)

    return () => {
      document.title = previousTitle
      if (descriptionMeta && previousDescription !== null) descriptionMeta.setAttribute('content', previousDescription)
      if (canonicalLink && previousCanonical !== null) canonicalLink.setAttribute('href', previousCanonical)
    }
  }, [title, description, canonicalPath])
}
