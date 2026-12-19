
import Hero from '../components/sections/Home/Hero';
import Destination from '../components/sections/Home/Destination';
import Packages from '../components/sections/Home/Packages';
import WhyChoose from '../components/sections/Home/WhyChoose';
import Gallery from '../components/sections/Home/Gallery';
import Reviews from '../components/sections/Home/Reviews';

import Navbar from '../components/layout/Nav';
import Footer from '../components/layout/Footer';


function Home() {
  return (
    <div>
        <Hero/>
        <Destination/>
        <Packages/>
        <WhyChoose/>
        <Gallery/>
        <Reviews/>
    </div>
  )
}

export default Home