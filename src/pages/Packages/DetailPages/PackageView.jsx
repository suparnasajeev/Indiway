import React from "react";
import Details from "./PackageDetail";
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
import kolkata1 from '../../../assets/images/packages/North//kolkata1.webp';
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
import { useParams } from "react-router-dom";

function PackageView() {
    const { id } = useParams();
    
        const tours = {
            varanasi: {
                images: [ varanasi, varanasi2, varanasi3 ], 
                title: "Varanasi Tour Package",
                description:"Experience the spiritual heart of India with sacred temples, ancient ghats, and the mesmerizing Ganga Aarti.",
                places: "Varanasi | Prayagraj | Sarnath ",
                days: "5 Days 4 Nights",
                upcoming: "July 7 | Aug 18 | Sep 26",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "19,000/-", 
                itinerary: [
                {
                    title: "Arrival in Varanasi",
                    details: "Arrive at Varanasi, hotel check-in, and evening Ganga Aarti at Dashashwamedh Ghat."
                },
                {
                    title: "Temple Tour",
                    details: "Visit Kashi Vishwanath Temple, Annapurna Temple, and Banaras Hindu University."
                },
                {
                    title: "Sarnath Excursion",
                    details: "Explore Sarnath, Dhamek Stupa, and Sarnath Museum."
                },
                {
                    title: "Prayagraj Visit",
                    details: "Visit Triveni Sangam, Anand Bhavan, and Allahabad Fort."
                },
                {
                    title: "Departure",
                    details: "Morning shopping for Banarasi silk sarees before departure."
                }
                ],
                destinationInfo: {
                    weather: "10°C - 42°C",
                    bestSeason: "October - March",
                    famousFor: "Ghats, Ganga Aarti & Kashi Vishwanath Temple"
                    }     
            },

            darjeeling: {
                images: [darjeeling, darjeeling2 ],
                title: "Darjeeling Tour Package",
                description:"Discover breathtaking Himalayan views, lush tea gardens, and the charm of the famous Toy Train.",
                places: "Darjeeling | Tiger Hill | Batasia Loop | Ghoom Monastery",
                days: "4 Days 3 Nights",
                upcoming: "July 12 | Aug 23 | Oct 5",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "18,000/-",
                itinerary: [
                {
                    title: "Arrival",
                    details: "Reach Darjeeling, hotel check-in, and explore Mall Road."
                },
                {
                    title: "Tiger Hill Sunrise",
                    details: "Witness sunrise at Tiger Hill, visit Ghoom Monastery and Batasia Loop."
                },
                {
                    title: "City Sightseeing",
                    details: "Visit Himalayan Mountaineering Institute, Tea Gardens, and Zoo."
                },
                {
                    title: "Mirik Excursion",
                    details: "Spend the day at Mirik Lake and nearby viewpoints."
                }
                ],
                destinationInfo: {
  weather: "5°C - 20°C",
  bestSeason: "March - May, October - December",
  famousFor: "Tea Gardens & Toy Train"
}
            },

            kashmir: {
                images: [kashmir, kashmir1, kashmir2],
                title: "Kashmir Tour Package",
                description:"Explore snow-capped mountains, serene lakes, and the paradise-like beauty of Kashmir.",
                places: "Srinagar | Gulmarg | Pahalgam | Sonamarg",
                days: "4 Days 3 Nights",
                upcoming:"July 20 | Sep 2 | Oct 14",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "17,500/-",
               itinerary: [
                    {
                        title: "Arrival in Srinagar",
                        details: "Check into a houseboat and enjoy a Shikara ride on Dal Lake."
                    },
                    {
                        title: "Gulmarg",
                        details: "Visit Gulmarg and enjoy the Gondola cable car ride."
                    },
                    {
                        title: "Pahalgam",
                        details: "Explore Betaab Valley, Aru Valley, and Lidder River."
                    },
                    {
                        title: "Departure",
                        details: "Visit Mughal Gardens before heading back."
                    }
                    ],
                    destinationInfo: {
  weather: "-2°C - 30°C",
  bestSeason: "March - October",
  famousFor: "Snow-covered valleys & Dal Lake"
}
            },

            kolkata: {
                images: [kolkata, kolkata1, kolkata2],
                title: "Kolkata Tour Package",
                description:"Immerse yourself in colonial heritage, vibrant culture, and the flavors of the City of Joy.",
                places:"Victoria Memorial | Howrah Bridge | Dakshineswar Temple | Indian Museum",
                days: "5 Days 4 Nights",
                upcoming:"July 15 | Aug 30 | Nov 8",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "16,500/-",
               itinerary: [
                {
                    title: "Arrival",
                    details: "Hotel check-in and evening walk at Park Street."
                },
                {
                    title: "Heritage Tour",
                    details: "Visit Victoria Memorial, Indian Museum, and St. Paul's Cathedral."
                },
                {
                    title: "Temple & Bridge",
                    details: "Explore Dakshineswar Temple, Belur Math, and Howrah Bridge."
                },
                {
                    title: "City Exploration",
                    details: "Visit Eco Park and enjoy local Bengali cuisine."
                },
                {
                    title: "Departure",
                    details: "Shopping at New Market before departure."
                }
                ],
                destinationInfo: {
  weather: "15°C - 38°C",
  bestSeason: "October - February",
  famousFor: "Colonial Heritage & Durga Puja"
}
            },

            delhi: {
                images: [delhi,delhi1,delhi2],
                title: "Delhi Tour Package",
                description: "Journey through India's capital with its iconic monuments, bustling markets, and rich history.",
                places:"India Gate | Red Fort | Qutub Minar | Lotus Temple | Akshardham",
                days: "4 Days 3 Nights",
                upcoming:"July 10 | Aug 21 | Sep 28",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "17,500/-",
               itinerary: [
                {
                    title: "Arrival",
                    details: "Check into hotel and visit India Gate in the evening."
                },
                {
                    title: "Old Delhi",
                    details: "Explore Red Fort, Jama Masjid, Chandni Chowk, and Raj Ghat."
                },
                {
                    title: "New Delhi",
                    details: "Visit Qutub Minar, Lotus Temple, Humayun's Tomb, and Akshardham."
                }
                ], 
                destinationInfo: {
  weather: "7°C - 45°C",
  bestSeason: "October - March",
  famousFor: "Historical monuments & street food"
}
            },

            gujarat: {
                images: [gujarat, gujarat1, gujarat2],
                title: "Gujarat Tour Package",
                description: "Experience majestic temples, vibrant traditions, wildlife sanctuaries, and the White Rann of Kutch.",
                places: "Ahmedabad | Statue of Unity | Gir National Park | Somnath  | Sabarmati | Dwarka | Rani Ki Vav",
                days: "7 Days 6 Nights",
                upcoming: "July 18 | Sep 6 | Nov 16",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "25,000/-",
                itinerary: [
                    {
                        title: "Arrival in Ahmedabad",
                        details: "Visit Sabarmati Ashram, Adalaj Stepwell and Kankaria Lake."
                    },
                    {
                        title: "Rani Ki Vav",
                        details: "Full-day excursion to Rani Ki Vav, the Statue of Unity and overnight stay at Kevadia ."
                    },
                    {
                        title: "Gir",
                        details: "Visit Gir National Park and enjoy Lion Safari."
                    },
                    {
                        title: "Somnath & Dwarka",
                        details: "Visit Somnath Temple, travel to Dwarka and visit Dwarkadhish Temple."
                    },
                    {
                        title: "Departure",
                        details: "Shopping for handicrafts before departure."
                    }
                    ],
                    destinationInfo: {
  weather: "12°C - 42°C",
  bestSeason: "November - February",
  famousFor: "Statue of Unity & White Desert of Kutch"
}
            },

            sanchi: {
                images: [sanchi, mp],
                title: "Madhya Pradesh Tour Package",
                description:"Visit the timeless Buddhist stupas and discover India's rich spiritual and archaeological heritage.",
                places:"Sanchi Stupa | Khajuraho | Orchha | Ujjain | Bhimbetka ",
                days: "4 Days 3 Nights",
                upcoming:"July 25 | Sep 13 | Oct 25",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "16,000/-",
                itinerary: [
                {
                    title: "Arrival",
                    details: "Visit Sanchi Stupa, Ashoka pillar and Buddhist monasteries"
                },
                {
                    title: "Jyotirlinga",
                    details: "Visit Mahakaleshwar Jyotirlinga, Ram Ghat and Sarafa Bazaar."
                },
                {
                    title: "Khajuraho",
                    details: "Explore Khajuraho Monument Complex."
                }, 
                 {
                    title: "Orchha", 
                    details: "Visit Orchha Fort Complex, Raja Mahal and Chaturbhuj Temple"
                },
                {
                    title: "Departure",
                    details: "Shopping at local markets for souvenirs and departure."
                }
                ],
                destinationInfo: {
  weather: "10°C - 40°C",
  bestSeason: "October - March",
  famousFor: "Ancient Buddhist Stupas"
}
            },

            odisha: {
                images: [konark, odisha],
                title: "Odisha Tour Package",
                description:"Explore magnificent temples, pristine beaches, and the architectural marvel of Konark.",
                places: "Konark Sun Temple | Puri | Chilika Lake | Bhubaneswar",
                days: "4 Days 3 Nights",
                upcoming: "Aug 2 | Sep 20 | Nov 1",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "12,000/-",
                itinerary: [
                {
                    title: "Arrival in Bhubaneswar",
                    details: "Visit Lingaraj Temple and Mukteshwar Temple."
                },
                {
                    title: "Konark",
                    details: "Explore the Sun Temple and Chandrabhaga Beach."
                },
                {
                    title: "Puri",
                    details: "Visit Jagannath Temple and relax at Puri Beach."
                },
                {
                    title: "Departure",
                    details: "Shopping for Pattachitra art before departure."
                }
                ],
                destinationInfo: {
  weather: "18°C - 38°C",
  bestSeason: "October - February",
  famousFor: "Sun Temple & Chandrabhaga Beach"
}
            },

            ayodhya: {
                images: [ayodhya],
                title: "Ayodhya Tour Package",
                description:"Walk through the sacred birthplace of Lord Rama and experience its deep spiritual significance.",
                places:"Ram Mandir | Hanuman Garhi | Kanak Bhavan | Saryu Ghat",
                days: "3 Days 2 Nights",
                upcoming: "July 14 | Aug 28 | Oct 12",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "14,500/-",
               itinerary: [
                {
                    title: "Arrival in Ayodhya",
                    details: "Check into the hotel and visit Ram Ki Paidi for the evening Aarti."
                },
                {
                    title: "Temple Tour",
                    details: "Visit Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan, and Nageshwarnath Temple."
                },
                {
                    title: "Departure",
                    details: "Explore local markets for souvenirs before departure."
                }
                ],
                destinationInfo: {
  weather: "8°C - 42°C",
  bestSeason: "October - March",
  famousFor: "Ram Janmabhoomi & Temples"
}
            },

            ladakh: {
                images: [ladakh, ladakh2],
                title: "Ladakh Tour Package",
                description:"Embark on an unforgettable adventure through rugged mountains, crystal-clear lakes, and high-altitude passes.",
                places:"Leh | Pangong Lake | Nubra Valley | Khardung La | Magnetic Hill",
                days: "4 Days 3 Nights",
                upcoming:"July 22 | Aug 31 | Sep 19",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "25,000/-",
                itinerary: [
                {
                    title: "Arrival in Leh",
                    details: "Acclimatize to the altitude and visit Leh Market and Shanti Stupa."
                },
                {
                    title: "Nubra Valley",
                    details: "Cross Khardung La Pass, enjoy camel rides at Hunder Sand Dunes."
                },
                {
                    title: "Pangong Lake",
                    details: "Spend the day at Pangong Lake and admire its changing colors."
                },
                {
                    title: "Departure",
                    details: "Visit Hall of Fame Museum before departure."
                }
                ],
                destinationInfo: {
  weather: "-15°C - 25°C",
  bestSeason: "May - September",
  famousFor: "High-altitude landscapes & Pangong Lake"
}
            },

            assam: {
                images: [assam, assam1, assam2],
                title: "Assam Tour Package",
                description:"Discover lush tea estates, rich wildlife, and the cultural beauty of Northeast India.",
                places:"Kaziranga National Park | Guwahati | Kamakhya Temple | Majuli Island",
                days: "5 Days 4 Nights",
                upcoming: "July 17 | Sep 5 | Nov 9",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "20,000/-",
                itinerary: [
                    {
                        title: "Arrival in Guwahati",
                        details: "Visit Kamakhya Temple and Brahmaputra Riverfront."
                    },
                    {
                        title: "Kaziranga Safari",
                        details: "Enjoy jeep and elephant safaris at Kaziranga National Park."
                    },
                    {
                        title: "Majuli Excursion",
                        details: "Explore Majuli Island, Satras, and Assamese culture."
                    },
                    {
                        title: "Tea Gardens",
                        details: "Visit tea estates and local villages."
                    },
                    {
                        title: "Departure",
                        details: "Shopping for Assam tea before departure."
                    }
                    ],
                    destinationInfo: {
  weather: "10°C - 35°C",
  bestSeason: "November - April",
  famousFor: "Tea Estates & Kaziranga National Park"
}
            },

            agra: {
                images: [agra,agra1, fatehpursikri],
                title: "Agra Tour Package",
                description:"Witness the timeless beauty of the Taj Mahal and explore the grandeur of Mughal architecture.",
                places:"Taj Mahal | Agra Fort | Mehtab Bagh | Fatehpur Sikri",
                days: "3 Days 2 Nights",
                upcoming:"July 11 | Aug 24 | Oct 18",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "23,500/-",
                itinerary: [
                    {
                        title: "Arrival",
                        details: "Check into the hotel and visit Mehtab Bagh for sunset views."
                    },
                    {
                        title: "Taj Mahal",
                        details: "Explore the Taj Mahal, Agra Fort, and Itmad-ud-Daulah."
                    },
                    {
                        title: "Departure",
                        details: "Visit local marble handicraft markets before departure."
                    }
                    ],
                    destinationInfo: {
  weather: "8°C - 45°C",
  bestSeason: "October - March",
  famousFor: "Taj Mahal & Mughal Architecture"
}
            },

            udaipur: {
                images: [udaipur],
                title: "Udaipur Tour Package",
                description:"Experience royal palaces, shimmering lakes, and the romantic charm of the City of Lakes.",
                places:"City Palace | Lake Pichola | Jag Mandir | Sajjangarh Palace",
                days: "4 Days 3 Nights",
                upcoming:"July 27 | Sep 15 | Nov 22",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "18,000/-",
               itinerary: [
                    {
                        title: "Arrival",
                        details: "Hotel check-in and evening boat ride on Lake Pichola."
                    },
                    {
                        title: "City Tour",
                        details: "Visit City Palace, Jagdish Temple, and Saheliyon Ki Bari."
                    },
                    {
                        title: "Kumbhalgarh Excursion",
                        details: "Explore Kumbhalgarh Fort and nearby attractions."
                    },
                    {
                        title: "Departure",
                        details: "Shopping for Rajasthani handicrafts."
                    }
                    ],
                    destinationInfo: {
  weather: "10°C - 38°C",
  bestSeason: "October - March",
  famousFor: "Lakes & Royal Palaces"
}
            },

            punjab: {
                images: [amritsar, punjab1],
                title: "Punjab Tour Package",
                description:"Enjoy vibrant culture, delicious cuisine, and the divine serenity of the Golden Temple.",
                places:"Golden Temple | Wagah Border | Jallianwala Bagh | Durgiana Temple",
                days: "5 Days 4 Nights",
                upcoming:"July 19 | Aug 29 | Oct 11",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "24,000/-",
                itinerary: [
                        {
                            title: "Arrival in Amritsar",
                            details: "Visit Golden Temple and enjoy the evening illumination."
                        },
                        {
                            title: "Historical Tour",
                            details: "Explore Jallianwala Bagh and Partition Museum."
                        },
                        {
                            title: "Wagah Border",
                            details: "Witness the famous Beating Retreat Ceremony."
                        },
                        {
                            title: "City Exploration",
                            details: "Visit Gobindgarh Fort and local markets."
                        },
                        {
                            title: "Departure",
                            details: "Breakfast followed by departure."
                        }
                        ],
                        destinationInfo: {
  weather: "10°C–25°C",
  bestSeason: "October to March",
  famousFor: "Golden Temple, Wagah Border & Sikh heritage."
},
            },

            jaipur: {
                images: [jaipur, jaipur1, jaipur2],
                title: "Jaipur Tour Package",
                description:"Explore magnificent forts, royal palaces, and the colorful heritage of the Pink City.",
                places:"Amber Fort | Hawa Mahal | City Palace | Jantar Mantar | Nahargarh Fort",
                days: "4 Days 3 Nights",
                upcoming:"July 13 | Sep 7 | Nov 2",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "23,000/-",
               itinerary: [
                {
                    title: "Arrival",
                    details: "Hotel check-in and evening at Chokhi Dhani."
                },
                {
                    title: "Royal Heritage",
                    details: "Visit Amber Fort, Jal Mahal, and Hawa Mahal."
                },
                {
                    title: "City Attractions",
                    details: "Explore City Palace, Jantar Mantar, and local bazaars."
                },
                {
                    title: "Departure",
                    details: "Shopping for Jaipur handicrafts before departure."
                }
                ],
                destinationInfo: {
  weather: "8°C - 42°C",
  bestSeason: "October - March",
  famousFor: "Royal Palaces & Forts"
}
            },

            kullu: {
                images: [kullu,kullu1],
                title: "Kullu Tour Package",
                description:"Relax amidst scenic valleys, flowing rivers, and the peaceful beauty of the Himalayas.",
                places: "Kullu Valley | Manikaran | Great Himalayan National Park | Raghunath Temple",
                days: "4 Days 3 Nights",
                upcoming:"July 24 | Aug 27 | Oct 17",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "17,000/-",
               itinerary: [
                    {
                        title: "Arrival",
                        details: "Check into the hotel and relax by the Beas River."
                    },
                    {
                        title: "Adventure Day",
                        details: "Enjoy river rafting and visit Great Himalayan National Park."
                    },
                    {
                        title: "Manikaran",
                        details: "Visit Manikaran Sahib and Kasol."
                    },
                    {
                        title: "Departure",
                        details: "Explore local markets before departure."
                    }
                    ],
                    destinationInfo: {
  weather: "2°C - 25°C",
  bestSeason: "March - June, September - November",
  famousFor: "Valleys & Adventure Sports"
}
            },

            meghalaya: {
                images: [meghalaya, meghalaya1],
                title: "Meghalaya Tour Package",
                description:"Marvel at living root bridges, breathtaking waterfalls, and mist-covered hills.",
                places:"Shillong | Cherrapunji | Dawki | Mawlynnong | Living Root Bridge",
                days: "5 Days 4 Nights",
                upcoming:"Aug 8 | Sep 26 | Nov 15",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "20,000/-",
               itinerary: [
                            {
                                title: "Arrival in Shillong",
                                details: "Visit Ward's Lake and Police Bazaar."
                            },
                            {
                                title: "Cherrapunji",
                                details: "Explore Nohkalikai Falls, Mawsmai Cave, and Seven Sisters Falls."
                            },
                            {
                                title: "Living Root Bridges",
                                details: "Trek to Nongriat Double Decker Living Root Bridge."
                            },
                            {
                                title: "Dawki",
                                details: "Boat ride on the crystal-clear Umngot River."
                            },
                            {
                                title: "Departure",
                                details: "Return to Shillong and depart."
                            }
                            ],
                            destinationInfo: {
  weather: "12°C - 25°C",
  bestSeason: "October - April",
  famousFor: "Living Root Bridges & Waterfalls"
}
            },

            bihar: {
                images: [bodhgaya, bihar1],
                title: "Bihar Tour Package",
                description:"Discover the birthplace of Buddhism and explore ancient sites rich in history and spirituality.",
                places:"Bodh Gaya | Mahabodhi Temple | Nalanda | Rajgir",
                days: "3 Days 2 Nights",
                upcoming:"July 16 | Aug 25 | Oct 30",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "15,000/-",
                itinerary: [
                    {
                        title: "Arrival",
                        details: "Hotel check-in and evening visit to Mahabodhi Temple."
                    },
                    {
                        title: "Buddhist Circuit",
                        details: "Visit Bodhi Tree, Great Buddha Statue, and monasteries."
                    },
                    {
                        title: "Departure",
                        details: "Explore local markets before departure."
                    }
                    ],
                    destinationInfo: {
  weather: "10°C - 40°C",
  bestSeason: "October - March",
  famousFor: "Mahabodhi Temple & Buddhist Pilgrimage"
}
            },

            shimla: {
                images: [shimla,shimla1,shimla2],
                title: "Shimla Tour Package",
                description:"Enjoy cool mountain air, colonial charm, and panoramic Himalayan landscapes.",
                places: "The Ridge | Mall Road | Kufri | Jakhoo Temple",
                days: "4 Days 3 Nights",
                upcoming: "July 21 | Sep 10 | Nov 23",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "24,000/-",
                itinerary: [
                    {
                        title: "Arrival",
                        details: "Check into the hotel and stroll along Mall Road."
                    },
                    {
                        title: "Local Sightseeing",
                        details: "Visit Kufri, Jakhoo Temple, and Christ Church."
                    },
                    {
                        title: "Adventure",
                        details: "Enjoy horse riding and scenic viewpoints."
                    },
                    {
                        title: "Departure",
                        details: "Breakfast and return journey."
                    }
                    ],
                    destinationInfo: {
  weather: "0°C - 28°C",
  bestSeason: "March - June, December - February",
  famousFor: "Hill Station & Mall Road"
}
            },

            kedarnath: {
                images: [kedarnath],
                title: "Kedarnath Tour Package",
                description:"Embark on a sacred pilgrimage to one of the holiest shrines nestled in the Himalayas.",
                places:"Kedarnath Temple | Gaurikund | Bhairavnath Temple | Vasuki Tal",
                days: "4 Days 3 Nights",
                upcoming:"Aug 4 | Sep 18 | Oct 9",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "21,000/-",
               itinerary: [
                            {
                                title: "Arrival",
                                details: "Reach Guptkashi and prepare for the pilgrimage."
                            },
                            {
                                title: "Kedarnath Trek",
                                details: "Trek to Kedarnath Temple and attend evening Aarti."
                            },
                            {
                                title: "Return Journey",
                                details: "Descend to Gaurikund and depart."
                            }
                            ],
                            destinationInfo: {
  weather: "-5°C - 18°C",
  bestSeason: "May - June, September - October",
  famousFor: "Kedarnath Temple & Himalayan Trek"
}
            },

            rishikesh: {
                images: [rishikesh],
                title: "Rishikesh",
  description:
    "Experience the Yoga Capital of the World with thrilling river rafting, sacred Ganga Aarti, scenic Himalayan views, and peaceful temples.",

  fullDescription:
    "Discover the perfect blend of spirituality and adventure in Rishikesh. Visit iconic suspension bridges, witness the mesmerizing Ganga Aarti at Triveni Ghat, enjoy white-water rafting on the Ganges, explore ancient temples, and soak in the breathtaking beauty of the Himalayan foothills. Whether you're seeking peace, yoga, or adventure, Rishikesh offers an unforgettable experience for every traveler.",

  places:
    "Triveni Ghat, Laxman Jhula, Ram Jhula, Neelkanth Mahadev Temple, Beatles Ashram, Parmarth Niketan, Shivpuri",

  days: "5 Days / 4 Nights",

  upcoming:
    "5 Jul | 19 Jul | 2 Aug | 16 Aug | 6 Sep",

  inclusion:
    "Accommodation, Breakfast & Dinner, Private AC Transport, Sightseeing, River Rafting, Tour Guide",

  rate: "18,999",

  destinationInfo: {
    weather: "10°C - 35°C",
    bestSeason: "September - April",
    famousFor: "River Rafting, Yoga, Ganga Aarti & Himalayan Views"
  },

  itinerary: [
    {
      title: "Arrival & Ganga Aarti",
      details:
        "Arrive in Rishikesh, check into the hotel, visit Triveni Ghat and witness the mesmerizing evening Ganga Aarti."
    },
    {
      title: "Temples & Suspension Bridges",
      details:
        "Explore Laxman Jhula, Ram Jhula, Parmarth Niketan, and local markets while enjoying the peaceful riverside atmosphere."
    },
    {
      title: "Adventure Day",
      details:
        "Enjoy exciting white-water river rafting at Shivpuri, optional bungee jumping or zip-lining, and relax by the Ganges."
    },
    {
      title: "Ashrams & Sightseeing",
      details:
        "Visit the Beatles Ashram, Neelkanth Mahadev Temple, and enjoy panoramic Himalayan views."
    },
    {
      title: "Departure",
      details:
        "Enjoy breakfast, shop for souvenirs, and depart with unforgettable memories of Rishikesh."
    }
  ]
            },

            sunderbans: {
                images: [sunderbans,sunderbans1],
                title: "Sunderbans Tour Package",
                description: "Experience thrilling wildlife safaris through the world's largest mangrove forest, home to the Royal Bengal Tiger.",
                places:"Sajnekhali Watch Tower | Sudhanyakhali | Dobanki | Netidhopani",
                days: "4 Days 3 Nights",
                upcoming:"Aug 9 | Oct 4 | Nov 29",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "16,500/-",
               itinerary: [
                        {
                            title: "Arrival",
                            details: "Check into the eco-resort and enjoy a village walk."
                        },
                        {
                            title: "Mangrove Safari",
                            details: "Boat safari through the mangrove forests and wildlife spotting."
                        },
                        {
                            title: "Watch Towers",
                            details: "Visit Sajnekhali, Sudhanyakhali, and Dobanki watch towers."
                        },
                        {
                            title: "Departure",
                            details: "Morning cruise and return to Kolkata."
                        }
                        ],
                        destinationInfo: {
  weather: "15°C - 35°C",
  bestSeason: "November - February",
  famousFor: "Royal Bengal Tigers & Mangrove Forests"
}
            },

            mussoorie: {
                images: [mussoorie],
                title: "Mussoorie Tour Package",
                description:"Escape to the Queen of Hills with scenic viewpoints, waterfalls, and peaceful mountain retreats.",
                places:"Kempty Falls | Gun Hill | Camel's Back Road | Lal Tibba",
                days: "3 Days 2 Nights",
                upcoming:  "July 26 | Sep 14 | Oct 26",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "18,000/-",
                itinerary: [
                    {
                        title: "Arrival",
                        details: "Hotel check-in and evening walk along Mall Road."
                    },
                    {
                        title: "Sightseeing",
                        details: "Visit Kempty Falls, Gun Hill, Camel's Back Road, and Company Garden."
                    },
                    {
                        title: "Departure",
                        details: "Breakfast followed by return journey."
                    }
                    ],
                    destinationInfo: {
  weather: "5°C - 25°C",
  bestSeason: "March - June, September - November",
  famousFor: "Queen of the Hills & Scenic Views"
}
            },

            sikkim: {
                images: [gangtok,sikkim1],
                title: "Sikkim Tour Package",
                description:"Explore snow-capped peaks, colorful monasteries, and the pristine beauty of the Eastern Himalayas.",
                places:"Gangtok | Tsomgo Lake | Nathula Pass | Rumtek Monastery | Baba Mandir",
                days: "4 Days 3 Nights",
                upcoming: "Aug 1 | Sep 24 | Nov 13",
                inclusion: "Hotel | Meals | Sightseeing | Transfers",
                rate: "16,000/-",
             itinerary: [
                {
                    title: "Arrival in Gangtok",
                    details: "Check into the hotel and explore MG Marg."
                },
                {
                    title: "Tsomgo Lake",
                    details: "Visit Tsomgo Lake and Baba Mandir."
                },
                {
                    title: "Gangtok Sightseeing",
                    details: "Explore Rumtek Monastery, Tashi View Point, and Banjhakri Falls."
                },
                {
                    title: "Departure",
                    details: "Shopping for Sikkimese handicrafts before departure."
                }
                ],
                destinationInfo: {
  weather: "4°C - 22°C",
  bestSeason: "March - June, October - December",
  famousFor: "Monasteries & Himalayan Views"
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