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
import UpdateMenu from "../dashboardPages/UpdateMenu";
import AdminRoute from "../privateRoute/AdminRoute";
import Payment from "../dashboardPages/Payment";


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
        element:<PrivateRoute><UserHome></UserHome></PrivateRoute>
      },
      {
        path:'myCart',
        element:<PrivateRoute><MyCart></MyCart></PrivateRoute>
      },
      {
        path:'paymentHistory',
        element:<PrivateRoute><PaymentHistory></PaymentHistory></PrivateRoute>
      },
      {
  path:'payment',
  element:<Payment></Payment>
      },
      //Now Admin Related Path
      {
        path:'adminHome',
        element:<AdminRoute><AdminHome></AdminHome></AdminRoute>
      },
      {
        path:'addItem',
        element:<AdminRoute><AddItem></AddItem></AdminRoute>
      },
      {
        path:'manageItems',
        element:<AdminRoute><ManageItems></ManageItems></AdminRoute>
      },
      {
        path:'manageUsers',
        element:<AdminRoute><ManageUsers></ManageUsers></AdminRoute>
      },
      {
        path:'updateMenu/:id',
        element:<AdminRoute><UpdateMenu></UpdateMenu></AdminRoute>,
        loader:({params})=>fetch(`http://localhost:5000/menu/${params.id}`)
      }
    ]
  }
]);

export default router;