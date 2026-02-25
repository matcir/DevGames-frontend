import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="text-center py-5">
            <h1 className="display-1 fw-bold">404</h1>
            <p className="fs-5 mb-4">
                Game Over. Pagina non trovata.
            </p>

            <Link to="/" className="btn btn-primary">
                Torna alla Home
            </Link>
        </div>
    );
}

export default NotFoundPage;
