import {
  createBrowserRouter
} from "react-router-dom";
import Root from "../root/Root";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import OurMenu from "../pages/OurMenu";
import OurShop from "../pages/OurShop";
import PrivateRoute from "../privateRoute/PrivateRoute";
import Dashboard from "../root/Dashboard";
import UserHome from "../dashboardPages/UserHome";
import MyCart from "../dashboardPages/MyCart";
import PaymentHistory from "../dashboardPages/PaymentHistory";
import AdminHome from "../dashboardPages/AdminHome";
import AddItem from "../dashboardPages/AddItem";
import ManageItems from "../dashboardPages/ManageItems";
import ManageUsers from "../dashboardPages/ManageUsers";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
        {
            path:'/',
            element:<Home></Home>
        },
        {
          path:'/login',
          element:<Login></Login>
        },
        {
             path:'/register',
        element:<Register></Register>
        },
        {
          path:'/ourMenu',
          element:<OurMenu></OurMenu>
        },
        {
          path:'/order/:category',
          element:<PrivateRoute><OurShop></OurShop></PrivateRoute>
        }
    ]
  },{
    path:'/dashboard',
    element:<Dashboard></Dashboard>,
    children:[
      {
        path:'userHome',
        element:<UserHome></UserHome>
      },
      {
        path:'myCart',
        element:<MyCart></MyCart>
      },
      {
        path:'paymentHistory',
        element:<PaymentHistory></PaymentHistory>
      },
      //Now Admin Related Path
      {
        path:'adminHome',
        element:<AdminHome></AdminHome>
      },
      {
        path:'addItem',
        element:<AddItem></AddItem>
      },
      {
        path:'manageItems',
        element:<ManageItems></ManageItems>
      },
      {
        path:'manageUsers',
        element:<ManageUsers></ManageUsers>
      }
    ]
  }
]);

export default router;