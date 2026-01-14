import './App.css'
import Navbar from "./layout/Navbar.tsx";
import Footer from "./layout/Footer.tsx";
import Home from "./components/home/Home.tsx"
import BoardTable from "./components/board/BoardTable.tsx";
import AboutTable from "./components/about/AboutTable.tsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EditBoard from "./components/board/EditBoard.tsx";
import OlMap from "./components/map/OlMap.tsx";


function App() {
    return (
        <>
            <Router>
                <Navbar />
                <div className="max-w-screen-xl mx-auto px-4">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<AboutTable />} />
                        <Route path="/board" element={<BoardTable />} />
                        <Route path="/map" element={<OlMap />} />
                        <Route path="/editBoard" element={<EditBoard />} />
                    </Routes>
                </div>
                <Footer />
            </Router>
        </>
    );
}


export default App
