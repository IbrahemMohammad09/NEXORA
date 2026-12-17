import SectionTitle from '../component/SectionTitle'
import Reveal from '../component/Reveal'
import { features, process, tech, industries } from '../data/content'

const card = 'p-6 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/10 transition-all duration-500 hover:-translate-y-1 hover:border-[#94f6db]/30 hover:shadow-[0_0_40px_rgba(148,246,219,0.08)]'

export const WhyUs = () => (
    <section className="mt-28">
        <SectionTitle badge="Why NEXORA" title="Technology you can rely on" subtitle="What you get when you work with us." />
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 100}>
                    <div className={`${card} h-full`}>
                        <Icon className="w-10 h-10 text-[#94f6db]" />
                        <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                        <p className="mt-2 text-gray-400 text-sm leading-relaxed">{text}</p>
                    </div>
                </Reveal>
            ))}
        </div>
    </section>
)

export const Process = () => (
    <section className="mt-28">
        <SectionTitle badge="How we work" title="From idea to launch in four steps" />
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 100}>
                    <div className={`${card} h-full text-center`}>
                        <div className="mx-auto w-14 h-14 flex items-center justify-center rounded-full border border-[#94f6db]/30 bg-[#94f6db]/10">
                            <Icon className="text-[#94f6db]" />
                        </div>
                        <div className="mt-4 text-xs tracking-widest text-[#94f6db]">STEP {i + 1}</div>
                        <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                        <p className="mt-2 text-gray-400 text-sm">{text}</p>
                    </div>
                </Reveal>
            ))}
        </div>
    </section>
)

export const TechAndIndustries = () => (
    <section className="mt-28">
        <SectionTitle badge="Tech & industries" title="Modern tools, real-world results" />
        <Reveal className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-3">
            {tech.map((t) => (
                <span key={t} className="px-5 py-2 rounded-full border border-[#94f6db]/30 bg-[#94f6db]/5 text-[#94f6db] text-sm">{t}</span>
            ))}
        </Reveal>
        <Reveal className="max-w-4xl mx-auto px-6 mt-6 flex flex-wrap justify-center gap-3">
            {industries.map((t) => (
                <span key={t} className="px-5 py-2 rounded-full border border-white/15 text-gray-300 text-sm">{t}</span>
            ))}
        </Reveal>
    </section>
)
