import AboutHero from "../components/sections/About/AboutHero";
import OurMission from "../components/sections/About/OurMission";
import OurStory from "../components/sections/About/OurStory";
import TravelStats from "../components/sections/About/TravelStats";
import WhyChooseUs from "../components/sections/About/WhyChooseUs";

function About(){
    return(
        <>
        <AboutHero />
        <OurStory />
        <WhyChooseUs />
        <OurMission />
        <TravelStats />
        </>
    );

}

export default About;