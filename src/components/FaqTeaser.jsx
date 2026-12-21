import { Link } from '../lib/router'
import { SectionHead } from './SectionHead'
import { FaqAccordion } from './FaqAccordion'
import { IconArrowRight } from './Icons'
import { FAQ_ITEMS } from '../lib/faq'
import { SECTION_IDS } from '../lib/navigation'

import './FAQ.css'

/**
 * The homepage FAQ.
 *
 * The homepage shows the first six questions. The remaining three, and the
 * full set, live on /faq and are reached from the button below.
 *
 * Deliberately emits no FAQPage structured data; the full set lives on /faq
 * and carries the schema there.
 */
export function FaqTeaser() {
  return (
    <section id={SECTION_IDS.faq} className="section faq" aria-labelledby="faq-title">
      <div className="container">
        <SectionHead id="faq-title" title="FAQs" />

        <FaqAccordion items={FAQ_ITEMS} limit={6} />

        <p className="faq__more">
          <Link to="/faq" className="btn btn--primary">
            Read All FAQs
            <IconArrowRight size={18} className="btn__icon" />
          </Link>
        </p>
      </div>
    </section>
  )
}

export default FaqTeaser
