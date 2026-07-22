import React from "react";
import PropTypes from "prop-types";

const Login = ({ authentication }) => {
    return (
        <nav className="login">
            <h2>Inventory Login</h2>
            <p>Sign in to manage your store's inventory</p>
            <button className="github" onClick={() => authentication("Github")}>
                Login with GitHub
            </button>
            <button className="google" onClick={() => authentication("Google")}>
                Login with Google
            </button>
        </nav>
    );
};

Login.propTypes = {
    authentication: PropTypes.func.isRequired,
};

export default Login;
