import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";


const ManageItems = () => {
       const [menu,setMenu]=useState([])
              useEffect(()=>{
                    fetch('http://localhost:5000/menu')
                    .then(res=>res.json())
                    .then(data=>setMenu(data))
                },[menu])
          const handleDeleteCart=(id)=>{
        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
      axios.delete(`http://localhost:5000/menu/${id}`)
        .then(res=>{
            console.log(res.data)
            if(res.data.deletedCount>0){
                           Swal.fire({
                  position: "center",
                  icon: "success",
                  title: "Deleted Card SuccessFully",
                  showConfirmButton: false,
                  timer: 2000
                });
               
            }
        })
  }
});
     
    }           
    return (
        <div>
            <SectionTitle heading={'MANAGE ALL USERS'} subHeading={'How many??'}></SectionTitle>
            <h3 className="text-3xl my-4">Total Items : {menu?.length}</h3>
                  <div className="overflow-x-auto">
              <table className="table w-full">
                {/* head */}
                <thead>
                  <tr>
                    <th>
                     Serial No
                    </th>
                    <th>Item Image</th>
                    <th>Item Name</th>
                    <th>Item Price</th>
                    <th>Update</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {/* row 1 */}
                  {
                    menu.map((item,index)=><tr>
                    <th>
                      {index+1}
                    </th>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                            <img
                              src={item?.image}
                              alt="Avatar Tailwind CSS Component" />
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      {item?.name}
                    </td>
                    <td>{item?.price}</td>
                    <th><Link to={`/dashboard/updateMenu/${item?._id}`}>  <button  className="bg-[#B91C1C] p-2 rounded-xl"> <FaEdit className="text-2xl text-white"></FaEdit>
                   </button></Link></th>
                    <th>
                  
                         <button onClick={()=>handleDeleteCart(item?._id)} className="bg-[#B91C1C] p-2 rounded-xl"> <FaTrash className="text-2xl text-white"></FaTrash>
                   </button>
                    </th>
                  </tr>)
                  }
                
                 
                
                </tbody>
                {/* foot */}
              
              </table>
            </div>
        </div>
    );
};

export default ManageItems;