import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import { RouterProvider } from 'react-router/dom'



import { router } from './router/Routers.jsx'
import Contaxt from './contaxt/Contaxt.jsx'
import { ToastContainer } from 'react-toastify'




createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Contaxt>
    <RouterProvider router={router} />
      <ToastContainer />

    </Contaxt>
    

  
  </StrictMode>
)
