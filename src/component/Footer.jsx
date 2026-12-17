import { Link } from 'react-router-dom'
import { navLinks } from '../data/links'

const Footer = () => (
    <footer className="mt-24 border-t border-white/10 py-8 px-6 text-sm text-gray-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} NEXORA. All rights reserved.</span>
            <nav className="flex gap-6">
                {navLinks.map(({ label, to }) => (
                    <Link key={to} to={to} className="hover:text-[#94f6db] transition-colors">
                        {label}
                    </Link>
                ))}
            </nav>
        </div>
        <div className="max-w-6xl mx-auto mt-4 flex justify-center md:justify-end gap-6 text-xs text-gray-500">
            <Link to="/privacy" className="hover:text-[#94f6db] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#94f6db] transition-colors">Terms of Service</Link>
        </div>
    </footer>
)

export default Footer
