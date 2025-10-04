// import CallToAction from './components/CallToAction'
// import Categories from './components/Categories'
// import Contact from './components/Contact'
// import Home from './components/Home'
// import HowItWorks from './components/HowItWorks'
// import Navbar from './components/Navbar'
// import Sell from './components/sell'
// import Testimonials from './components/Testimonials'
// import './index.css'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// function App() {
//   const router= createBrowserRouter([
//     {
//       path: "/",
//       element: <><Navbar/><Sell/></>
//     }
//   ]);
//   return (
//     <>
//       <Home/>
//       {/* <Navbar/> */}
//       <RouterProvider router={router}/>
//       <Categories/>
//       <HowItWorks/>
//       <CallToAction/>
//       <Testimonials/>
//       <Contact/>
//     </>
//   )
// }

// export default App
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Categories from './components/Categories';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Sell from './components/sell';
import LostFound from './components/LostFound';
import Carpool from './components/Carpool';
import Rent from './components/Rent';
import PublishRent from './components/PublishRent';
import { LostFoundForm } from './components/LostFoundForm';
import ExploreLostFound from './components/explorelostfound';
import BrowseRent from './components/BrowseRent';
import LoginRegister from './components/LoginRegister';
import CategoryItems from './components/CategoryItems';
//import Sell from './components/Sell';

// Layout component with navbar and other shared stuff
const Layout = () => {
  return (
    <>
      <Navbar />
      <Home />
      {/* <Categories /> */}
      {/* <LostFound/> */}
     
      <Testimonials />
      <Contact />
    </>
  );
};

// Router definition
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
  },
  {
    path: "/sell",
    element: (
      <>
        <Navbar />
        <Sell/>
      </>
    ),
  },
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home/>
      </>
    ),
  },
  {
    path: "/carpool",
    element: (
      <>
        <Navbar />
        <Carpool/>
      </>
    ),
  },
  {
    path: "/categories",
    element: (
      <>
        <Navbar />
        <Categories/>
      </>
    ),
  },
  {
    path: "/lostfound",
    element: (
      <>
        <Navbar />
        <LostFound/>
      </>
    ),
  },
  {
    path: "/rent",
    element: (
      <>
        <Navbar />
        <Rent/>
      </>
    ),
  },
  {
    path: "/publishrent",
    element: (
      <>
        <Navbar />
        <PublishRent/>
      </>
    ),
  },
    {
    path: "/lostfoundform",
    element: (
      <>
        <Navbar />
        <LostFoundForm/>
      </>
    ),
  },
  {
    path: "/explorelostfound",
    element: (
      <>
        <Navbar />
        <ExploreLostFound/>
      </>
    ),
  },
  {
    path: "/browserent",
    element: (
      <>
        <Navbar />
        <BrowseRent/>
      </>
    ),
  },
  {
    path: "/loginregister",
    element: (
      <>
        <Navbar />
        <LoginRegister/>
      </>
    ),
  },
  {
  path: "/category/:categoryName",
  element: (
    <>
      <Navbar />
      <CategoryItems/>
    </>
  ),
}

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;