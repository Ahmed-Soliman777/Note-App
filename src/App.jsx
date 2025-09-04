import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AuthLayout from "./Pages/AuthPages/AuthLayout"
import Login from "./Pages/AuthPages/Login/Login"
import Register from "./Pages/AuthPages/Register/Register"
import MainLayout from './Pages/MainPages/MainLayout';
import Home from "./Pages/MainPages/Home/Home";
import { Bounce, ToastContainer } from "react-toastify";
import ProtectRoute from "./Components/ProtectRoute";

function App() {

  const route = createBrowserRouter([
    {
      path: "", element: <AuthLayout />, children: [
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ]
    }, {
      path: "", element: <MainLayout />, children: [
        { index: true, element: <ProtectRoute><Home /></ProtectRoute> }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={route} />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  )
}

export default App
