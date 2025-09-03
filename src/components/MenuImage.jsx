

const MenuImage = ({image,heading,details}) => {
    return (

               <div
                  className=" w-full  bg-center mb-12 py-32"
                  style={{ backgroundImage: `url(${image})` }}
                >
                <div className='flex flex-col justify-center '>
                       <div className='bg-[#0a0a0a67] text-center w-[700px]  py-20 px-12    mx-auto '>
                     <h2 className='text-3xl font-semibold text-white'>{heading}</h2>
                    <p className='text-xl text-white '>{details}</p>
                   </div>
                </div>
                </div>
        
    );
};

export default MenuImage;

/*


import { Parallax } from "react-parallax";

const MenuImage = ({ image, heading, details }) => {
  return (
    <Parallax bgImage={image} strength={400}>
      <div className="w-full my-6 py-32">
        <div className="flex flex-col justify-center">
          <div className="bg-[#0a0a0a67] text-center w-[700px] py-20 px-12 mx-auto rounded-2xl">
            <h2 className="text-3xl font-semibold text-white">{heading}</h2>
            <p className="text-xl text-white">{details}</p>
          </div>
        </div>
      </div>
    </Parallax>
  );
};

export default MenuImage;




*/