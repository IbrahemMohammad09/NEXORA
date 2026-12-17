import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import { faqs } from '../data/content'

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section className="mt-28">
            <SectionTitle badge="FAQ" title="Frequently asked questions" subtitle="Quick answers to common questions." />
            <Reveal className="max-w-3xl mx-auto px-6 flex flex-col gap-3">
                {faqs.map(({ q, a }, i) => {
                    const open = openIndex === i
                    return (
                        <div key={q} className="rounded-xl bg-slate-900/60 backdrop-blur-sm border border-white/10 overflow-hidden">
                            <button
                                type="button"
                                aria-expanded={open}
                                onClick={() => setOpenIndex(open ? -1 : i)}
                                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-medium hover:text-[#94f6db] transition-colors"
                            >
                                {q}
                                <ChevronDown className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-[#94f6db]' : ''}`} />
                            </button>
                            <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                                <p className="overflow-hidden px-6 text-gray-400 leading-relaxed">
                                    <span className="block pb-4">{a}</span>
                                </p>
                            </div>
                        </div>
                    )
                })}
            </Reveal>
        </section>
    )
}

export default Faq
