import React from 'react'
import Navbar from "./components/navbar.jsx";
import Work from "./components/work.jsx";
import Home from "./components/home.jsx";
import Aboutme from "./components/aboutme.jsx";
import Contact from "./components/contact.jsx";


const App = () => {
    return (
        <main>
            <Navbar />
            <Home />
            <Work />
            <Aboutme />
            <Contact/>
        </main>
    )
}
export default App
