import { Link, useLocation, useNavigate } from 'react-router-dom';
import bg1 from '../assets/others/authentication2.png'
import { FaGoogle, FaHome } from 'react-icons/fa';
import { loadCaptchaEnginge, LoadCanvasTemplate, validateCaptcha } from 'react-simple-captcha';
import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../authProvider/AuthProvider';
import useTitle from '../customHook/useTitle';
import GoogleLogin from '../components/GoogleLogin';
import Swal from 'sweetalert2';
import axios from 'axios';

const Register = () => {
    useTitle('Bistro Boss | Register')
    const{createUser,updateMyProfile}=useContext(AuthContext)
      const [disabled,setDisabled]=useState(true)
      const navigate=useNavigate()
      const location=useLocation()
      const from=location.state?.from?.pathname || '/'
    const handleRegister=(e)=>{
    e.preventDefault()
    const form=e.target;
    const name=form.name.value;
const photo=form.photo.value;
    const email=form.email.value;
    const password=form.password.value;
    console.log(name,photo,email,password)
    const userData={name,email}
   createUser(email,password)
   .then((result) => {
    const user = result.user;
 console.log(user)
 updateMyProfile(name,photo)
 .then(() => {
 console.log(' Profile updated!')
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
console.log(' An error occurred',error)
});
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  console.log(errorCode,errorMessage)
  });

    }
      useEffect(()=>{
        loadCaptchaEnginge(6); 
      },[])
    const handleValidateCaptcha=(e)=>{
      const user_captcha_value=e.target.value
        if (validateCaptcha(user_captcha_value)) {
             setDisabled(false)
         }
    }
    return (
         <div  className="relative">
                <div className="hero bg-[#0bdcf70a] min-h-screen">
                
       <div className="hero-content flex-col lg:flex-row-reverse">
         <div className="text-center lg:text-left w-1/2">
           <img src={bg1} alt="" />
         </div>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
             <h2 className="text-2xl text-center pt-6 font-semibold">Please Register Your Account</h2>
           <form onSubmit={handleRegister} className="card-body">
              <div className="form-control">
               <label className="label">
                 <span className="label-text">Name</span>
               </label>
               <input type="text" name='name' placeholder="Name" className="input input-bordered" required />
             </div>
               <div className="form-control">
               <label className="label">
                 <span className="label-text">Photo URL</span>
               </label>
               <input type="text" name='photo' placeholder="Photo" className="input input-bordered" required />
             </div>
             <div className="form-control">
               <label className="label">
                 <span className="label-text">Email</span>
               </label>
               <input type="email" name='email' placeholder="email" className="input input-bordered" required />
             </div>
             <div className="form-control">
               <label className="label">
                 <span className="label-text">Password</span>
               </label>
               <input type="password" name='password' placeholder="password" className="input input-bordered" required />
               <label className="label">
                 <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
               </label>
             </div>
                <div className="form-control">
               <label className="label">
                  <LoadCanvasTemplate />
               </label>
               <input type="text" onBlur={handleValidateCaptcha} name='captcha' placeholder="Type the text above" className="input input-bordered" required />
             </div>
             <div className="form-control mt-6 mx-auto">
               <button disabled={disabled} className="btn btn-primary">Register</button>
             </div>
           </form>
           <GoogleLogin></GoogleLogin>
           <h3 className='text-xl text-center pb-6'>Already have an account ? Please <Link className='text-blue-500' to='/login'>Login Your Account</Link></h3>
         </div>
       </div>
        <div className='absolute top-4 right-4'><button className='btn btn-neutral'><Link className='flex items-center gap-2' to='/'><FaHome></FaHome> Back To Home</Link></button></div>
     </div>
             </div>
    );
};

export default Register;