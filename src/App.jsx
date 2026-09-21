import Header from './components/Header'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'
import SmoothScroll from "./components/SmoothScroll"

const App = () => {
  return (
    <div className="overflow-x-hidden w-full">
      <SmoothScroll/>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default App