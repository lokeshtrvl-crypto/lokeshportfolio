import React from 'react'

const Aboutme = () => {
    return (
        <section id="aboutme">
            <nav>
                <h1 className="h1-font">ABOUT ME</h1>
                <p className="h2-Font">I'm a communication designer who's main focus is to bring creativity into impactful digital experiences</p>
                <h2 className="h1-font">SKILLS</h2>
                <ul className="h2-Font">
                    {[
                        {label: "Video Editing", href: "#video_editing"},
                        {label: "Videography", href: "#videography"},
                        {label: "Photoshop", href: "#photoshop"},
                        {label: "Motion graphics", href: "#motion_graphics"},
                        {label: "3D", href: "#3D"},

                    ].map((link ) => (
                        <li key={link.label}>
                            <a href={link.href}>
                                <span>{link.label}</span>
                                </a>
                        </li>
                    ))
                    }
                </ul>

            </nav>
        </section>
    )
}
export default Aboutme
