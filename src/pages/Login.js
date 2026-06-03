import { useState } from "react";
import API from "../services/api";
import { useNavigate } from 'react-router-dom';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {

        try {

            const response = await API.post(
                "/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                'userId',
                response.data.user._id
            );

            localStorage.setItem(
                'userName',
                response.data.user.name
            );

            alert("Login Success");

            navigate('/chat');

        } catch (err) {

            alert("Login Failed");

        }
    };

    return (
        <div>

            <h2>Login</h2>

            <input
                placeholder="Email"
                onChange={(e) =>
                    setEmail(e.target.value)
                }
            />

            <br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />

            <br />

            <button onClick={login}>
                Login
            </button>

        </div>
    );
}

export default Login;