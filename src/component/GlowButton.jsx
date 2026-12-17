import { Link } from 'react-router-dom'

const base = `
    relative inline-block text-white font-medium rounded-xl text-center
    border border-emerald-500/30
    shadow-[0_0_15px_rgba(16,185,129,0.1)]
    transition-all duration-300 ease-in-out
    hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(52,211,153,0.4)]
    hover:scale-105 active:scale-95
    before:absolute before:inset-0 before:rounded-xl
    before:bg-gradient-to-b before:from-white/10 before:to-transparent
    before:pointer-events-none
    bg-gradient-to-t from-green-400/10 to-green-400/40
`

// Pass `to` to render a router link, otherwise a plain button.
const GlowButton = ({ children, className = 'px-8 py-2 text-xl', to, ...props }) =>
    to ? (
        <Link to={to} className={`${base} ${className}`} {...props}>
            {children}
        </Link>
    ) : (
        <button type="button" className={`${base} ${className}`} {...props}>
            {children}
        </button>
    )

export default GlowButton
