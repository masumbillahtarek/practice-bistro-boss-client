import { FaBook, FaCapsules, FaCartPlus, FaDollarSign, FaHome, FaUsers } from "react-icons/fa";
import { FaCartShopping, FaList } from "react-icons/fa6";
import { NavLink, Outlet } from "react-router-dom";
import useCart from "../customHook/useCart";
import useAdmin from "../customHook/useAdmin";



const Dashboard = () => {
    const[cart]=useCart()
    const[isAdmin]=useAdmin()
    console.log('IsAdmin',isAdmin)
   // const isAdmin=true;
    return (
        <div className="flex gap-6 mr-6">
         <ul className="menu bg-[#D1A054] w-72 min-h-screen  ">
            <h3 className="text-3xl font-bold ml-6 my-4">Bistro Boss <br />Restaurant</h3>
 
<nav>
    {
        isAdmin.admin?<>
          <li>
    <NavLink to='/dashboard/adminHome' className="ml-4 text-xl mb-2">
   <FaHome></FaHome>
    Admin Home
    </NavLink>
  </li>
    <li>
    <NavLink to='/dashboard/addItem' className="ml-4 text-xl mb-2">
   <FaCapsules></FaCapsules>
    Add Item
    </NavLink>
  </li>
    <li>
    <NavLink to='/dashboard/manageItems' className="ml-4 text-xl mb-2">
   <FaBook></FaBook>
    Manage Items
    </NavLink>
  </li>
  <li>
    <NavLink to='/dashboard/manageUsers' className="ml-4 text-xl mb-2">
   <FaUsers></FaUsers>
    Manage Users
    </NavLink>
  </li>
        </>:<>    <li>
    <NavLink to='/dashboard/userHome' className="ml-4 text-xl mb-2">
   <FaHome></FaHome>
      User Home
    </NavLink>
  </li>
  <li>
    <NavLink to='/dashboard/myCart' className="ml-4 text-xl mb-2">
   <FaCartShopping></FaCartShopping>
      My Cart ( {cart.length} )
    </NavLink>
  </li>
   <li>
    <NavLink to='/dashboard/paymentHistory' className="ml-4 text-xl mb-2">
   <FaDollarSign></FaDollarSign>
     Payment History
    </NavLink>
  </li></>
    }
  <hr />
  <li>
    <NavLink to='/' className="ml-4 text-xl mb-2 my-4">
  <FaHome></FaHome>
     Home
    </NavLink>
  </li>
    <li>
    <NavLink to='/ourMenu' className="ml-4 text-xl mb-2">
  <FaList></FaList>
     Menu
    </NavLink>
  </li>
    <li>
    <NavLink to='/order/salad' className="ml-4 text-xl mb-2">
  <FaCartPlus></FaCartPlus>
     Shop
    </NavLink>
  </li>
</nav>
 
</ul>
         <div className="flex-1 ">
        <Outlet></Outlet>
         </div>
        </div>
    );
};

export default Dashboard;