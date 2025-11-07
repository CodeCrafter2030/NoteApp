import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Notes from './components/Notes';
import ViewNotes from './components/ViewNotes';
import EditNote from './components/EditNote';
import Icons from './components/Icons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import NavHome from './components/NavHome';

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:<NavHome />
    },
    {
      path:"/home",
      element:
      <div>
        <Navbar />
        <Home />
      </div>
    },
    {
      path:"/about",
      element:
      <div>
        <Navbar />
        <About />
      </div>
    },
    {
      path:"/contact",
      element:
      <div>
        <Navbar />
        <Contact />
      </div>
    },
    {
      path:"/notes",
      element:
      <div>
        <Navbar />
        <Notes />
      </div>
    },
    {
      path:"/notesview/:id",
      element:<ViewNotes />
    },
    {
      path:"/edit/:id",
      element:<EditNote />
    },
    {
      path:"/icons",
      element:<Icons/>
    }
  ]
)

function App() {
  return (
    <>
     {/* <Navbar /> */}
     <div>
      <RouterProvider router = {router} />
     </div>
    </>
  )
}

export default App
