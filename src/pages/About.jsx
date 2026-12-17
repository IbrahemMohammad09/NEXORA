import { Target, ShieldCheck, Users } from 'lucide-react'
import PageHeader from '../component/PageHeader'
import Reveal from '../component/Reveal'
import CtaBand from '../component/CtaBand'
import { WhyUs, TechAndIndustries } from '../sections/Highlights'
import useDocumentTitle from '../hooks/useDocumentTitle'

const values = [
    { icon: Target, title: 'Our mission', text: 'Give every business secure, scalable digital technology that is simple to run.' },
    { icon: ShieldCheck, title: 'Security first', text: 'Reliability and data protection are built in from the first line of code.' },
    { icon: Users, title: 'Partnership', text: 'We work as an extension of your team, from idea to long-term support.' },
]

// TODO: replace with your real numbers.
const stats = [
    { value: '50+', label: 'Projects delivered' },
    { value: '30+', label: 'Happy clients' },
    { value: '24/7', label: 'Support' },
]

const About = () => {
    useDocumentTitle('About Us')
    return (
        <>
            <PageHeader
                badge="About Us"
                title="We are NEXORA"
                subtitle="A digital systems and software company helping modern platforms and enterprises grow."
            />
            <section className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-6">
                {values.map(({ icon: Icon, title, text }, i) => (
                    <Reveal key={title} delay={i * 100}>
                        <div className="h-full p-8 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/10 text-center hover:border-[#94f6db]/30 transition-colors">
                            <Icon className="w-12 h-12 mx-auto text-[#94f6db]" />
                            <h2 className="mt-4 text-xl font-semibold">{title}</h2>
                            <p className="mt-2 text-gray-400">{text}</p>
                        </div>
                    </Reveal>
                ))}
            </section>
            <Reveal className="max-w-3xl mx-auto px-6 mt-16 grid grid-cols-3 text-center">
                {stats.map(({ value, label }) => (
                    <div key={label}>
                        <div className="text-4xl md:text-5xl font-bold text-[#94f6db]">{value}</div>
                        <div className="mt-1 text-gray-400 text-sm">{label}</div>
                    </div>
                ))}
            </Reveal>
            <WhyUs />
            <TechAndIndustries />
            <CtaBand />
        </>
    )
}

export default About
