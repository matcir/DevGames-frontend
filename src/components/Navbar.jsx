import { Link } from "react-router-dom"

function Navbar() {
    return (
        //PRIMA
        // <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        //     <div className="container">
        //         <Link to="/" className="navbar-brand" href="/">Giochi</Link>

        //         <div className="collapse navbar-collapse">
        //             <ul className="navbar-nav ms-auto">
        //                 <li className="nav-item">
        //                     <Link to="/" className="nav-link" href="/">Home</Link>
        //                 </li>
        //             </ul>
        //         </div>
        //     </div>
        // </nav>

        //SECONDA
        <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    🎮 DevGames
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">
                    <ul className="navbar-nav ms-auto gap-2">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/games">
                                Giochi
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/platforms">
                                Piattaforme
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/genres">
                                Generi
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/news">
                                Novità
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/about">
                                About
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar