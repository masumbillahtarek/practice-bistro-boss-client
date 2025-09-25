import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../authProvider/AuthProvider";
import '../App.css'
import useCart from "../customHook/useCart";
import useAdmin from "../customHook/useAdmin";

const Navbar = () => {
  const[isAdmin=[]]=useAdmin()
  const{user,logOut}=useContext(AuthContext)
  const [cart]=useCart()
  console.log('Cart Length :', cart)
  const navLink=<>
 <nav className="md:flex gap-2 text-white items-center">
   <li><NavLink to='/'>Home</NavLink></li>
  {
    !isAdmin?.admin&&<> <li><NavLink to='/ourMenu'>Our Menu</NavLink></li>
    <li><NavLink to='/order/drinks'>Our Shop</NavLink></li></>
  }
    {
      user&&isAdmin.admin&&<li><NavLink to='/dashboard/adminHome'>DashBoard</NavLink></li>
    } 
    {
      user&&!isAdmin.admin&&<li><NavLink to='/dashboard/userHome'>DashBoard</NavLink></li>
    }
  {user&&!isAdmin.admin&&   <li><Link to='/dashboard/myCart'><button className="bg-white text-black py-2 px-4 flex gap-2 rounded-md">
  Show Added Card
  <div className="bg-secondary px-2 text-white rounded-xl">+{cart?.length}</div>
</button></Link></li>}
   {!user && <>   <li><NavLink to='/login'>Login</NavLink></li>
        <li><NavLink to='/register'>Register</NavLink></li></>}
 </nav>
  
  </>
  const handleLogout=()=>{
logOut()
.then(() => {
  console.log('Sign-out successful.')
}).catch((error) => {
  console.log('An error happened.',error)
});
  }
    return (
        <div>
            <div className="navbar bg-black bg-opacity-30 fixed max-w-screen-xl mx-auto z-10">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h8m-8 6h16" />
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
      {navLink}
      </ul>
    </div>
    <a className=" text-white p-2 text-3xl font-semibold">BISTRO BOSS <br />RESTAURANT</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {navLink}
    </ul>
  </div>
  <div className="navbar-end">
    {
      user?<><p className="text-xs text-white ">{user?.email}</p><img title={user?.displayName} className="w-12 h-12 rounded-full my-2" src={user?.photoURL} alt="" /><button onClick={handleLogout} className="btn btn-secondary">Logout</button></>:<a className="btn btn-primary">Login</a>
    }
  </div>
</div>
        </div>
    );
};

export default Navbar;