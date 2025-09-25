import { useContext } from "react";
import { FaGoogle } from "react-icons/fa";
import { AuthContext } from "../authProvider/AuthProvider";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";


const GoogleLogin = () => {
    const{loginWithGoogle}=useContext(AuthContext)
    const navigate=useNavigate()
    const location=useLocation()
    const from=location.state?.from?.pathname ||"/"
    const handleGoogleLogin=()=>{
 loginWithGoogle()
   .then((result) => {
    const user = result.user;
  console.log(user)
  const userData={email:user?.email,name:user?.displayName}
  axios.post('http://localhost:5000/users',userData)
  .then(res=>{
    console.log(res.data)
    if(res.data.insertedId){
      Swal.fire({
  position: "center",
  icon: "success",
  title: "Your work has been saved",
  showConfirmButton: false,
  timer: 2000
});
 
    }
 navigate(from,{replace:true})
  })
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