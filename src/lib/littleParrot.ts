/**
 * This site is a static product mock-up. Anything that needs the real app
 * (signing in, buying, sign-up forms) sends the visitor to the matching
 * Little Parrot page instead.
 */
export const LITTLE_PARROT_URL = 'https://littleparrot.app'

/** The Little Parrot URL for an app path, e.g. "/auth?mode=signin". */
export const littleParrotUrl = (path: string) => `${LITTLE_PARROT_URL}${path}`

export const CONTACT_EMAIL = 'hello@productkind.com'
