import { Link } from "react-router-dom";

function WorkInProgressPage() {
    return (
        <div className="text-center py-5">
            <h1 className="display-4 mb-3">🚧 Coming Soon</h1>

            <p>
                Stiamo lavorando a questa sezione. Torna presto!
            </p>

            <Link to="/" className="btn btn-primary">
                Torna alla Home
            </Link>
        </div>

    );
}

export default WorkInProgressPage;