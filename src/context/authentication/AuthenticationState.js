import AuthenticationContext from './authenticationContext'
import { useNavigate  } from "react-router-dom";

const AuthenticationState = (props) => {

    const navigate = useNavigate();


    const loginUser = async (email, password) => {
     try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email , password })

      });
    //   if (!response.ok) {
    //     throw new Error(`Response status: ${response.status}`);
    //   }

      const jsonResponse = await response.json();
      console.log({jsonResponse})
      
     if(jsonResponse.success){
        localStorage.setItem("token", jsonResponse.authToken);
        console.log(localStorage.getItem("token"))
        props.showAlert("Logged In Succesfully","success");
        navigate("/");
      }else{
          props.showAlert("Login failed","danger");
      }
     
    } catch (error) {
      console.error(error.message);
    }
  }

  const signUpUser = async (name, email, password) => {
     try {
      const response = await fetch("http://localhost:5000/api/auth/createUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name ,email , password })

      });
    //   if (!response.ok) {
    //     throw new Error(`Response status: ${response.status}`);
    //   }

      const jsonResponse = await response.json();
      console.log({jsonResponse})
      
     if(jsonResponse.success){
        props.showAlert("Signed Up Successfully","success");
        navigate("/login");
      }else{
       props.showAlert("Sign Up failed","danger");
      }
     
    } catch (error) {
      console.error(error.message);
    }
  }
  
  
  return (
    <AuthenticationContext.Provider value={{loginUser, signUpUser}}>
      {props.children}
    </AuthenticationContext.Provider>
  )
}

export default AuthenticationState;