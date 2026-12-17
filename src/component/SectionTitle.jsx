const SectionTitle = ({ badge, title, subtitle }) => (
    <div className="text-center max-w-2xl mx-auto mb-12 px-6">
        {badge && (
            <span className="inline-block mb-4 px-4 py-1 text-sm rounded-full border border-[#94f6db]/30 bg-[#94f6db]/10 text-[#94f6db]">
                {badge}
            </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-4 text-gray-300/90 leading-relaxed">{subtitle}</p>}
    </div>
)

export default SectionTitle
