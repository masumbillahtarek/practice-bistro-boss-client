import useTitle from "../customHook/useTitle";
import Banner from "../shared/Banner";
import BistroBoss from "../shared/BistroBoss";
import Contact from "../shared/Contact";
import Featured from "../shared/Featured";
import MenuCart from "../shared/MenuCart";
import MenuPart from "../shared/MenuPart";
import OrderOnline from "../shared/OrderOnline";
import Testimonial from "../shared/Testimonial";


const Home = () => {
    useTitle('Bistro Boss | Home')
    return (
        <div>
           <Banner></Banner>
           <OrderOnline></OrderOnline>
           <BistroBoss></BistroBoss>
           <MenuPart></MenuPart>
           <Contact></Contact>
           <MenuCart></MenuCart>
           <Featured></Featured>
           <Testimonial></Testimonial>
        </div>
    );
};

export default Home;