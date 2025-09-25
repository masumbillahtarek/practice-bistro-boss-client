import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../authProvider/AuthProvider";
import useAdmin from "../customHook/useAdmin";


const AdminRoute = ({children}) => {
    const[isAdmin,isAdminLoading]=useAdmin()
    const{user,loading}=useContext(AuthContext)
    const location=useLocation()
    if(loading || isAdminLoading){
        return <div className="mx-auto"><span className="loading loading-bars loading-lg"></span></div>
    }
    if(user && isAdmin){
        return children
    }
    return <Navigate to='/login' state={{from:location}} replace></Navigate>
};

export default AdminRoute;