import Homepage from './pages/homepage'
import { PlacePage } from './pages/PlacePage'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path="/place/:name" element={<PlacePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
