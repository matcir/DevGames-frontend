import { Link } from "react-router-dom"

function GameCard({ game }) {
    return (
        <>
            <div className="col-md-3 mb-4">
                <div className="card h-100">

                    <div style={{ height: "200px", overflow: "hidden" }}>
                        <img
                            src={`http://localhost:8000/storage/${game.cover_image}`}
                            alt={game.name}
                            className="w-100 h-100"
                            style={{ objectFit: "cover" }}
                        />
                    </div>

                    <div className="card-body d-flex flex-column">
                        <h5 className="card-title">{game.name}</h5>
                        <span className="card-text">{game.developer}</span>
                        <span className="card-text">{game.release_year}</span>

                        <div className="mt-auto">
                            <Link to={`/games/${game.id}`} className="btn btn-primary w-100 mt-3">
                                Dettagli
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default GameCard;