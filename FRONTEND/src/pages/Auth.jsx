import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="authPage ">
      <div className="authContainer">
        <div className="auth-toggle">
          <button
            onClick={() => {
              setIsLogin(true);
            }}
            className={isLogin ? "bg-green-500" : ""}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
            }}
            className={!isLogin ? "bg-green-500" : ""}
          >
            Register
          </button>
          {isLogin ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
}

export default Auth;
