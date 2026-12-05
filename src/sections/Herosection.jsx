import { ArrowRight } from 'lucide-react'
import GlowButton from '../component/GlowButton'
import logo from '../assets/logo.png'

const Herosection = () => (
    <section className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-28 px-6 mt-10 mb-32">
        {/* Left side */}
        <div className="text-center md:text-left max-w-xl">
            <span className="inline-flex items-center gap-2 mb-6 px-4 py-1 text-sm rounded-full border border-[#94f6db]/30 bg-[#94f6db]/10 text-[#94f6db]">
                <span className="w-2 h-2 rounded-full bg-[#94f6db] animate-pulse" />
                Digital Systems & Software
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
                Build{' '}
                <span className="bg-gradient-to-r from-[#94f6db] to-emerald-400 bg-clip-text text-transparent">
                    scalable
                </span>{' '}
                digital platforms
            </h1>

            <p className="mt-6 text-lg text-gray-300/90 leading-relaxed">
                Secure, scalable digital technologies to power modern platforms and enterprises.
            </p>

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                <GlowButton className="flex items-center gap-2 px-8 py-3 text-lg">
                    Get Started <ArrowRight size={20} />
                </GlowButton>
                <button
                    type="button"
                    className="px-8 py-3 text-lg rounded-xl border border-white/15 text-gray-200 transition-all duration-300 hover:border-white/40 hover:bg-white/5"
                >
                    Our Solutions
                </button>
            </div>
        </div>

        {/* Right side */}
        <div className="relative flex items-center justify-center group">
            <div className="absolute w-64 h-64 bg-[#94f6db]/10 blur-[80px] rounded-full animate-pulse" />
            <div className="absolute w-[90%] h-[90%] md:w-[120%] md:h-[120%] border border-[#94f6db]/20 rounded-full border-dashed animate-[spin_10s_linear_infinite] opacity-50" />
            <div className="absolute w-[95%] h-[95%] md:w-[100%] md:h-[100%] border border-[#94f6db]/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-0 md:inset-[-20px] border-l-2 border-[#94f6db]/0 group-hover:border-[#94f6db]/30 transition-all duration-700 rounded-full rotate-45" />
            <div className="absolute inset-0 md:inset-[-20px] border-r-2 border-[#94f6db]/0 group-hover:border-[#94f6db]/30 transition-all duration-700 rounded-full -rotate-45" />
            <img
                className="relative z-10 h-64 md:h-80 w-auto object-contain drop-shadow-[0_0_20px_rgba(148,246,219,0.4)] transition-transform duration-500 group-hover:scale-110"
                src={logo}
                alt="NEXORA logo"
            />
        </div>
    </section>
)

export default Herosection
