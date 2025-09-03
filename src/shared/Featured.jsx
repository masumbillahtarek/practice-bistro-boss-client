import bg from '../assets/home/featured.jpg'

const Featured = () => {
    return (
        <div  className=" w-full  bg-center my-6 bg-fixed"
              style={{ backgroundImage: `url(${bg})` }}>
            <div className='flex gap-12 text-white px-24 py-20 bg-black bg-opacity-30'>
                <img className='w-96' src={bg} alt="" />
                <div className='w-1/2'>
                    <h3 className='text-2xl'>March 20, 2023</h3>
                    <h2 className='text-3xl'>WHERE CAN I GET SOME?</h2>
                    <p className='text-xl my-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error voluptate facere, deserunt dolores maiores quod nobis quas quasi. Eaque repellat recusandae ad laudantium tempore consequatur consequuntur omnis ullam maxime tenetur.</p>
                    <button className='border-b-8 px-3 rounded-xl border-white hover:bg-white hover:text-black hover:border-black'>Read More</button>
                </div>
            </div>
        </div>
    );
};

export default Featured;