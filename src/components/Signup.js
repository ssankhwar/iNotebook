import React, { useState, useContext } from 'react'
import authenticationContext from '../context/authentication/authenticationContext';

const Signup = (props) => {

    const [signupCredentials, setSignupCredentials] = useState({
        sname : "",
        semail: "",
        spassword: ""
    })

    const context = useContext(authenticationContext);
    const { signUpUser } = context;

    const handleOnChange = (e) => {
        setSignupCredentials({ ...signupCredentials, [e.target.name]: e.target.value })
    }

    const onSubmitLogin = async (e) => {
        e.preventDefault();
        signUpUser(signupCredentials.sname, signupCredentials.semail, signupCredentials.spassword);
    
    }

    return (
        <div className="container my-2">
            <form onSubmit={onSubmitLogin}>
                <div className="mb-3">
                    <label htmlFor="sname">Name</label>
                    <input type="text" className="form-control" id="sname" name="sname" onChange={handleOnChange}  value={signupCredentials.sname}/>
                </div>

                <div className="mb-3">
                    <label htmlFor="semail">Email address</label>
                    <input type="email" className="form-control"  id="semail" name="semail"  onChange={handleOnChange} value={signupCredentials.semail} />
                </div>
                
                <div className="mb-3">
                    <label htmlFor="spassword">Password</label>
                    <input type="password" className="form-control" id="spassword" name="spassword" onChange={handleOnChange} value={signupCredentials.spassword} />
                </div>
                <button disabled = { signupCredentials.sname.length < 5 || signupCredentials.spassword.length < 5} type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default Signup
