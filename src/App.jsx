import { useState, useEffect } from 'react'
import Nav from './nav'
import All from './All'
import Pizza from './Pizza'
import Sandwich from './sandwich'
import './App.css'
import { Routes, Route, useLocation } from 'react-router-dom'

function App() {
  
 const location = useLocation()

 const[mainContent, setMainContent] = useState({
  phrase: "Where every bite tells a story.", 
  title:"Le Jardin Gourmet", 
  intro: "At Le Jardin Gourmet, we blend fresh, local ingredients with culinary artistry to create unforgettable dining experiences. From our cozy ambiance to our carefully crafted dishes, every visit is a celebration of flavor and hospitality", 
  section:'all'
 })
  

useEffect(()=>{
  if(location.pathname === '/pizza'){
       setMainContent(
        { phrase: "Welcome to our Pizza Section!",
    title: "Le Jardin Gourmet - Pizza",
    intro: "Indulge in our handcrafted pizzas, made with fresh ingredients and baked to perfection...",
    section: 'pizza'
}
       )
  }else if(location.pathname === '/sandwich'){
    setMainContent({
    phrase: "Welcome to our Sandwich Section!",
    title: "Le Jardin Gourmet - Sandwiches",
    intro: "Savor our delicious sandwiches, made with fresh ingredients and crafted to satisfy your cravings...",
    section: 'sandwich'
})

  }else{
    setMainContent(
       {phrase: "Where every bite tells a story.", 
        title:"Le Jardin Gourmet", 
        intro: "At Le Jardin Gourmet, we blend fresh, local ingredients with culinary artistry to create unforgettable dining experiences. From our cozy ambiance to our carefully crafted dishes, every visit is a celebration of flavor and hospitality",
        section:'all'
        
      }
       )
  }
},[location.pathname])


  return (
    <>
   <Nav/>
      
      <div>
        <h4 className='phrase'>{mainContent.phrase}</h4><br />
        <h1 className='title'>{mainContent.title}</h1>
        <p className='intro'>{mainContent.intro}</p>
      </div>
      {mainContent.section === "all" && (
  <>
    <Pizza />
    <Sandwich />
  </>
)}

      
      <Routes>
      <Route path="/all" element={<All />} />
      <Route path='/pizza' element={<Pizza/>}></Route>
      <Route path='/sandwich' element={<Sandwich/>}></Route>
   </Routes>
    </>
  )
}

export default App
