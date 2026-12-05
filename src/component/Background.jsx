import ConnectedDotsBackground from './Particles'

const GLOW = '#94f6db'

// Fixed galaxy background: particles, glowing curves and a diffuse glow.
const Background = () => (
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-black">
        <ConnectedDotsBackground />

        <svg
            className="absolute inset-0 w-full h-full opacity-80 pointer-events-none translate-y-40"
            viewBox="0 0 1440 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="customGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={GLOW} stopOpacity="0" />
                    <stop offset="50%" stopColor={GLOW} stopOpacity="1" />
                    <stop offset="100%" stopColor={GLOW} stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            <path
                d="M-100 300 C 200 100, 1000 500, 1600 200"
                stroke="url(#customGradient)"
                strokeWidth="4"
                filter="url(#glow)"
                className="animate-pulse"
            />
            <path
                d="M-100 320 C 300 150, 1100 450, 1600 250"
                stroke={GLOW}
                strokeWidth="1"
                strokeOpacity="0.5"
            />
        </svg>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] h-[150px] bg-[#94f6db]/20 blur-[100px] rounded-full pointer-events-none" />
    </div>
)

export default Background
