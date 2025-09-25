import { useForm } from "react-hook-form"
import SectionTitle from "../components/SectionTitle";
import axios from "axios";
import useAxiosPublic from "../customHook/useAxiosPublic";
import Swal from "sweetalert2";
const image_hosting_key=import.meta.env.VITE_IMAGE_HOSTING_KEY
const image_hosting_api=`https://api.imgbb.com/1/upload?key=${image_hosting_key}`
const AddItem = () => {
     const {
    register,
    handleSubmit,
  } = useForm()
  const axiosPublic=useAxiosPublic()
  const onSubmit = async(data) =>{
     console.log(data)
     const image_file={image:data.recipePhoto[0]}
     const res=await axiosPublic.post(image_hosting_api,image_file,{
      headers:{
         'Content-Type':'multipart/form-data'
      }
     })
     console.log(res.data)
     console.log(res.data.data.display_url)
     if(res.data.success){
      const addData={
         name:data.recipeName,
         category:data.category,
         image:res.data.data.display_url,
         details:data.recipeDetails,
        price:data.recipePrice
      }
      console.log(addData)
      axios.post('http://localhost:5000/menu',addData)
      .then(res=>{
         if(res.data.insertedId){
            Swal.fire({
  position: "center",
  icon: "success",
  title: "Your Menu is Successfully Added",
  showConfirmButton: false,
  timer: 1500
});
         }
      })
     }
  }
    return (
        <div>
            <SectionTitle heading={'ADD AN ITEM'} subHeading={"What's new?"}></SectionTitle>
             <form className="" onSubmit={handleSubmit(onSubmit)}>
   <div className="flex flex-col gap-6 bg-[#18171717] p-6 rounded-xl">
      <div>
          <label>Recipe Name</label>
      <input className="w-full  py-1 px-4  " placeholder="Recipe Name" {...register("recipeName")} />
     </div>
     <div className="flex gap-6 w-full">
        <div className="w-full">
         <label>Category</label>
      <select className="w-full  py-1 px-4  " placeholder="Recipe Category" {...register("category")}>
        <option value="category">Category</option>
        <option value="salad">salad</option>
        <option value="drinks">drinks</option>
        <option value="dessert">dessert</option>
        <option value="pizza">pizza</option>
        <option value="soup">soup</option>
        <option value="popular">popular</option>
      </select>
     </div>
     <div className="w-full">  <label>Recipe Price</label>
      <input className="w-full  py-1 px-4  " placeholder="Recipe Price" {...register("recipePrice")} /></div>
     </div>
     <div>
        <label className="form-control">
  <div className="label">
    <span className="label-text text-black">Recipe Details</span>
  </div>
  <textarea {...register('recipeDetails')} className="textarea w-full  h-24" placeholder="Recipe Details"></textarea>
</label>
     </div>
     <div>
        <input {...register('recipePhoto')} type="file" className="file-input file-input-bordered  w-full max-w-xs" />
     </div>
     
      <input className="w-full btn btn-secondary" type="submit" value='Add Item' />
   </div>
    </form>
        </div>
    );
};

export default AddItem;