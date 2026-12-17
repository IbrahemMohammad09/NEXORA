import { useState } from 'react'
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react'
import PageHeader from '../component/PageHeader'
import GlowButton from '../component/GlowButton'
import Faq from '../component/Faq'
import useDocumentTitle from '../hooks/useDocumentTitle'

// TODO: replace with your real contact details.
const EMAIL = 'hello@nexora.com'

const info = [
    { icon: Mail, text: EMAIL },
    { icon: Phone, text: '+1 000 000 0000' },
    { icon: MapPin, text: 'Your City, Country' },
]

const field = 'w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#94f6db]/60 transition-colors'

const Contact = () => {
    useDocumentTitle('Contact Us')
    const [sent, setSent] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        const subject = encodeURIComponent(`Message from ${data.get('name')}`)
        const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`)
        // No backend: open the visitor's mail app with the message prefilled.
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
        setSent(true)
        e.currentTarget.reset()
    }

    return (
        <>
            <PageHeader
                badge="Contact Us"
                title="Let's talk"
                subtitle="Tell us about your project and we'll get back to you."
            />
            <section className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-6">
                    {info.map(({ icon: Icon, text }) => (
                        <div key={text} className="flex items-center gap-4 text-gray-300">
                            <span className="p-3 rounded-xl bg-[#94f6db]/10 border border-[#94f6db]/30">
                                <Icon className="text-[#94f6db]" size={20} />
                            </span>
                            {text}
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input className={field} name="name" placeholder="Your name" required />
                    <input className={field} name="email" type="email" placeholder="Your email" required />
                    <textarea className={field} name="message" rows="5" placeholder="Your message" required />
                    <GlowButton type="submit" className="px-8 py-3 text-lg">Send message</GlowButton>
                    {sent && (
                        <p className="flex items-center gap-2 text-[#94f6db]">
                            <CheckCircle size={18} /> Thanks! Your mail app should open with the message.
                        </p>
                    )}
                </form>
            </section>
            <Faq />
        </>
    )
}

export default Contact
