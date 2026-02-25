import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Homepage";
import DefaultLayout from "./layouts/DefaultLayout"
import GameDetailPage from "./pages/GameDetailPage";
import { GamesProvider } from "./contexts/GamesContext";
import WorkInProgressPage from "./pages/WorkInProgressPage";
import ErrorPage from "./pages/ErrorPage";

function App() {

  return (
    <>
      <GamesProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/games/:id" element={<GameDetailPage />} />
              <Route path="/about" element={<WorkInProgressPage />} />
              <Route path="/genres" element={<WorkInProgressPage />} />
              <Route path="/platforms" element={<WorkInProgressPage />} />
              <Route path="/news" element={<WorkInProgressPage />} />
              <Route path="*" element={<ErrorPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </GamesProvider>
    </>
  )



}

export default App
