import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/home"
import Adminpage from "./pages/admin"
import LoginPage from "./pages/login"


function App() {
 

  return (
    <>
     <div className="w-full h-screen bg-primary text-black">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/*" element={<Adminpage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
     </div>
    </>
  )
  
}

export default App
