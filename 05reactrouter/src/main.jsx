import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Routes from './components/Routes/Routes.jsx'
import App from './App.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: Routes(),
  }
]);

createRoot(document.getElementById('root')).render(
   <RouterProvider router={router} />,
)
