import Herosection from '../sections/Herosection'
import Oursolutions from '../sections/Oursolutions'
import { WhyUs, Process, TechAndIndustries } from '../sections/Highlights'
import Faq from '../component/Faq'
import CtaBand from '../component/CtaBand'
import useDocumentTitle from '../hooks/useDocumentTitle'

const Home = () => {
    useDocumentTitle('')
    return (
        <>
            <Herosection />
            <Oursolutions />
            <WhyUs />
            <Process />
            <TechAndIndustries />
            <Faq />
            <CtaBand />
        </>
    )
}

export default Home
