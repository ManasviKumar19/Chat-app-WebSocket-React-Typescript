import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Join } from "./pages/joinRoom"
import { Chat } from "./pages/chatRoom"


function App() {


  return <div >
    <BrowserRouter>
      <Routes>
        <Route path="/joinroom" element={<Join></Join>}></Route>
        <Route path="/chat" element={<Chat></Chat>}></Route>
      </Routes>
    </BrowserRouter>
  </div>

}

export default App
