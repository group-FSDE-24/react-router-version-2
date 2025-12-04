import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Home from './components/pages/Home.tsx'
import About from './components/pages/About.tsx'
import Contacts from './components/pages/Contacts.tsx'
import News from './components/pages/News.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Services1 from './components/pages/HomeComponents/Services1.tsx'
import Services2 from './components/pages/HomeComponents/Services2.tsx'
import Services3 from './components/pages/HomeComponents/Services3.tsx'

const router = createBrowserRouter([
  {
    element:<App />,
    children:[
      {
        path: "/*",
        element: <Home />,
        children:[
          {
            path: "services1",
            element: <Services1 />,
          },
          {
            path: "services2",
            element: <Services2 />,
          },
          {
            path: "services3",
            element: <Services3 />,
          },
        ]
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contacts",
        element: <Contacts />,
      },
      {
        path: "/news/*",
        element: <News />,
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router}/>
)
