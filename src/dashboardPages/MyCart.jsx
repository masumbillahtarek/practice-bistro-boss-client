import { FaTrash } from "react-icons/fa6";
import SectionTitle from "../components/SectionTitle";
import useCart from "../customHook/useCart";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";


const MyCart = () => {
    const[cart,refetch]=useCart()
   const totalPrice = cart.reduce(
  (total, item) => total + (parseInt(item?.price) || 0),
  0
);
    console.log(totalPrice,cart)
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
      axios.delete(`http://localhost:5000/carts/id/${id}`)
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
          <SectionTitle heading={'WANNA ADD MORE?'} subHeading={'My Cart'}></SectionTitle>
         <div className="flex justify-evenly items-center text-2xl my-4">
            <h3>TOTAL ORDERS : {cart?.length}</h3>
            <h3>TOTAL PRICE : ${totalPrice}</h3>
          {
            cart.length>0? <Link to='/dashboard/payment'> <button className="btn btn-accent">pay</button></Link>:<button disabled className="btn btn-accent">pay</button>
          }
         </div>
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
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {
        cart.map((item,index)=><tr>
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

export default MyCart;