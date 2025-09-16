import { BrowserRouter, Route, Routes } from "react-router-dom";
import Profile from "./Profile";
import Login from "./Login";
import Body from "./Body";

function App() {
  return (
    <>
    <BrowserRouter basename="/">
      <Routes>
      <Route path="/" element={<Body/>} >
      <Route path="/login" element={<Login/>} />
      <Route path="/profile" element={<Profile/>} />
      </Route>
      </Routes>
    </BrowserRouter>
      {/* <Navbar/> */}
    </>
  );
}

export default App;
