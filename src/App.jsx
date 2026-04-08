import { Route,Routes } from 'react-router-dom'
import './App.css'
import BlogPostsPage from './pages/BlogPostsPage.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import IndividualPostPage from './pages/IndividualPostPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

function App() {
  
 

  return (
    <>
    <Header/>
    <main>
      <Routes>
        <Route path = '/' element = {<BlogPostsPage/>}/>
        <Route path = '/contact' element = {<ContactPage/>}/>
        <Route path = '/about' ></Route>
        <Route path = '/post/:postId' element = {<IndividualPostPage/>}/>
      </Routes>
    </main>
  <Footer/>
     </>
  )
}

export default App
