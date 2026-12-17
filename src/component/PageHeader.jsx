const PageHeader = ({ badge, title, subtitle }) => (
    <header className="text-center px-6 mt-10 mb-16 max-w-3xl mx-auto">
        <span className="inline-block mb-5 px-4 py-1 text-sm rounded-full border border-[#94f6db]/30 bg-[#94f6db]/10 text-[#94f6db]">
            {badge}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
        <p className="mt-5 text-lg text-gray-300/90 leading-relaxed">{subtitle}</p>
    </header>
)

export default PageHeader
