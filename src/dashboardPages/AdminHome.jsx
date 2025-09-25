import { FaCartShopping, FaDollarSign, FaList, FaUsers } from "react-icons/fa6";
import useAdminStats from "../customHook/useAdminStats";
import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthProvider";


const AdminHome = () => {
    const {user}=useContext(AuthContext)
    const[adminStats]=useAdminStats()
    console.log(adminStats)
    return (
        <div>
            <h2 className="text-3xl mx-16 my-6">Hi Welcome {user?.displayName}</h2>
            <div className="stats shadow w-full">
  <div className="stat">
    <div className="stat-figure text-secondary">
<FaDollarSign className="text-2xl"></FaDollarSign>
    </div>
    <div className="stat-title text-3xl font-bold">{adminStats.revenue}</div>
    <div className="stat-value text-3xl font-bold">Revenue</div>
   
  </div>

  <div className="stat">
    <div className="stat-figure text-secondary">
  <FaUsers className="text-2xl"></FaUsers>
    </div>
    <div className="stat-title text-3xl font-bold">{adminStats.users}</div>
    <div className="stat-value text-3xl font-bold">Customers</div>
 
  </div>

  <div className="stat">
    <div className="stat-figure text-secondary">
 <FaList className="text-2xl"></FaList>
    </div>
    <div className="stat-title text-3xl font-bold">{adminStats.menuItems}</div>
    <div className="stat-value text-3xl font-bold">Products</div>
  
  </div>
  
  <div className="stat">
    <div className="stat-figure text-secondary">
  <FaCartShopping className="text-2xl"></FaCartShopping>
    </div>
    <div className="stat-title  text-3xl font-bold">{adminStats.orders}</div>
    <div className="stat-value  text-3xl font-bold">Orders</div>
  
  </div>
</div>
        </div>
    );
};

export default AdminHome;