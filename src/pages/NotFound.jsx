import GlowButton from '../component/GlowButton'
import useDocumentTitle from '../hooks/useDocumentTitle'

const NotFound = () => {
    useDocumentTitle('Page not found')
    return (
    <section className="text-center mt-24 px-6">
        <h1 className="text-6xl font-bold text-[#94f6db]">404</h1>
        <p className="mt-4 mb-8 text-gray-300">This page doesn't exist.</p>
        <GlowButton to="/">Back home</GlowButton>
    </section>
    )
}

export default NotFound
