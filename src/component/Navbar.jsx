import { useEffect, useState, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import logo from '../assets/logo.png'
import GlowButton from './GlowButton'
import { solutions } from '../data/solutions'

const linkClass = 'relative cursor-pointer text-amber-50/80 hover:text-amber-50 transition-all duration-300 group'
const underline = 'absolute -bottom-1 left-0 h-[1px] bg-green-400 transition-all duration-300'

const SolutionsMenu = ({ className }) => (
    <div className={`w-60 bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-xl p-2 shadow-2xl z-50 ${className}`}>
        <ul className="space-y-1">
            {solutions.map(({ title, menuIcon: Icon }) => (
                <li key={title} className="flex px-4 py-2 hover:bg-green-400/20 hover:text-green-400 rounded-lg transition-colors duration-200">
                    <Icon className="mr-1" /> {title}
                </li>
            ))}
        </ul>
    </div>
)

const PlainLinks = () => (
    <>
        {['About', 'Contact'].map((name) => (
            <div key={name} className={linkClass}>
                {name}
                <span className={`${underline} w-0 group-hover:w-full`} />
            </div>
        ))}
    </>
)

const Navbar = () => {
    const [isMobile, setIsMobile] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const media = window.matchMedia('(max-width: 768px)')
        setIsMobile(media.matches)
        const listener = (e) => setIsMobile(e.matches)
        media.addEventListener('change', listener)
        return () => media.removeEventListener('change', listener)
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <nav>
            <div className="relative z-50 flex w-full justify-between items-center p-6">
                <div className="flex">
                    <img className="h-18 w-18" src={logo} alt="NEXORA logo" />
                    <span className="font-open mt-4 text-[30px]">NEXORA</span>
                </div>

                {isMobile ? (
                    <div />
                ) : (
                    <div className="flex gap-4">
                        <div className={linkClass}>
                            <div className="flex items-center">
                                Solutions
                                <ChevronDown className="px-1 transition-transform duration-300 group-hover:rotate-180" />
                            </div>
                            <span className={`${underline} w-0 group-hover:w-full`} />
                            <SolutionsMenu className="absolute top-full left-0 mt-2 invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
                        </div>
                        <PlainLinks />
                    </div>
                )}

                <GlowButton className="flex px-5 py-1 text-xl">
                    start <ChevronDown className="pt-1" />
                </GlowButton>
            </div>

            {isMobile && (
                <div className="flex items-center justify-center gap-4">
                    <div ref={dropdownRef} className={linkClass}>
                        <div onClick={() => setMenuOpen((open) => !open)} className="flex items-center">
                            Solutions
                            <ChevronDown className={`px-1 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`} />
                        </div>
                        <span className={`${underline} ${menuOpen ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                        {menuOpen && <SolutionsMenu className="absolute top-full left-0 mt-2" />}
                    </div>
                    <PlainLinks />
                </div>
            )}
        </nav>
    )
}

export default Navbar
