import React from "react";
import "./navbar.css";

function NavBar() {
    return (
        <div className="navbar">
            <div id="app-icon"></div>
            <nav className="pages-menu">
                <div><a href="">Mis experiencias</a></div>
                <div><a href=""> evaluar mi cv</a></div>
                <div><a href="">Revisar vacantes</a></div>
            </nav>
            <div></div>
        </div>
    )
}

export default NavBar;