import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom' // ✅ Import BENAR
import CreateUser from './pages/CreateUser'

function App() {
  return (
    <BrowserRouter> {/* ✅ WRAPPER UTAMA */}
      <div className="App">
        <Routes> {/* ✅ GANTI DARI <Switch> (v5) */}
          <Route path="/users" element={<CreateUser />} /> {/* ✅ SINTAKS v6 */}
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App