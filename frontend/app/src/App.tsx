import { BrowserRouter, Route, Routes } from "react-router-dom"
import ContactList from "./components/ContactList"

function App() {
  
  return (
    <BrowserRouter>
      <div className="w-full p-4">
        <Routes>
          <Route path="/" element={<ContactList/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
