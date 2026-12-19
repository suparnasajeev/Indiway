import React from "react";
import Card from "../../common/NorthCards";
import varanasi from "../../../assets/images/packages/North/Varanasi.webp";
import varanasi2 from "../../../assets/images/packages/North/varanasi4.webp";
import varanasi3 from "../../../assets/images/packages/North/varanasi3.webp";
import delhi from '../../../assets/images/packages/North/delhi1.webp';
import delhi1 from '../../../assets/images/packages/North/delhi2.webp';
import delhi2 from '../../../assets/images/packages/North/delhi3.webp';
import darjeeling from '../../../assets/images/packages/North/darjeeling.webp';
import darjeeling2 from '../../../assets/images/packages/North/darjeeling1.webp';
import amritsar from '../../../assets/images/packages/North/amritsar.webp';
import punjab1 from '../../../assets/images/packages/North/punjab1.webp';
import jaipur from '../../../assets/images/packages/North/jaipur.webp';
import jaipur1 from '../../../assets/images/packages/North/jaipur1.webp';
import jaipur2 from '../../../assets/images/packages/North/jaipur2..webp';
import agra from '../../../assets/images/packages/North/agra.webp';
import agra1 from '../../../assets/images/packages/North/agra1.webp';
import kashmir from '../../../assets/images/packages/North/kashmir.webp';
import kashmir1 from '../../../assets/images/packages/North/kashmir1.webp';
import kashmir2 from '../../../assets/images/packages/North/kashmir2.webp';
import ladakh from '../../../assets/images/packages/North/ladakh.webp';
import ladakh2 from '../../../assets/images/packages/North/ladakh2.webp';
import assam from '../../../assets/images/packages/North/assam.webp';
import assam1 from '../../../assets/images/packages/North/assam1.webp';
import assam2 from '../../../assets/images/packages/North/assam2.webp';
import kolkata from '../../../assets/images/packages/North/kolkata.webp';
import kolkata1 from '../../../assets/images/packages/North/kolkata1.webp';
import kolkata2 from '../../../assets/images/packages/North/kolkata2.webp';
import konark from '../../../assets/images/packages/North/konark.webp';
import odisha from '../../../assets/images/packages/North/odisha2.webp';
import gujarat from '../../../assets/images/packages/North/gujarat.webp';
import gujarat1 from '../../../assets/images/packages/North/gujarat1.webp';
import gujarat2 from '../../../assets/images/packages/North/gujarat2.webp';
import rishikesh from '../../../assets/images/packages/North/rishikesh.webp';
import sanchi from '../../../assets/images/packages/North/sanchi.webp';
import mp from '../../../assets/images/packages/North/mp.webp'
import ayodhya from '../../../assets/images/packages/North/ayodhya1.webp';
import udaipur from '../../../assets/images/packages/North/udaipur.webp';
import kullu from '../../../assets/images/packages/North/kullu.webp';
import kullu1 from '../../../assets/images/packages/North/kullu1.webp';
import meghalaya from '../../../assets/images/packages/North/meghalaya.webp';
import meghalaya1 from '../../../assets/images/packages/North/meghalaya1.webp';
import bodhgaya from '../../../assets/images/packages/North/bodhgaya.webp';
import bihar1 from '../../../assets/images/packages/North/bihar1.webp';
import shimla from '../../../assets/images/packages/North/shimla.webp';
import shimla1 from '../../../assets/images/packages/North/shimla1.webp';
import shimla2 from '../../../assets/images/packages/North/shimla2.webp';
import kedarnath from '../../../assets/images/packages/North/kedarnath.webp';
import fatehpursikri from '../../../assets/images/packages/North/fatehpursikri.webp';
import sunderbans from '../../../assets/images/packages/North/sunderbans.webp';
import sunderbans1 from '../../../assets/images/packages/North/sunderbans2.webp';
import mussoorie from '../../../assets/images/packages/North/mussoorie.webp';
import gangtok from '../../../assets/images/packages/North/gangtok.webp';
import sikkim1 from '../../../assets/images/packages/North/sikkim2.webp';

function Features() {
        const value = true

    return (
        <div> 
            <section id="packages">
            <div className="text-center mb-0 mt-10">
                <p className="uppercase tracking-[4px] text-blue-800 font-semibold text-sm">
                    Featured Tour Packages
                </p>

                <h2 className="heading-font text-5xl mt-4 text-slate-900">
                    Find Your Perfect Journey
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-15 py-10">
            <Card title="Visit Varanasi" description="5 Days 4 Nights" image={varanasi} id="varanasi"/>
            <Card title="Visit Darjeeling" description="4 Days 3 Nights" image={darjeeling} id="darjeeling"/>
            <Card title="Visit Kashmir" description="4 Days 3 Nights" image={kashmir} id="kashmir"/>
            <Card title="Visit Kolkata" description="5 Days 4 Nights" image={kolkata} id="kolkata"/>
            <Card title="Visit Delhi" description="3 Days 2 Nights" image={delhi} id="delhi"/>
            <Card title="Visit Gujarat" description="5 Days 4 Nights" image={gujarat2} id="gujarat"/>
            <Card title="Visit Madhya Pradesh" description="3 Days 2 Nights" image={sanchi} id="sanchi"/>
            <Card title="Visit Odisha" description="4 Days 3 Nights" image={konark} id="odisha"/>
            <Card title="Visit Ayodhya" description="3 Days 2 Nights" image={ayodhya} id="ayodhya"/>
            <Card title="Visit Ladakh" description="4 Days 3 Nights" image={ladakh} id="ladakh"/>
            <Card title="Visit Assam" description="5 Days 4 Nights" image={assam1} id="assam"/>
            <Card title="Visit Agra" description="3 Days 2 Nights" image={agra} id="agra"/>
            <Card title="Visit Udaipur" description="4 Days 3 Nights" image={udaipur} id="udaipur"/>
            <Card title="Visit Punjab" description="5 Days 4 Nights" image={amritsar} id="punjab"/>
            <Card title="Visit Jaipur" description="4 Days 3 Nights" image={jaipur1} id="jaipur"/>
            <Card title="Visit Kullu" description="4 Days 3 Nights" image={kullu} id="kullu"/>
            <Card title="Visit Meghalaya" description="5 Days 4 Nights" image={meghalaya} id="meghalaya"/>
            <Card title="Visit Bihar" description="3 Days 2 Nights" image={bodhgaya} id="bihar"/> 
            <Card title="Visit Shimla" description="4 Days 3 Nights" image={shimla1} id="shimla"/>
            <Card title="Visit Kedarnath" description="3 Days 2 Nights" image={kedarnath} id="kedarnath"/>
            <Card title="Visit Rishikesh" description="3 Days 2 Nights" image={rishikesh} id="rishikesh"/>
            <Card title="Visit Sunderbans" description="4 Days 3 Nights" image={sunderbans1} id="sunderbans"/>
            <Card title="Visit Mussoorie" description="3 Days 2 Nights" image={mussoorie} id="mussoorie"/>
            <Card title="Visit Sikkim" description="4 Days 3 Nights" image={sikkim1} id="sikkim"/>
            </div>
             </section>
        </div>
    )
}

export default Features;