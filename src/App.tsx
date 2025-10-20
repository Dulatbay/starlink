import {Route, Routes} from "react-router-dom";
import MainPage from "./pages/MainPage.tsx";
import LanguageSync from "./LanguageSync";

function App() {
    return (
        <>
            <LanguageSync />
            <Routes>
                <Route path="/" element={<MainPage />} />
                <Route path="/kk" element={<MainPage />} />
            </Routes>
        </>
    )
}

export default App
