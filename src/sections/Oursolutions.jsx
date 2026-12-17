import Solutionscard from '../component/Solutionscard'
import GlowButton from '../component/GlowButton'

const Oursolutions = () => (
    <section className="flex flex-col items-center justify-center w-full overflow-hidden">
        <h2 className="text-[28px] md:text-[40px] mb-12 font-bold text-white">
            Our Solutions
        </h2>

        <div className="w-full flex justify-center">
            <Solutionscard />
        </div>

        <div className="flex flex-col items-center px-6 mt-10 text-center max-w-4xl">
            <h2 className="text-[24px] md:text-[40px] leading-tight text-white">
                Start Using Nexora to Scale and
            </h2>
            <h2 className="text-[24px] md:text-[40px] leading-tight mb-8 text-white">
                Automate Your Business
            </h2>
            <GlowButton to="/contact">Get Started</GlowButton>
        </div>
    </section>
)

export default Oursolutions
