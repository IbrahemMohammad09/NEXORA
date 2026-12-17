import { Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../component/PageHeader'
import { solutions } from '../data/solutions'
import { Process, WhyUs } from '../sections/Highlights'
import Faq from '../component/Faq'
import CtaBand from '../component/CtaBand'
import Reveal from '../component/Reveal'
import useDocumentTitle from '../hooks/useDocumentTitle'

const Services = () => {
    useDocumentTitle('Services')
    return (
    <>
        <PageHeader
            badge="Services"
            title="What we build for you"
            subtitle="From custom software to full business automation, we deliver systems that scale with you."
        />
        <section className="max-w-5xl mx-auto px-6 flex flex-col gap-8">
            {solutions.map(({ slug, title, details, cardIcon: Icon, description }) => (
                <Reveal key={title}><article className="p-8 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/10 flex flex-col md:flex-row gap-6 hover:border-[#94f6db]/30 transition-colors">
                    <Icon className="w-14 h-14 shrink-0 text-[#94f6db]" />
                    <div>
                        <h2 className="text-2xl font-semibold">{title}</h2>
                        <p className="mt-2 text-gray-400">{description}</p>
                        <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-gray-300">
                            {details.map((d) => (
                                <li key={d} className="flex items-center gap-2">
                                    <Check size={16} className="text-[#94f6db]" /> {d}
                                </li>
                            ))}
                        </ul>
                        <Link to={`/services/${slug}`} className="mt-5 inline-flex items-center gap-1 text-[#94f6db] hover:gap-2 transition-all">
                            Learn more <ArrowRight size={16} />
                        </Link>
                    </div>
                </article></Reveal>
            ))}
        </section>
        <Process />
        <WhyUs />
        <Faq />
        <CtaBand />
    </>
    )
}

export default Services
