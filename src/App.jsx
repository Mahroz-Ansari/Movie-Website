import React from 'react'
import About from './Pages/About'
import Home from './Pages/Home'
import Movie from './component/UI/Movie'
import AppLayout from './component/Layout/AppLayout'
import Contact from './Pages/Contact'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Moviedetails from './component/UI/Moviedetails'
import Errorpage from './Pages/Errorpage'

const App = () => {

  const HydrateFallback = () => <div>Loading your application...</div>;
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <Errorpage />,
      HydrateFallback: HydrateFallback,
      children: [
        {
          path: "/",
          element: <Home />,
          loader: async () => {
            const response = await fetch('https://www.omdbapi.com/?i=3896198&apikey=1c12799f&s=titanic&page=1');
            return response.json();
          },
        },
         {
          path: "/:id",
          element: <Moviedetails />,
          loader: async ({params}) => {
            const response = await fetch(`https://www.omdbapi.com/?i=${params.id}&apikey=1c12799f&`);
            return response.json();
          },
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/movie",
          element: <Movie />,
          loader: async () => {
            const response = await fetch('https://www.omdbapi.com/?i=3896198&apikey=1c12799f&s=titanic&page=1');
            return response.json();
          }
        },
        {
          path: "/movie/:id",
          element: <Moviedetails />,
          loader: async ({params}) => {
            const response = await fetch(`https://www.omdbapi.com/?i=${params.id}&apikey=1c12799f&`);
            return response.json();
          }
        },
        {
          path: "/contact",
          element: <Contact />
        },
      ]
    }
  ])
  return (
    <RouterProvider router={router}></RouterProvider>

  )
}

export default App