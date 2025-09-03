import { useEffect, useState } from "react";
import MenuImage from "../components/menuImage";
import img1 from '../assets/menu/banner3.jpg'
import img2 from '../assets/menu/dessert-bg.jpeg'
import img3 from '../assets/menu/pizza-bg.jpg'
import img4 from '../assets/menu/salad-bg.jpg'
import img5 from '../assets/menu/soup-bg.jpg'
import MenuItem from "../components/MenuItem";
import { Link } from "react-router-dom";


const OurMenu = () => {
    const [menu,setMenu]=useState([])
          useEffect(()=>{
                fetch('http://localhost:5000/menu')
                .then(res=>res.json())
                .then(data=>setMenu(data))
            },[])
            const offeredMenu=menu.filter(item=>item.category==='offered')
             const dessertMenu=menu.filter(item=>item.category==='dessert')
              const soupMenu=menu.filter(item=>item.category==='soup')
               const pizzaMenu=menu.filter(item=>item.category==='pizza')
                const saladMenu=menu.filter(item=>item.category==='salad')
    return (
        <div>
            <MenuImage image={img1} heading={'OUR MENU'} details={'Would you like to try a dish?'}></MenuImage>
            <div className="grid grid-cols-2 gap-10">
      {
    offeredMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
<div className="flex justify-center my-4">  <Link to='/order/drinks'><button className="hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2 ">ORDER YOUR FAVOURITE FOOD</button></Link></div>
            <MenuImage image={img2} heading={'DESSERTS'} details={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}></MenuImage>
<div className="grid grid-cols-2 gap-10">
      {
    dessertMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
<div className="flex justify-center my-4">  <Link to='/order/dessert'><button className="hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2 ">ORDER YOUR FAVOURITE FOOD</button></Link></div>
            <MenuImage image={img3} heading={'PIZZA'} details={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}></MenuImage>
<div className="grid grid-cols-2 gap-10">
      {
   pizzaMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
<div className="flex justify-center my-4">  <Link to='/order/pizza'><button className="hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2 ">ORDER YOUR FAVOURITE FOOD</button></Link></div>
            <MenuImage image={img4} heading={'SALADS'} details={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}></MenuImage>
<div className="grid grid-cols-2 gap-10">
      {
   saladMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
<div className="flex justify-center my-4">  <Link to='/order/salad'><button className="hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2 ">ORDER YOUR FAVOURITE FOOD</button></Link></div>
            <MenuImage image={img5} heading={'SOUPS'} details={'Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.'}></MenuImage>
            <div className="grid grid-cols-2 gap-10">
      {
    soupMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
<div className="flex justify-center my-4">  <Link to='/order/soup'><button className="hover:bg-black hover:text-white border-b-8 rounded-xl border-black text-black bg-white px-4 py-2 ">ORDER YOUR FAVOURITE FOOD</button></Link></div>
        </div>
    );
};

export default OurMenu;