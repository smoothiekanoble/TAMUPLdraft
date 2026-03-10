import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Team from "./pages/Team"
import Events from "./pages/Events"
import Join from "./pages/Join"
import Sponsors from "./pages/Sponsors"
import Contact from "./pages/Contact"
import Variants from "./pages/Variants"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/events" element={<Events />} />
          <Route path="/join" element={<Join />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/variants" element={<Variants />} />
        </Route>
      </Routes>
    </Router>
  )
}
