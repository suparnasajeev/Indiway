import React from "react";
import Details from "./PackageDetail";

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

import { useParams } from "react-router-dom";

function PackageView() {
    const { id } = useParams();
    console.log(id)

  const tours = {
  keralaBackwaters: {
    images: [kerala1], 
    title: "KERALA BACKWATERS",
    description: "5 Days / 4 Nights | Houseboat Experience",
    places: "Kochi | Munnar | Alleppey | Vembanad Lake",
    days: "5 Days / 4 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC transport, sightseeing, houseboat experience",
    rate: "15,000/-", 
    itinerary: [
      { title: "Day 1", details: "Arrival at Kochi & local sightseeing" },
      { title: "Day 2", details: "Explore Munnar tea gardens and waterfalls" },
      { title: "Day 3", details: "Transfer to Alleppey & enjoy a houseboat cruise" },
      { title: "Day 4", details: "Backwater village experience and leisure activities" },
      { title: "Day 5", details: "Departure with unforgettable memories" }
    ],
    destinationInfo: {
      weather: "22°C - 32°C",
      bestSeason: "September - March",
      famousFor: "Tranquil backwaters, pristine canals & luxurious houseboats"
    }     
  },
  shimoga: {
    images: [r1],
    title: "SHIMOGA KUNCHIKAL WATERFALL TOUR",
    description: "4 Days / 3 Nights | Nature & Waterfall Escape",
    places: "Shivamogga | Kunchikal Falls | Agumbe | Jog Falls",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, guided local visits",
    rate: "14,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Shivamogga and local sightseeing" },
      { title: "Day 2", details: "Visit Kunchikal Falls and surrounding nature spots" },
      { title: "Day 3", details: "Explore Agumbe viewpoints and nearby attractions" },
      { title: "Day 4", details: "Visit Jog Falls and departure" }
    ],
    destinationInfo: {
      weather: "18°C - 34°C",
      bestSeason: "October - March",
      famousFor: "Kunchikal Falls, dense forests & Western Ghats valleys"
    }
  },

  trichykanyakumari: {
    images: [koko],
    title: "TRICHY – KANYAKUMARI TOUR PACKAGE FROM COCHIN",
    description: "5 Days / 4 Nights | Temple & Coastal South India Journey",
    places: "Trichy | Srirangam | Madurai | Kanyakumari | Vivekananda Rock | Thiruvalluvar Statue",
    days: "5 Days / 4 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, ferry charges, guided temple visits",
    rate: "18,000/-",
    itinerary: [
      { title: "Day 1", details: "Cochin to Trichy – Rock Fort Temple visit and local sightseeing" },
      { title: "Day 2", details: "Srirangam Temple and Thiruvanaikaval – travel to Madurai" },
      { title: "Day 3", details: "Madurai sightseeing – Meenakshi Temple and Thirumalai Nayakkar Mahal" },
      { title: "Day 4", details: "Madurai to Kanyakumari – sunset at Triveni Sangam" },
      { title: "Day 5", details: "Sunrise at Kanyakumari – Vivekananda Rock – return to Cochin" }
    ],
    destinationInfo: {
      weather: "20°C - 36°C",
      bestSeason: "October - March",
      famousFor: "Ancient architecture, sacred temples & the meeting of three seas"
    }
  },
  olasingh: {
    images: [tex],
    title: "OLASINGH WEAVER VILLAGE TOUR",
    description: "3 Days / 2 Nights | Handloom & Cultural Heritage Experience",
    places: "Olasingh Weaver Village | Puri | Konark Sun Temple | Chilika Lake",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, village weaving tour, guided sightseeing, entry fees",
    rate: "12,500/-",
    itinerary: [
      { title: "Day 1", details: "Cochin to Bhubaneswar / Puri arrival and transfer to Olasingh Weaver Village" },
      { title: "Day 2", details: "Explore Olasingh weaving community, interact with artisans, visit nearby local markets" },
      { title: "Day 3", details: "Visit Konark Sun Temple and return via Chilika Lake sightseeing (departure)" }
    ],
    destinationInfo: {
      weather: "16°C - 35°C",
      bestSeason: "October - February",
      famousFor: "Traditional handlooms, master artisans & cultural heritage"
    }
  },

  chikmagalurHoranadu: {
    images: [ck],
    title: "CHIKMAGALUR – HORANADU TOUR PACKAGE",
    description: "3 Days / 2 Nights | Hills, Temples & Coffee Plantation Escape",
    places: "Chikmagalur | Mullayanagiri | Baba Budangiri | Horanadu Annapoorneshwari Temple | Coffee Estates",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, coffee plantation visit, temple darshan assistance",
    rate: "13,500/-",
    itinerary: [
      { title: "Day 1", details: "Cochin to Chikmagalur – Arrival and local sightseeing" },
      { title: "Day 2", details: "Mullayanagiri peak, Baba Budangiri, coffee estate visit" },
      { title: "Day 3", details: "Horanadu Annapoorneshwari Temple visit and return journey" }
    ],
    destinationInfo: {
      weather: "15°C - 30°C",
      bestSeason: "September - March",
      famousFor: "Misty mountain peaks, coffee trails & spiritual blessings"
    }
  },

  southIndiaGrand: {
    images: [al],
    title: "BANGALORE – COORG – KERALA TOUR PACKAGE",
    description: "15 Days / 14 Nights | South India Grand Explorer",
    places: "Bangalore | Mysore | Coorg | Wayanad | Munnar | Thekkady | Alleppey | Kovalam | Kochi",
    days: "15 Days / 14 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, houseboat stay in Alleppey, entry tickets (selected), guided tours",
    rate: "45,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Bangalore and local sightseeing" },
      { title: "Day 2", details: "Bangalore to Mysore – Mysore Palace and Brindavan Gardens" },
      { title: "Day 3", details: "Mysore to Coorg – Abbey Falls and coffee plantations" },
      { title: "Day 4", details: "Coorg sightseeing – Raja’s Seat, Dubare Elephant Camp" },
      { title: "Day 5", details: "Coorg leisure day" },
      { title: "Day 6", details: "Coorg to Wayanad – Edakkal Caves and waterfalls" },
      { title: "Day 7", details: "Wayanad sightseeing – Pookode Lake, Banasura Sagar Dam" },
      { title: "Day 8", details: "Wayanad to Munnar – hill drive" },
      { title: "Day 9", details: "Munnar sightseeing – tea gardens, Eravikulam National Park" },
      { title: "Day 10", details: "Munnar leisure and local exploration" },
      { title: "Day 11", details: "Munnar to Thekkady – Periyar Wildlife Sanctuary" },
      { title: "Day 12", details: "Thekkady to Alleppey – houseboat stay" },
      { title: "Day 13", details: "Alleppey to Kovalam – beach relaxation" },
      { title: "Day 14", details: "Kovalam sightseeing and leisure" },
      { title: "Day 15", details: "Return to Kochi / departure" }
    ],
    destinationInfo: {
      weather: "15°C - 35°C",
      bestSeason: "October - March",
      famousFor: "Royal legacy, hill retreats, wildlife reserves & tropical coastlines"
    }
  },

  bangaloreMysoreOoty: {
    images: [ol],
    title: "BANGALORE – MYSORE – OOTY TOUR PACKAGE",
    description: "5 Days / 4 Nights | Heritage & Hill Station Escape",
    places: "Bangalore | Mysore | Ooty",
    days: "5 Days / 4 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, local guide (selected places), pickup and drop",
    rate: "15,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Bangalore and local sightseeing – Lalbagh Botanical Garden, Cubbon Park, Vidhana Soudha" },
      { title: "Day 2", details: "Bangalore to Mysore – Mysore Palace, Chamundi Hills, St. Philomena's Church, Brindavan Gardens" },
      { title: "Day 3", details: "Mysore to Ooty – scenic drive through Bandipur forest, Ooty Lake and Botanical Garden" },
      { title: "Day 4", details: "Ooty sightseeing – Doddabetta Peak, Tea Museum, Rose Garden and local shopping" },
      { title: "Day 5", details: "Departure from Ooty and return journey" }
    ],
    destinationInfo: {
      weather: "12°C - 30°C",
      bestSeason: "October - June",
      famousFor: "Palaces, sprawling gardens, botanical landmarks & cool highlands"
    }
  },

  mumbaiGoaKarnataka: {
    images: [mn],
    title: "MUMBAI – GOA – KARNATAKA TOUR PACKAGE",
    description: "7 Days / 6 Nights | Beaches, Heritage & Nature Journey",
    places: "Mumbai | Goa | Gokarna | Udupi | Mangalore",
    days: "7 Days / 6 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, toll, parking and driver allowance",
    rate: "25,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Mumbai and local sightseeing – Gateway of India, Marine Drive, Juhu Beach" },
      { title: "Day 2", details: "Mumbai to Goa journey" },
      { title: "Day 3", details: "Goa sightseeing – Calangute Beach, Baga Beach, Fort Aguada and churches" },
      { title: "Day 4", details: "Goa to Gokarna – beach exploration and temples" },
      { title: "Day 5", details: "Gokarna to Udupi – Krishna Temple and Malpe Beach" },
      { title: "Day 6", details: "Udupi to Mangalore – city sightseeing and shopping" },
      { title: "Day 7", details: "Departure and return journey" }
    ],
    destinationInfo: {
      weather: "20°C - 35°C",
      bestSeason: "November - February",
      famousFor: "Vibrant coastal lifestyle, golden beaches & historic forts"
    }
  },

  wayanad: {
    images: [wa],
    title: "WAYANAD HILL STATION TOUR PACKAGE",
    description: "3 Days / 2 Nights | Misty Hills & Nature Escape",
    places: "Wayanad",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private vehicle, sightseeing and pickup/drop",
    rate: "9,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and visit to Edakkal Caves, Soochipara Waterfalls" },
      { title: "Day 2", details: "Pookode Lake, Banasura Sagar Dam, tea plantations" },
      { title: "Day 3", details: "Local shopping and departure" }
    ],
    destinationInfo: {
      weather: "18°C - 29°C",
      bestSeason: "October - May",
      famousFor: "Prehistoric caves, dense green plantations & misty valleys"
    }
  },

  karnatakaJainTemple: {
    images: [ka],
    title: "KARNATAKA JAIN TEMPLE TOUR PACKAGE",
    description: "4 Days / 3 Nights | Spiritual & Heritage Journey",
    places: "Shravanabelagola | Moodabidri | Karkala | Dharmasthala",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, AC vehicle, temple visits and sightseeing",
    rate: "12,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Shravanabelagola and temple visit" },
      { title: "Day 2", details: "Travel to Karkala and Moodabidri Jain temples" },
      { title: "Day 3", details: "Visit Dharmasthala and nearby attractions" },
      { title: "Day 4", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "18°C - 34°C",
      bestSeason: "October - March",
      famousFor: "Monolithic architecture, historical basadis & sacred temples"
    }
  },

  coorgKabini: {
    images: [coo1],
    title: "COORG – KABINI TOUR PACKAGE",
    description: "4 Days / 3 Nights | Wildlife & Coffee Trail",
    places: "Coorg | Kabini",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private vehicle, sightseeing and safari assistance",
    rate: "16,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Coorg and visit Abbey Falls, Raja's Seat" },
      { title: "Day 2", details: "Coorg coffee plantations and local sightseeing" },
      { title: "Day 3", details: "Transfer to Kabini and wildlife activities" },
      { title: "Day 4", details: "Departure after breakfast" }
    ],
    destinationInfo: {
      weather: "15°C - 32°C",
      bestSeason: "October - May",
      famousFor: "Aromatic coffee plantations & forest safaris"
    }
  },

  cochinKovalam: {
    images: [can],
    title: "COCHIN – KOVALAM TOUR PACKAGE",
    description: "1 Day | Coastal City Experience",
    places: "Cochin | Kovalam",
    days: "1 Day",
    upcoming: "Contact for Dates",
    inclusion: "Private vehicle, sightseeing, pickup and drop",
    rate: "5,000/-",
    itinerary: [
      { title: "Day 1", details: "Visit Fort Kochi, Chinese Fishing Nets, Marine Drive and Kovalam beach" }
    ],
    destinationInfo: {
      weather: "24°C - 33°C",
      bestSeason: "September - March",
      famousFor: "Colonial port heritage & crescent-shaped sand shorelines"
    }
  },

  thanjavur: {
    images: [tan],
    title: "BRIHADEESWARA TEMPLE TOUR PACKAGE",
    description: "2 Days 1 Night| Chola Heritage & Temple Experience",
    places: "Thanjavur",
    days: "2 Day",
    upcoming: "Contact for Dates",
    inclusion: "Private vehicle, sightseeing, pickup and drop, temple visit",
    rate: "3,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Thanjavur, visit Brihadeeswara Temple, Thanjavur Palace, Art Gallery and local shopping" }
      ,{ title: "Day 2", details: "Departure"}
    ],
    destinationInfo: {
      weather: "22°C - 38°C",
      bestSeason: "October - March",
      famousFor: "Chola architectural design, ancient stone inscriptions & fine arts"
    }
  },

  bangaloreCity: {
    images: [ban1],
    title: "BANGALORE CITY TOUR PACKAGE",
    description: "3 Days / 2 Nights | Garden City Experience",
    places: "Bangalore",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, pickup and drop",
    rate: "8,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and visit Lalbagh Botanical Garden, Cubbon Park and Vidhana Soudha" },
      { title: "Day 2", details: "Visit Bangalore Palace, ISKCON Temple, Commercial Street and local markets" },
      { title: "Day 3", details: "Leisure time and departure" }
    ],
    destinationInfo: {
      weather: "16°C - 33°C",
      bestSeason: "September - February",
      famousFor: "Bustling tech hubs, historical structures & public parks"
    }
  },

  velankanniPilgrimage: {
    images: [vel],
    title: "VELANKANNI PILGRIMAGE TOUR PACKAGE",
    description: "1 Day | Spiritual Journey",
    places: "Velankanni",
    days: "1 Day",
    upcoming: "Contact for Dates",
    inclusion: "Private vehicle, temple visit, pickup and drop",
    rate: "2,500/-",
    itinerary: [
      { title: "Day 1", details: "Visit Basilica of Our Lady of Good Health, Velankanni Beach and local prayer sites" }
    ],
    destinationInfo: {
      weather: "22°C - 37°C",
      bestSeason: "October - March",
      famousFor: "The iconic Marian shrine, spiritual architecture & sea coast"
    }
  },

  mysoreHeritage: {
    images: [my],
    title: "MYSORE HERITAGE TOUR PACKAGE",
    description: "3 Days / 2 Nights | Royal Palace Experience",
    places: "Mysore",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "8,500/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and visit Mysore Palace, St. Philomena's Church and local markets" },
      { title: "Day 2", details: "Visit Chamundi Hills, Mysore Zoo and Brindavan Gardens" },
      { title: "Day 3", details: "Leisure time, shopping and departure" }
    ],
    destinationInfo: {
      weather: "16°C - 34°C",
      bestSeason: "October - March",
      famousFor: "Grand royal palaces, illumination displays & rich sandalwood history"
    }
  },

  munnarHillStation: {
    images: [muna],
    title: "MUNNAR HILL STATION TOUR PACKAGE",
    description: "2 Days / 1 Night | Tea Gardens & Mountain Escape",
    places: "Munnar",
    days: "2 Days / 1 Night",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private vehicle, sightseeing and pickup/drop",
    rate: "6,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Munnar, visit Tea Museum, Mattupetty Dam and Echo Point" },
      { title: "Day 2", details: "Visit Eravikulam National Park, local shopping and departure" }
    ],
    destinationInfo: {
      weather: "10°C - 25°C",
      bestSeason: "September - May",
      famousFor: "Endless rolling tea plantations, cool misty climate & natural reserves"
    }
  },

  hampiHeritage: {
    images: [ha],
    title: "HAMPI HERITAGE TOUR PACKAGE",
    description: "3 Days / 2 Nights | Ancient Ruins & Cultural Journey",
    places: "Hampi",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing, pickup and drop",
    rate: "9,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Hampi, visit Virupaksha Temple, Hampi Bazaar and Hemakuta Hill" },
      { title: "Day 2", details: "Visit Vittala Temple, Stone Chariot, Lotus Mahal, Elephant Stables and Royal Enclosure" },
      { title: "Day 3", details: "Explore local markets and departure" }
    ],
    destinationInfo: {
      weather: "15°C - 38°C",
      bestSeason: "October - March",
      famousFor: "UNESCO monolithic boulders, historic stone ruins & temple architecture"
    }
  },

  kanyakumariTour: {
    images: [kanya],
    title: "KANYAKUMARI TOUR PACKAGE",
    description: "3 Days / 2 Nights | Ocean & Cultural Experience",
    places: "Kanyakumari",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private vehicle, sightseeing and pickup/drop",
    rate: "7,500/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and visit Kanyakumari Beach, Vivekananda Rock Memorial and Thiruvalluvar Statue" },
      { title: "Day 2", details: "Visit Bhagavathy Amman Temple, Gandhi Memorial and local shopping" },
      { title: "Day 3", details: "Sunrise view and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 35°C",
      bestSeason: "October - March",
      famousFor: "Breathtaking multi-ocean horizons, rock monuments & sunset vistas"
    }
  },

  rameshwaramDhanushkodi: {
    images: [rd],
    title: "RAMESHWARAM – DHANUSHKODI TOUR PACKAGE",
    description: "3 Days / 2 Nights | Spiritual & Coastal Journey",
    places: "Rameshwaram | Dhanushkodi",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and temple visit",
    rate: "8,500/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Rameshwaram, visit Ramanathaswamy Temple and Agni Theertham" },
      { title: "Day 2", details: "Explore Dhanushkodi Beach, Ram Setu viewpoint and Pamban Bridge" },
      { title: "Day 3", details: "Local shopping and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 35°C",
      bestSeason: "October - March",
      famousFor: "Sacred cross-ocean bridges, historic beach towns & ancient architecture"
    }
  },

  hillStationEscape: {
    images: [cko],
    title: "COORG – OOTY – KODAIKANAL TOUR PACKAGE",
    description: "7 Days / 6 Nights | South India Hill Station Escape",
    places: "Coorg | Ooty | Kodaikanal",
    days: "7 Days / 6 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "25,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Coorg, visit Abbey Falls and Raja's Seat" },
      { title: "Day 2", details: "Coorg sightseeing and coffee plantation experience" },
      { title: "Day 3", details: "Travel to Ooty, visit Ooty Lake and Botanical Garden" },
      { title: "Day 4", details: "Ooty sightseeing – Doddabetta Peak, Rose Garden and Tea Museum" },
      { title: "Day 5", details: "Travel to Kodaikanal, visit Kodai Lake and local attractions" },
      { title: "Day 6", details: "Kodaikanal sightseeing – Pillar Rocks, Coaker's Walk and Bryant Park" },
      { title: "Day 7", details: "Departure and return journey" }
    ],
    destinationInfo: {
      weather: "10°C - 28°C",
      bestSeason: "October - June",
      famousFor: "Highland pine trails, alpine lakes & cool mountain breeze"
    }
  },

  andamanIslands: {
    images: [anda],
    title: "ANDAMAN & NICOBAR ISLANDS TOUR PACKAGE",
    description: "4 Days / 3 Nights | Tropical Island Adventure",
    places: "Port Blair | Havelock Island | Neil Island",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, ferry transfers, sightseeing, private vehicle and airport pickup/drop",
    rate: "30,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Port Blair, visit Cellular Jail and Light & Sound Show" },
      { title: "Day 2", details: "Travel to Havelock Island, visit Radhanagar Beach and enjoy water activities" },
      { title: "Day 3", details: "Visit Neil Island, explore beaches and return to Port Blair" },
      { title: "Day 4", details: "Shopping and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 32°C",
      bestSeason: "October - May",
      famousFor: "Pristine white sand, coral coast reefs & historic destinations"
    }
  },

  lakshadweepParadise: {
    images: [laksha],
    title: "LAKSHADWEEP ISLAND TOUR PACKAGE",
    description: "4 Days / 3 Nights | Coral Island Paradise",
    places: "Agatti Island | Bangaram Island | Kavaratti",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, meals, island transfers, sightseeing and airport pickup/drop",
    rate: "35,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Agatti Island and beach relaxation" },
      { title: "Day 2", details: "Visit Bangaram Island and enjoy water activities" },
      { title: "Day 3", details: "Explore Kavaratti Island and local culture" },
      { title: "Day 4", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "22°C - 32°C",
      bestSeason: "October - April",
      famousFor: "Turquoise lagoon shorelines, thriving coral ecosystems & water sports"
    }
  },

  puducherryHeritage: {
    images: [andhra],
    title: "PUDUCHERRY TOUR PACKAGE",
    description: "3 Days / 2 Nights | French Heritage & Beach Escape",
    places: "Puducherry | Auroville",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "8,500/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Puducherry, visit Promenade Beach, French Quarter and local cafes" },
      { title: "Day 2", details: "Visit Auroville, Aurobindo Ashram, Paradise Beach and shopping" },
      { title: "Day 3", details: "Leisure time and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 36°C",
      bestSeason: "October - March",
      famousFor: "Yellow colonial villas, bohemian coffee spots & ashram communities"
    }
  },

  telanganaNature: {
    images: [tel],
    title: "TELANGANA HILL STATION TOUR PACKAGE",
    description: "4 Days / 3 Nights | Mountains & Nature Escape",
    places: "Ananthagiri Hills | Bogatha Waterfalls | Nagarjuna Sagar",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "12,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and visit Ananthagiri Hills" },
      { title: "Day 2", details: "Explore Bogatha Waterfalls and nearby nature spots" },
      { title: "Day 3", details: "Visit Nagarjuna Sagar Dam and surroundings" },
      { title: "Day 4", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "16°C - 38°C",
      bestSeason: "October - March",
      famousFor: "Fresh seasonal waterfall flows, river dam lookouts & mountain ranges"
    }
  },

  goaBeach: {
    images: [goa],
    title: "GOA BEACH TOUR PACKAGE",
    description: "4 Days / 3 Nights | Sun, Sand & Fun",
    places: "North Goa | South Goa",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private vehicle, sightseeing and airport/station pickup-drop",
    rate: "15,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and relaxation at the beach" },
      { title: "Day 2", details: "North Goa sightseeing – Baga Beach, Calangute Beach, Fort Aguada" },
      { title: "Day 3", details: "South Goa sightseeing – Colva Beach, Basilica of Bom Jesus, shopping" },
      { title: "Day 4", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "21°C - 34°C",
      bestSeason: "November - February",
      famousFor: "Coastal nightlife, historic structures & dynamic beach sands"
    }
  },

  maduraiRameshwaram: {
    images: [mad],
    title: "MADURAI – RAMESHWARAM TOUR PACKAGE",
    description: "3 Days / 2 Nights | Temple & Heritage Journey",
    places: "Madurai | Rameshwaram",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, temple visits and sightseeing",
    rate: "10,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Madurai, visit Meenakshi Amman Temple and Thirumalai Nayakkar Palace" },
      { title: "Day 2", details: "Travel to Rameshwaram, visit Ramanathaswamy Temple, Pamban Bridge and Agni Theertham" },
      { title: "Day 3", details: "Visit Dhanushkodi and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 37°C",
      bestSeason: "October - March",
      famousFor: "Sky-high gopurams, legendary bridge designs & spiritual heritage"
    }
  },

  westernGhats: {
    images: [west],
    title: "WESTERN GHATS HILL STATION TOUR PACKAGE",
    description: "6 Days / 5 Nights | Forests, Mountains & Waterfalls",
    places: "Munnar | Wayanad | Coorg",
    days: "6 Days / 5 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "22,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Munnar and local sightseeing" },
      { title: "Day 2", details: "Munnar attractions – Tea Museum, Eravikulam National Park and viewpoints" },
      { title: "Day 3", details: "Travel to Wayanad and explore waterfalls" },
      { title: "Day 4", details: "Wayanad sightseeing – Edakkal Caves and Pookode Lake" },
      { title: "Day 5", details: "Travel to Coorg, visit Abbey Falls and Raja's Seat" },
      { title: "Day 6", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "12°C - 30°C",
      bestSeason: "October - March",
      famousFor: "Global biodiversity hotspots, green highlands & woodland trails"
    }
  },

  chikmagalurHillStation: {
    images: [chiki],
    title: "CHIKMAGALUR HILL STATION TOUR PACKAGE",
    description: "4 Days / 3 Nights | Coffee Estates & Mountain Views",
    places: "Chikmagalur | Mullayanagiri | Baba Budangiri",
    days: "4 Days / 3 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "14,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival and local Chikmagalur sightseeing" },
      { title: "Day 2", details: "Visit Mullayanagiri Peak, Baba Budangiri and scenic viewpoints" },
      { title: "Day 3", details: "Explore coffee estates, waterfalls and local markets" },
      { title: "Day 4", details: "Departure journey" }
    ],
    destinationInfo: {
      weather: "15°C - 30°C",
      bestSeason: "September - March",
      famousFor: "Highest peaks in Karnataka, mist-filled ridges & plantation estates"
    }
  },

  mahabalipuram: {
    images: [maha],
    title: "MAHABALIPURAM TOUR PACKAGE",
    description: "3 Days / 2 Nights | Ancient Temples & Coastal Heritage",
    places: "Mahabalipuram | Chennai",
    days: "3 Days / 2 Nights",
    upcoming: "Contact for Dates",
    inclusion: "Hotel stay, breakfast, private AC vehicle, sightseeing and pickup/drop",
    rate: "9,000/-",
    itinerary: [
      { title: "Day 1", details: "Arrival at Mahabalipuram, visit Shore Temple, Five Rathas and local beaches" },
      { title: "Day 2", details: "Explore Arjuna's Penance, Krishna's Butter Ball and nearby attractions" },
      { title: "Day 3", details: "Visit Chennai city attractions and departure" }
    ],
    destinationInfo: {
      weather: "22°C - 36°C",
      bestSeason: "October - March",
      famousFor: "UNESCO rock-cut monuments, beachside monolithic carvings & rich history"
    }
  }
};
        const tour=tours[id];
        if (!tour) {
          return <h2>Tour Package Not Found</h2>;
        }
        return (
            <Details {...tour}/>
        )
}

export default PackageView;