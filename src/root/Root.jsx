import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";


const Root = () => {
  const location=useLocation()
  const loginPath=location.pathname.includes('/login')
  const registerPath=location.pathname.includes('/register')
  console.log(location,loginPath,registerPath)
    return (
      <div>
          <div className="max-w-screen-xl mx-auto">
           {!(loginPath||registerPath) &&  <Navbar></Navbar>}
            <Outlet></Outlet>
        </div>
      {!(loginPath||registerPath) &&   <Footer></Footer>}
      </div>
    );
};

export default Root;