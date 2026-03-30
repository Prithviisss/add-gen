import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Create from "./pages/Create"
import Community from "./pages/Community"
import Dashboard from "./pages/Dashboard"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import LenisScroll from "./components/Lenis"

export default function App() {
    return (
        <>
            <Navbar />
            <LenisScroll />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create" element={<Create />} />
                <Route path="/community" element={<Community />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
            <Footer />
        </>
    )
}