import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import MenuItem from "../components/MenuItem";


const MenuPart = () => {
    const [menu,setMenu]=useState([])
      useEffect(()=>{
            fetch('http://localhost:5000/menu')
            .then(res=>res.json())
            .then(data=>setMenu(data))
        },[])
        const popularMenu=menu.filter(item=>item.category==='popular')
        console.log(popularMenu)
    return (
        <div>
            <SectionTitle heading={'FROM OUR MENU'} subHeading={'Check it out'}></SectionTitle>
<div className="grid grid-cols-2 gap-10">
      {
    popularMenu.map(item=><MenuItem item={item}></MenuItem>)
  }
</div>
        </div>
    );
};

export default MenuPart;