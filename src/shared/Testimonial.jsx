import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { useEffect } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
// import required modules
import { Navigation } from 'swiper/modules';
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import rating1 from '../assets/rating.svg'
const Testimonial = () => {
    const[reviews,setReviews]=useState([])
    useEffect(()=>{
        fetch('http://localhost:5000/reviews')
        .then(res=>res.json())
        .then(data=>setReviews(data))
    },[])
    return (
        <div>
            <SectionTitle heading={'TESTIMONIALS'} subHeading={'What Our Clients Say'}></SectionTitle>
          
              <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {
            reviews.map(review=> <SwiperSlide>
            <div className="w-3/4 mx-auto my-6">
              <div className="flex justify-center">    <Rating
      style={{ maxWidth: 180 }}
      value={review.rating}
      readOnly
    />
   </div>
              <div className="flex justify-center my-2"> <img src={rating1} alt="" /></div>
                <h2 className="text-4xl font-semibold my-2 text-center">{review.name}</h2>
                <p className="text-xl text-center">{review.details}</p>
            </div>
        </SwiperSlide>)
           }
      </Swiper>
        </div>
    );
};


export default Testimonial;