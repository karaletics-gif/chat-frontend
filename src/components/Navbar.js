import { Link } from 'react-router-dom';

export default function Navbar() {

    return (
        <div
            style={{
                padding: 20,
                background: '#eee'
            }}
        >

            <Link to="/">
                Login
            </Link>

            {' | '}

            <Link to="/register">
                Register
            </Link>

            {' | '}

            <Link to="/chat">
                Chat
            </Link>

        </div>
    );
}