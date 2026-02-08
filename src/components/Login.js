import React, { useState, useContext } from 'react'
import authenticationContext from '../context/authentication/authenticationContext';

const Login = (props) => {
    const [loginCredentials, setloginCredentials] = useState({
        email: "",
        password: ""
    })

    const context = useContext(authenticationContext);
    const { loginUser } = context;

    const handleOnChange = (e) => {
        setloginCredentials({ ...loginCredentials, [e.target.name]: e.target.value })
    }

    const onSubmitLogin = async (e) => {
        e.preventDefault();
        loginUser(loginCredentials.email, loginCredentials.password);
       
    }

    return (
        <div className='container my-2'>
            <form onSubmit={onSubmitLogin}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" name="email" onChange={handleOnChange} value={loginCredentials.email} />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" name="password" onChange={handleOnChange} value={loginCredentials.password} />
                </div>
                <button disabled = { loginCredentials.password.length < 5} type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default Login
