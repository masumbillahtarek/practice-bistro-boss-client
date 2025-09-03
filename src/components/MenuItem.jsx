

const MenuItem = ({item}) => {
    const{image,price,recipe,name}=item
    return (
     <div>
           <div className="flex gap-8 items-center">
        <div><img style={{borderRadius:'0  200px 200px 200px'}} className="w-40" src={image} alt="" /></div>
        <div>
            <div className="flex justify-between text-2xl"><p >{name}------------</p>
            <p>${price}</p></div>
            <p className="text-xl">${recipe}</p>
        </div>
    </div>
  
     </div>
    );
};

export default MenuItem;