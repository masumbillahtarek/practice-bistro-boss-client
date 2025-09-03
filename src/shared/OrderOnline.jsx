import SectionTitle from "../components/SectionTitle";
import img1 from '../assets/home/slide1.jpg'
import img2 from '../assets/home/slide2.jpg'
import img3 from '../assets/home/slide3.jpg'
import img4 from '../assets/home/slide4.jpg'
import img5 from '../assets/home/slide5.jpg'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Pagination } from 'swiper/modules';

const OrderOnline = () => {
    return (
        <div>
           <SectionTitle heading={'ORDER ONLINE'} subHeading={'From 11:00am to 10:00pm'}></SectionTitle>
           <div className="my-6">
             <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide><img src={img1} alt="" /><p className="text-2xl font-semibold text-center text-white  -mt-16">Salads</p></SwiperSlide>
         <SwiperSlide><img src={img2} alt="" /><p className="text-2xl font-semibold text-center text-white  -mt-16">Soups</p></SwiperSlide>
          <SwiperSlide><img src={img3} alt="" /><p className="text-2xl font-semibold text-center text-white  -mt-16">Pizzas</p></SwiperSlide>
           <SwiperSlide><img src={img4} alt="" /><p className="text-2xl font-semibold text-center text-white  -mt-16">Desserts</p></SwiperSlide>
            <SwiperSlide><img src={img5} alt="" /><h3 className="text-2xl font-semibold text-center text-white -mt-16">Salads</h3></SwiperSlide>
       
       
      </Swiper>
            </div> 
        </div>
    );
};

export default OrderOnline;