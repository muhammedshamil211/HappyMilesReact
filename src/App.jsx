import Homepage from './pages/homepage'
import { PlacePage } from './pages/PlacePage'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PlaceProvider } from './context/PlaceContext';
import { LoginProvider } from './context/LoginContext';
import AdminPage from './pages/AdminPage';

function App() {


  return (
    <LoginProvider>
      <PlaceProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Homepage />} />
            <Route path="/place/:name" element={<PlacePage />} />
            <Route path='/admin' element={<AdminPage/>}/>
          </Routes>
        </BrowserRouter>
      </PlaceProvider>
    </LoginProvider>
  )
}

export default App
