import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";


const useCart = () => {
    const {user}=useContext(AuthContext)
    const{data:cart=[],refetch}=useQuery({
        queryKey:['cart',user?.email],
        queryFn:async () => {
      const res = await axios.get(`http://localhost:5000/carts/${user?.email}`);
      return res.data; 
    }
    })
    return  [cart,refetch]
};

export default useCart;