import PageHeader from '../component/PageHeader'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { legal } from '../data/legal'

const Legal = ({ type }) => {
    const { title, subtitle, sections } = legal[type]
    useDocumentTitle(title)

    return (
        <>
            <PageHeader badge="Legal" title={title} subtitle={subtitle} />
            <article className="max-w-3xl mx-auto px-6 flex flex-col gap-8">
                {sections.map(([heading, text], i) => (
                    <section key={heading}>
                        <h2 className="text-xl font-semibold text-[#94f6db]">{i + 1}. {heading}</h2>
                        <p className="mt-2 text-gray-300 leading-relaxed">{text}</p>
                    </section>
                ))}
                <p className="text-sm text-gray-500">Last updated: {new Date().getFullYear()}</p>
            </article>
        </>
    )
}

export default Legal
