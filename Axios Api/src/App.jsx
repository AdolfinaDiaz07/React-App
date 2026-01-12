import React from "react";
// import SignupForm from "./SignupForm"; // optional
import UseFieldArrayForm from "./useFieldArray"; // import default component
import Ecommerce from "./pages/Ecommerce";
import Antdesign from "./AntDesign"
const App = () => {
  return (
    <div>
      {/* <SignupForm /> aqv
      <UseFieldArrayForm />
      <Ecommerce />;*/}
      <Antdesign/>

    </div>
  );
};

export default App;


{/*import React from "react";    //Regular query
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import "./App.css"
import Home from "./components/Home";
import RegularFetch from "./components/RegularFetch";
import ReactQueryFetch from "./components/ReactQueryFetch";
// import UserList from "./UserList";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/regular">RegularFetch</NavLink>
          <NavLink to="/react-query">React Query Fetch</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
        <Route path="/react-query" element={<ReactQueryFetch />} />
      </Routes>

     
      <div className="App">
        <h1>Axios + ReactJS CRUD Example</h1>
        <UserList />
      </div>
      
    </BrowserRouter>
  );
}

export default App;*/}
