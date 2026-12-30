/**
 * The website is static. Anything that needs the real app (signing in,
 * buying, sign-up forms) sends the visitor to the matching app page.
 */
export const APP_URL = 'https://app.productkind.com'

/** The app URL for a path, e.g. "/auth?mode=signin". */
export const appUrl = (path: string) => `${APP_URL}${path}`

export const CONTACT_EMAIL = 'hello@productkind.com'
