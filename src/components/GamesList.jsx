import { useContext } from "react";
import GameCard from "./GameCard"
import { GamesContext } from "../contexts/GamesContext";

function GamesList() {

    const { loading, games } = useContext(GamesContext)

    if (loading) {
        return <p>Caricamento...</p>
    }

    return (
        <>
            {games.map(game => (
                <GameCard key={game.id} game={game} />
            ))}
        </>
    )
}

export default GamesList;