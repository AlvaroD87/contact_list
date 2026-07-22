import { BrowserRouter, Route, Routes } from "react-router-dom"
import ContactList from "./components/ContactList"
import ContactForm from "./components/ContactForm"

function App() {
  
  return (
    <BrowserRouter>
      <div className="w-full p-4">
        <Routes>
          <Route path="/" element={<ContactList/>}/>
          <Route path="/contact/new" element={<ContactForm/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
