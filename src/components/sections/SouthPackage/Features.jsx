import React from "react";
import Card from "../../common/SouthCards";
import kerala1 from "../../../assets/images/packages/South/kerala1.jpg";
import goa from "../../../assets/images/packages/South/goa.jpg";
import tel from "../../../assets/images/packages/South/tel.jpg";
import andhra from "../../../assets/images/packages/South/andhra.jpg";
import laksha from "../../../assets/images/packages/South/laksha.jpg";
import anda from "../../../assets/images/packages/South/anda.jpg";
import cko from "../../../assets/images/packages/South/cko.jpg";
import rd from "../../../assets/images/packages/South/rd.jpg";
import kanya from "../../../assets/images/packages/South/kanya.jpg";
import ha from "../../../assets/images/packages/South/ha.jpg";
import muna from "../../../assets/images/packages/South/muna.jpg";
import my from "../../../assets/images/packages/South/my.jpg";
import vel from "../../../assets/images/packages/South/vel.jpg";
import ban1 from "../../../assets/images/packages/South/ban1.jpg";
import tan from "../../../assets/images/packages/South/tan.jpg";
import can from "../../../assets/images/packages/South/can.jpg";
import coo1 from "../../../assets/images/packages/South/coo1.jpg";
import ka from "../../../assets/images/packages/South/ka.jpg";
import wa from "../../../assets/images/packages/South/wa.jpg";
import r1 from "../../../assets/images/packages/South/r1.jpg";
import mn from "../../../assets/images/packages/South/mn.jpg";
import ol from "../../../assets/images/packages/South/ol.jpg";
import al from "../../../assets/images/packages/South/al.jpg";
import ck from "../../../assets/images/packages/South/ck.jpg";
import tex from "../../../assets/images/packages/South/tex.jpg";
import koko from "../../../assets/images/packages/South/koko.jpg";
import mad from "../../../assets/images/packages/South/mad.jpg";
import west from "../../../assets/images/packages/South/west.jpg";
import chiki from "../../../assets/images/packages/South/chiki.jpg";
import maha from "../../../assets/images/packages/South/maha.jpg";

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
                    <Card title="Visit Kerala Backwaters" description="5 Days 4 Nights" image={kerala1} id="keralaBackwaters" />
                    <Card title="Visit Shimoga" description="4 Days 3 Nights" image={r1} id="shimoga" />
                    <Card title="Visit Trichy & Kanyakumari" description="5 Days 4 Nights" image={koko} id="trichykanyakumari" />
                    <Card title="Visit Olasingh Weaver Village" description="3 Days 2 Nights" image={tex} id="olasingh" />
                    <Card title="Visit Chikmagalur" description="3 Days 2 Nights" image={ck} id="chikmagalurHoranadu" />
                    <Card title="Visit South India Grand Explorer" description="15 Days 14 Nights" image={al} id="southIndiaGrand" />
                    <Card title="Visit Bangalore, Mysore & Ooty" description="5 Days 4 Nights" image={ol} id="bangaloreMysoreOoty" />
                    <Card title="Visit Mumbai, Goa & Karnataka" description="7 Days 6 Nights" image={mn} id="mumbaiGoaKarnataka" />
                    <Card title="Visit Wayanad" description="3 Days 2 Nights" image={wa} id="wayanad" />
                    <Card title="Visit Karnataka Jain Temples" description="4 Days 3 Nights" image={ka} id="karnatakaJainTemple" />
                    <Card title="Visit Coorg & Kabini" description="4 Days 3 Nights" image={coo1} id="coorgKabini" />
                    <Card title="Visit Cochin & Kovalam" description="1 Day" image={can} id="cochinKovalam" />
                    <Card title="Visit Thanjavur" description="1 Day" image={tan} id="thanjavur" />
                    <Card title="Visit Bangalore" description="3 Days 2 Nights" image={ban1} id="bangaloreCity" />
                    <Card title="Visit Velankanni" description="1 Day" image={vel} id="velankanniPilgrimage" />
                    <Card title="Visit Mysore" description="3 Days 2 Nights" image={my} id="mysoreHeritage" />
                    <Card title="Visit Munnar" description="2 Days 1 Night" image={muna} id="munnarHillStation" />
                    <Card title="Visit Hampi" description="3 Days 2 Nights" image={ha} id="hampiHeritage" />
                    <Card title="Visit Kanyakumari" description="3 Days 2 Nights" image={kanya} id="kanyakumariTour" />
                    <Card title="Visit Rameshwaram & Dhanushkodi" description="3 Days 2 Nights" image={rd} id="rameshwaramDhanushkodi" />
                    <Card title="Visit Coorg, Ooty & Kodaikanal" description="7 Days 6 Nights" image={cko} id="hillStationEscape" />
                    <Card title="Visit Andaman & Nicobar" description="4 Days 3 Nights" image={anda} id="andamanIslands" />
                    <Card title="Visit Lakshadweep" description="4 Days 3 Nights" image={laksha} id="lakshadweepParadise" />
                    <Card title="Visit Puducherry" description="3 Days 2 Nights" image={andhra} id="puducherryHeritage" />
                    <Card title="Visit Telangana" description="4 Days 3 Nights" image={tel} id="telanganaNature" />
                    <Card title="Visit Goa" description="4 Days 3 Nights" image={goa} id="goaBeach" />
                    <Card title="Visit Madurai & Rameshwaram" description="3 Days 2 Nights" image={mad} id="maduraiRameshwaram" />
                    <Card title="Visit Western Ghats" description="6 Days 5 Nights" image={west} id="westernGhats" />
                    <Card title="Visit Chikmagalur Hills" description="4 Days 3 Nights" image={chiki} id="chikmagalurHillStation" />
                    <Card title="Visit Mahabalipuram" description="3 Days 2 Nights" image={maha} id="mahabalipuram" />
                </div>
            </section>
        </div>
    );
}

export default Features;