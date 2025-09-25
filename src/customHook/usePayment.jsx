import { useContext } from "react";
import { AuthContext } from "../authProvider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";


const usePayment = () => {
    const {user}=useContext(AuthContext)
    const{data:payments=[],refetch}=useQuery({
        queryKey:['payments',user?.email],
        queryFn:async () => {
      const res = await axios.get(`http://localhost:5000/payments/${user?.email}`);
      return res.data; 
    }
    })
    return  [payments,refetch]
};

export default usePayment;
//http://localhost:5000/payments/masum245524a@gmail.com