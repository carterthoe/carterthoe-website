import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Pages
import { HomePage } from './pages/HomePage.jsx'
import { ComputerSciencePage } from './pages/ComputerSciencePage.jsx';
import { MarketingPage } from './pages/MarketingPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

// Navbar
import { Navbar } from './components/Navbar.jsx';

function App() {
    return (
        <BrowserRouter>
            <div class="border">
                <Navbar />

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/computer-science" element={<ComputerSciencePage />} />
                    <Route path="/marketing" element={<MarketingPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>

                <Navbar />
            </div>
        </BrowserRouter>
    );
}

export default App
