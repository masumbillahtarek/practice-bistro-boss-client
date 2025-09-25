import MenuImage from "../components/menuImage";
import banner2 from "../assets/shop/banner2.jpg"
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import OrderCard from "../components/OrderCard";
const OurShop = () => {
  const categories=['salad','pizza','soup','dessert','drinks']
  const{category}=useParams()
  const initialIndex=categories.indexOf(category)
  const[tabIndex,setTabIndex]=useState(initialIndex)
     const [menu,setMenu]=useState([])
            useEffect(()=>{
                  fetch('http://localhost:5000/menu')
                  .then(res=>res.json())
                  .then(data=>setMenu(data))
              },[])
              const drinksMenu=menu.filter(item=>item.category==='drinks')
               const dessertMenu=menu.filter(item=>item.category==='dessert')
                const soupMenu=menu.filter(item=>item.category==='soup')
                 const pizzaMenu=menu.filter(item=>item.category==='pizza')
                  const saladMenu=menu.filter(item=>item.category==='salad')
    return (
        <div>
            <MenuImage image={banner2} heading={'OUR SHOP'} details={'Would you like to try a dish?'}></MenuImage>
            <div>
             <Tabs defaultIndex={tabIndex} onSelect={(index)=>setTabIndex(index)}>
    <TabList>
      <Tab>Salad</Tab>
      <Tab>Pizza</Tab>
       <Tab>Soups</Tab>
        <Tab>desserts</Tab>
         <Tab>Drinks</Tab>
    </TabList>

    <TabPanel>
  <div className="grid grid-cols-3 gap-8 my-8">
      {
 saladMenu.map(item=><OrderCard key={item.id} category={item?.category}  price={item.price}  image={item.image} name={item.name} details={item.recipe} id={item._id}></OrderCard>)
  }
  </div>
    </TabPanel>
    <TabPanel>
      <div className="grid grid-cols-3 gap-8 my-8">
      {
  pizzaMenu.map(item=><OrderCard key={item.id} category={item?.category}  price={item.price}  image={item.image} name={item.name} details={item.recipe} id={item._id}></OrderCard>)
  }
  </div>
    </TabPanel>
    
    <TabPanel>
      <div className="grid grid-cols-3 gap-8 my-8">
      {
  soupMenu.map(item=><OrderCard key={item.id} category={item?.category}  price={item.price}  image={item.image} name={item.name} details={item.recipe} id={item._id}></OrderCard>)
  }
  </div>
    </TabPanel>
    <TabPanel>
     <div className="grid grid-cols-3 gap-8 my-8">
      {
  saladMenu.map(item=><OrderCard key={item.id} category={item?.category}  price={item.price}  image={item.image} name={item.name} details={item.recipe} id={item._id}></OrderCard>)
  }
  </div>
    </TabPanel>
    <TabPanel>
       <div className="grid grid-cols-3 gap-8 my-8">
      {
  drinksMenu.map(item=><OrderCard key={item.id} category={item?.category} price={item.price} image={item.image} name={item.name} details={item.recipe} id={item._id}></OrderCard>)
  }
  </div>
    </TabPanel>
  </Tabs>
            </div>
        </div>
    );
};

export default OurShop;