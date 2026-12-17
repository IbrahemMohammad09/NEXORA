import { Link, useParams } from 'react-router-dom'
import { Check, ArrowLeft } from 'lucide-react'
import PageHeader from '../component/PageHeader'
import Reveal from '../component/Reveal'
import CtaBand from '../component/CtaBand'
import { Process } from '../sections/Highlights'
import NotFound from './NotFound'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { solutions } from '../data/solutions'

const ServiceDetail = () => {
    const { slug } = useParams()
    const service = solutions.find((s) => s.slug === slug)
    useDocumentTitle(service ? service.title : 'Service not found')

    if (!service) return <NotFound />

    const { title, description, overview, details, benefits, cardIcon: Icon } = service
    const others = solutions.filter((s) => s.slug !== slug)

    return (
        <>
            <PageHeader badge="Service" title={title} subtitle={description} />
            <section className="max-w-5xl mx-auto px-6">
                <Link to="/services" className="inline-flex items-center gap-1 mb-6 text-gray-400 hover:text-[#94f6db] transition-colors">
                    <ArrowLeft size={16} /> All services
                </Link>
                <Reveal>
                    <div className="p-8 md:p-10 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/10 flex flex-col md:flex-row gap-8">
                        <Icon className="w-16 h-16 shrink-0 text-[#94f6db]" />
                        <div>
                            <h2 className="text-2xl font-semibold">Overview</h2>
                            <p className="mt-3 text-gray-300 leading-relaxed">{overview}</p>
                        </div>
                    </div>
                </Reveal>
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                    {[['What is included', details], ['Why it matters', benefits]].map(([heading, items], i) => (
                        <Reveal key={heading} delay={i * 100}>
                            <div className="h-full p-8 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/10">
                                <h3 className="text-xl font-semibold mb-4">{heading}</h3>
                                <ul className="flex flex-col gap-3 text-gray-300">
                                    {items.map((d) => (
                                        <li key={d} className="flex items-start gap-2">
                                            <Check size={18} className="mt-1 shrink-0 text-[#94f6db]" /> {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
            <Process />
            <section className="max-w-5xl mx-auto px-6 mt-20">
                <h2 className="text-2xl font-semibold mb-6 text-center">Other services</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    {others.map((o) => (
                        <Link key={o.slug} to={`/services/${o.slug}`} className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-[#94f6db]/30 transition-colors">
                            <h3 className="font-semibold text-[#94f6db]">{o.title}</h3>
                            <p className="mt-1 text-sm text-gray-400">{o.description}</p>
                        </Link>
                    ))}
                </div>
            </section>
            <CtaBand />
        </>
    )
}

export default ServiceDetail
