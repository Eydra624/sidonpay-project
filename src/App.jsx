import Dashboard from "./components/Dashboard"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./App.css"
import ImportDataPage from "./pages/ImportDataPage"

const App = () => {
  
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />}/>
          <Route path="/import" element={<ImportDataPage />}/>
        </Routes>
      </Router>
   
    </div>
  )
}

export default App
