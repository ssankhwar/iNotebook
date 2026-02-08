import './App.css';
import {BrowserRouter as Router, Route,Routes} from "react-router-dom";
import About from './components/About';
import Home from './components/Home';
import Navbar from './components/Navbar';
import NoteState from './context/notes/NoteState';
import Login from './components/Login';
import Signup from './components/Signup';
import AuthenticationState from './context/authentication/AuthenticationState';
import { useState } from 'react';
import Alert from './components/Alert';

function App() {
   const [alert, setAlert] = useState(null);

   let showAlert = (msg, type) => {
    setAlert({
      msg: msg,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 3500);
  };
  return (
    <>
     <Router>
    <AuthenticationState showAlert={showAlert}>
    <NoteState>
     
      <Navbar/>
      <Alert alert={alert}/>
      <div className="container">
        <Routes>
        <Route exact path="/" element={<Home showAlert={showAlert}/>} />
        <Route exact path="/about" element={<About showAlert={showAlert} />} />
        <Route exact path="/login" element={<Login showAlert={showAlert}/>} />
        <Route exact path="/signup" element={<Signup showAlert={showAlert}/>} />
        </Routes>
        </div>
    </NoteState>
    </AuthenticationState>
    </Router>
    </>
  );
}

export default App;
