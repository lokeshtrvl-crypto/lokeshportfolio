import React from 'react'

const Navbar = () => {
    return (
        <header>
            <nav>
                <div className="h1-font">
                    <h2>T. Lokesh Kumar</h2>
                </div>

                    <ul className="h2-font">
                        {[
                            { label: "Home", href: "#home" },
                            { label: "Work", href: "#work" },
                            { label: "About me", href: "#aboutme" },
                            { label: "Contact", href: "#contact" },

                        ].map((link) => (
                            <li key={link.label}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>


            </nav>
        </header>
    )
}
export default Navbar
