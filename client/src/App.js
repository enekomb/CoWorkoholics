import NotFound from "./pages/error/NotFound";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Map from "./pages/rooms-map";
import About from "./pages/about";
import Calendar from "./pages/calendar";
import Events from "./pages/events";
import { useState, useEffect } from "react";
import"./App.css"
import AvailableRoom from "./pages/availableRooms";

function App() {
    let [user, setUser] = useState(undefined);
    useEffect(() => {
    }, [user]);

    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/map" element={<Map />} />
                    <Route path="/available" element={<AvailableRoom />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route element={<Events user={user} setUser={setUser} />}/>
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
