import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import GlowButton from './GlowButton'
import { navLinks } from '../data/links'

const linkClass = ({ isActive }) =>
    `relative group transition-colors duration-300 ${isActive ? 'text-[#94f6db]' : 'text-amber-50/80 hover:text-amber-50'}`

const Underline = () => (
    <span className="absolute -bottom-1 left-0 h-[1px] w-0 group-hover:w-full bg-green-400 transition-all duration-300" />
)

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    return (
        <nav className="relative z-50">
            <div className="flex w-full justify-between items-center p-6">
                <Link to="/" onClick={close} className="flex items-center">
                    <img className="h-16 w-16" src={logo} alt="NEXORA logo" />
                    <span className="font-open text-[30px]">NEXORA</span>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(({ label, to }) => (
                        <NavLink key={to} to={to} end className={linkClass}>
                            {label}
                            <Underline />
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <GlowButton to="/contact" className="hidden sm:block px-5 py-1 text-lg">
                        Get Started
                    </GlowButton>
                    <button
                        type="button"
                        className="md:hidden p-2 text-white"
                        aria-label="Toggle menu"
                        aria-expanded={open}
                        onClick={() => setOpen((o) => !o)}
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {open && (
                <div className="md:hidden mx-6 mb-4 p-4 rounded-xl bg-slate-900/95 backdrop-blur-md border border-white/10 flex flex-col gap-1">
                    {navLinks.map(({ label, to }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end
                            onClick={close}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-lg transition-colors ${isActive ? 'bg-green-400/20 text-[#94f6db]' : 'text-amber-50/80 hover:bg-white/5'}`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                    <GlowButton to="/contact" onClick={close} className="mt-2 px-5 py-2">
                        Get Started
                    </GlowButton>
                </div>
            )}
        </nav>
    )
}

export default Navbar
