import GlowButton from './GlowButton'
import Reveal from './Reveal'

const CtaBand = ({ title = 'Ready to build something great?', text = "Tell us about your project and we'll show you how NEXORA can help." }) => (
    <Reveal className="mt-28 px-6">
        <div className="max-w-4xl mx-auto text-center p-10 md:p-14 rounded-3xl border border-[#94f6db]/20 bg-gradient-to-b from-[#94f6db]/10 to-transparent backdrop-blur-sm">
            <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
            <p className="mt-4 mb-8 text-gray-300/90">{text}</p>
            <GlowButton to="/contact" className="px-10 py-3 text-lg">Start your project</GlowButton>
        </div>
    </Reveal>
)

export default CtaBand
