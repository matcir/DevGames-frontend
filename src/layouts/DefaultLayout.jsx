import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function defaultLayout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>
        </>
    )
}

export default defaultLayout;