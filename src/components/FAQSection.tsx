import './FAQSection.css'

import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export interface FaqItem {
  value: string
  question: string
  answer: ReactNode
}

interface FAQSectionProps {
  items: FaqItem[]
  className?: string
  /** Replaces the default bordered card look of each item. */
  itemClassName?: string
  /** Groups the items so only one is open at a time. Give each FAQ on a page its own name. */
  name?: string
}

/**
 * Native <details>, so every answer stays in the prerendered HTML and opens
 * without JavaScript.
 */
export const FAQSection = ({
  items,
  className = '',
  itemClassName = 'faq__item--card',
  name = 'faq',
}: FAQSectionProps) => (
  <div className={`faq ${className}`}>
    {items.map((item) => (
      <details key={item.value} name={name} className={`faq__item ${itemClassName}`}>
        <summary className="faq__summary">
          <h3 className="faq__question">{item.question}</h3>
          <ChevronDown className="faq__chevron" aria-hidden="true" />
        </summary>
        <div className="faq__answer">{item.answer}</div>
      </details>
    ))}
  </div>
)
