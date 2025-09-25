import axios from "axios";
import { useContext } from "react";
import Swal from 'sweetalert2'
import { AuthContext } from "../authProvider/AuthProvider";
import useCart from "../customHook/useCart";

const OrderCard = ({image,name,details,id,price,category}) => {
  const[,refetch]=useCart()
  const{user}=useContext(AuthContext)
    const handleAddToCart=(id)=>{
        console.log('Selected Card :', id)
        const cart={
            name,image,details,menuId:id,email:user?.email,price,category
        }
        axios.post('http://localhost:5000/carts',cart)
        .then(res=>{
            console.log(res.data)
            if(res.data.insertedId){
              Swal.fire({
  position: "center",
  icon: "success",
  title: "SuccessFully Added THe Card",
  showConfirmButton: false,
  timer: 2000
});
refetch()
            }
        })
    }
    return (
<div>
  <div className="card bg-base-100 w-96 shadow-xl h-[450px]">
    <figure>
      <img src={image} alt="Shoes" className="h-60 w-full" />
    </figure>
    <div className="card-body">
      <h2 className="card-title">{name}</h2>
      <p>{details}</p>
      <div className="card-actions">
        <button
          onClick={() => handleAddToCart(id)}
          className="flex-grow hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2"
        >
          Add To Cart
        </button>
      </div>
    </div>
  </div>
</div>

    );
};

export default OrderCard;