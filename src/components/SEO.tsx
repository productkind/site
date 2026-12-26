import { Head } from 'vite-react-ssg'

interface SEOProps {
  title: string
  description: string
  /** Site-relative path, e.g. "/courses". Pass null on pages that should not
   *  declare a canonical (404s). */
  path: string | null
  type?: 'website' | 'article'
  jsonLd?: object | object[]
  /** When true, sets robots noindex,nofollow. */
  noIndex?: boolean
  /** Site-relative or absolute share image. Defaults to the site-wide card. */
  image?: string | null
}

export const SITE_URL = 'https://productkind.com'
const DEFAULT_IMAGE = '/assets/og-image.png'

export const SEO = ({
  title,
  description,
  path,
  type = 'website',
  jsonLd,
  noIndex = false,
  image,
}: SEOProps) => {
  const url = path === null ? null : `${SITE_URL}${path}`
  const resolved = image || DEFAULT_IMAGE
  const imageUrl = resolved.startsWith('http') ? resolved : `${SITE_URL}${resolved}`
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
      )}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="productkind" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Head>
  )
}
