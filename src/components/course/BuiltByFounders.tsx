import './BuiltByFounders.css'

const COMPANIES = [
  { name: 'Datadog', logo: '/dd-logo.png', size: 'tall' },
  { name: 'Citrix', logo: '/citrix-logo.png', size: 'short' },
  { name: 'Volkswagen', logo: '/volkswagen-logo.png', size: 'tall' },
  { name: 'Cloudera', logo: '/cloudera-logo.png', size: 'short' },
]

/** "Built by Kinga … and Tamas …, previously at" with the company logos, each named in a tooltip. */
export const BuiltByFounders = () => (
  <div className="built-by">
    <span className="built-by__text">
      Built by Kinga, a lead product manager, and Tamas, a principal software engineer, previously
      at
    </span>
    <div className="built-by__logos">
      {COMPANIES.map((company) => (
        <span key={company.name} className="built-by__company" tabIndex={0}>
          <img
            src={company.logo}
            alt={company.name}
            className={`built-by__logo built-by__logo--${company.size}`}
            loading="lazy"
          />
          <span className="built-by__tooltip" role="tooltip">
            {company.name}
          </span>
        </span>
      ))}
    </div>
  </div>
)
