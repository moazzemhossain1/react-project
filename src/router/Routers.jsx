import { createBrowserRouter } from "react-router";
import MainLayeout from "../layeout/MainLayeout";
import Books from "../pages/homepage/Books";
import HomePage from "../pages/homepage/HomePage";
import ErrorPage from "../pages/errorePage/ErrorePage";
import BooksDitiles from "../pages/booksDittiles/BooksDitiles";


export const router=createBrowserRouter([
  {
    path:'/',
    Component:MainLayeout,
    children:([
      {
        index:true,
        element:<HomePage></HomePage>
      },
      {
        path:"/books",
        element:<Books></Books>
      },
      {
        path:"/booksDitisle/:bookId",
        Component:BooksDitiles,
        loader: () => fetch('/booksData.json'),
      }
      
    ]),
    errorElement:<ErrorPage></ErrorPage>
  }
])
