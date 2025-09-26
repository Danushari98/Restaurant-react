// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


import React from "react";
import Navbar from "./Restaurant/NavBar";
import Hero from "./Restaurant/Hero";
import About from "./Restaurant/About";
import Menu from "./Restaurant/Menu";
import Gallery from "./Restaurant/Gallery";
import Testimonials from "./Restaurant/Testimonials";
import BookTable from "./Restaurant/BookTable";
import Contact from "./Restaurant/Contact";
import Footer from "./Restaurant/Footer";
import "./Restaurant/Style.css";
import menuItems from "./Restaurant/menuItems";
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Testimonials/>
      <BookTable/>
      <Contact />
      <Footer />
    </>
  );
}

