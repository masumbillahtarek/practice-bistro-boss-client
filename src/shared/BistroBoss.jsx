
import bg1 from '../assets/home/chef-service.jpg'

const BistroBoss = () => {
  return (
    <div
      className="h-96 w-full  bg-center my-6 "
      style={{ backgroundImage: `url(${bg1})` }}
    >
    <div className='flex flex-col justify-center '>
           <div className='bg-white text-center w-[700px] h-60  p-10 mt-20   mx-auto '>
         <h2 className='text-3xl font-semibold'>Bistro Boss</h2>
        <p className='text-xl text-black '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, libero accusamus laborum deserunt ratione dolor officiis praesentium! Deserunt magni aperiam dolor eius dolore at, nihil iusto ducimus incidunt quibusdam nemo.</p>
       </div>
    </div>
    </div>
  );
};

export default BistroBoss;
