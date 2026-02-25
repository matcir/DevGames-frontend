import GamesList from "../components/GamesList"

function HomePage() {
    return (
        <>
            <div className="hero">
                <h1 className="hero-text">Entra nel mondo <br /> dei giochi <br /> che ami</h1>
            </div>

            <div className="container py-4">
                <h1 className="text-center mb-4">
                    I nostri giochi
                </h1>
                <div className="row">
                    <GamesList />
                </div>
            </div>
        </>
    )
}

export default HomePage