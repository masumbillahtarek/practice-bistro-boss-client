import { useContext } from "react";
import { FaGoogle } from "react-icons/fa";
import { AuthContext } from "../authProvider/AuthProvider";
import { useNavigate } from "react-router-dom";


const GoogleLogin = () => {
    const{loginWithGoogle}=useContext(AuthContext)
    const navigate=useNavigate()
    const handleGoogleLogin=()=>{
 loginWithGoogle()
   .then((result) => {
    const user = result.user;
  console.log(user)
  navigate('/')
  }).catch((error) => {
    
    const errorCode = error.code;
    const errorMessage = error.message;
 console.log(errorCode,errorMessage)
  });
    }
    return (
        <div>
             <button onClick={handleGoogleLogin} className='btn btn-primary w-full mb-2'><FaGoogle className='text-green-500'></FaGoogle>Sign In With Google</button>
        </div>
    );
};

export default GoogleLogin;