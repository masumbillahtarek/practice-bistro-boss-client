import { FaEdit, FaTrash, FaUtensils } from "react-icons/fa";
import SectionTitle from "../components/SectionTitle";
import useUsers from "../customHook/useUsers";
import axios from "axios";
import Swal from "sweetalert2";


const ManageUsers = () => {
    const[users,refetch]=useUsers()
    const handleRole=(id)=>{
 axios.patch(`http://localhost:5000/users/${id}`)
 .then(res=>{
    console.log(res.data)
    if(res.data.modifiedCount>0){
                       Swal.fire({
                  position: "center",
                  icon: "success",
                  title: "Updated Card SuccessFully",
                  showConfirmButton: false,
                  timer: 2000
                });
                refetch()
    }
    
 })
    }
       const handleDelete=(id)=>{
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
      axios.delete(`http://localhost:5000/users/${id}`)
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
                refetch()
            }
        })
  }
});
     
    }
    return (
        <div>
            <SectionTitle heading={'MANAGE ALL USERS'} subHeading={'How many??'}></SectionTitle>
            <h3 className="text-3xl font-semibold my-4">Total Users : {users.length}</h3>
            <div className="overflow-x-auto">
  <table className="table table-zebra">
    {/* head */}
    <thead>
      <tr className="bg-[#D1A054] text-white text-xl">
        <th>Serial No</th>
        <th>User Name</th>
        <th>User Email</th>
        <th>Role</th>
        <th>Delete</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
    {
        users.map((user,index)=>  <tr>
        <th>{index+1}</th>
        <td>{user?.name}</td>
        <td>{user?.email}</td>
        <td><button onClick={()=>handleRole(user?._id)} className="bg-[#D1A054] p-3 rounded-xl text-xl text-white">{user?.role==='admin'?'Admin':'User'}</button></td>
        <td><button onClick={()=>handleDelete(user?._id)} className="bg-red-500 p-3 rounded-xl"><FaTrash className="text-xl text-white"></FaTrash></button></td>
      </tr>)
    }
  
    </tbody>
  </table>
</div>
        </div>
    );
};

export default ManageUsers;