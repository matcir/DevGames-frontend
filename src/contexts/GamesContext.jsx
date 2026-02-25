import { createContext, useState, useEffect } from "react";

export const GamesContext = createContext();

export function GamesProvider({ children }) {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:8000/api/games")
            .then(res => res.json())
            .then(data => {
                setGames(data.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <GamesContext.Provider value={{ games, loading }}>
            {children}
        </GamesContext.Provider>
    );
}