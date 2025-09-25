import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";


const useAdmin = () => {
    const {user}=useContext(AuthContext)
    const{data:isAdmin=[],isPending:isAdminLoading,refetch}=useQuery({
        queryKey:['isAdmin',user?.email],
        queryFn:async () => {
      const res = await axios.get(`http://localhost:5000/users/admin/${user?.email}`);
      return res.data; 
    }
    })
    return  [isAdmin,isAdminLoading,refetch]
};

export default useAdmin;