import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { GamesContext } from "../contexts/GamesContext";

function GameDetailPage() {

    const { id } = useParams();
    const { games, loading } = useContext(GamesContext);

    if (loading) return <p>Caricamento...</p>

    const game = games.find(game => game.id === parseInt(id))

    if (!game) return <p>Gioco non trovato</p>

    return (
        <div className="container my-5">

            <h1 className="text-center mb-4 ">{game.name}</h1>

            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">

                        <div style={{ height: "350px", overflow: "hidden" }}>
                            <img
                                src={`http://localhost:8000/storage/${game.cover_image}`}
                                alt={game.name}
                                className="w-100 h-100"
                                style={{ objectFit: "cover" }}
                            />
                        </div>

                        <div className="card-body">

                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <h3 className="card-title mb-0">{game.name}</h3>
                            </div>

                            <p className="mb-1"><strong>Sviluppatore:</strong> {game.developer}</p>
                            <p className="mb-3"><strong>Anno di rilascio:</strong> {game.release_year}</p>

                            <hr />

                            <div className="mb-3">
                                <h6>Generi:</h6>
                                {game.genres?.length ? (
                                    game.genres.map(genre => (
                                        <span key={genre.id} className="badge bg-primary me-1">{genre.name}</span>
                                    ))
                                ) : <span className="text-muted">Nessuno</span>}
                            </div>

                            <div className="mb-4">
                                <h6>Piattaforme:</h6>
                                {game.platforms?.length ? (
                                    game.platforms.map(platform => (
                                        <span key={platform.id} className="badge bg-secondary me-1">{platform.name}</span>
                                    ))
                                ) : <span className="text-muted">Nessuna</span>}
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-3">
                        <Link to="/" className="btn btn-primary">
                            ← Torna alla lista
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GameDetailPage;