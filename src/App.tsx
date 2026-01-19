import { Routes, Route } from "react-router-dom";
import './App.css'
import GuessTheNumber from './components/GuessTheNumber'
import Home from "./components/Home";
import User from "./components/User";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user" element={<User />} />
      <Route path="/game" element={<GuessTheNumber />} />
    </Routes>
  );
};

export default App;
