import './App.css'
import Home from './pages/Home'
import Background from './component/Background'

export default function App() {
    return (
        <>
            <Background />
            <main className="relative text-white pb-30">
                <Home />
            </main>
        </>
    )
}
