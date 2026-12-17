import { solutions } from '../data/solutions'
import GlowButton from './GlowButton'

const SolutionsCard = () => (
    <div className="flex flex-row flex-wrap justify-center overflow-hidden">
        {solutions.map(({ slug, title, description, cardIcon: Icon }) => (
            <div
                key={title}
                className="group mb-8 relative p-[1px] rounded-2xl
                    bg-gradient-to-r from-blue-400/10 via-transparent to-blue-400/10
                    mx-4 transition-all duration-1000 w-80
                    hover:scale-[1.01] hover:-translate-y-2
                    hover:shadow-[0_0_50px_rgba(56,189,248,0.15)]"
            >

                <div className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-slate-900/60 backdrop-blur-sm border border-white/5 transition-all duration-500 ease-out transform-gpu">
                    <Icon className="w-16 h-16" style={{ color: '#94f6db', filter: 'drop-shadow(0 0 8px rgba(148,246,219,0.4))' }} />
                    <h2 className="text-xl font-semibold text-white mt-4 transition-colors group-hover:text-[#94f6db]">
                        {title}
                    </h2>
                    <p className="text-gray-400 mt-3 mb-6 transition-colors group-hover:text-gray-200">
                        {description}
                    </p>
                    <GlowButton to={`/services/${slug}`}>Learn More</GlowButton>
                </div>
            </div>
        ))}
    </div>
)

export default SolutionsCard
