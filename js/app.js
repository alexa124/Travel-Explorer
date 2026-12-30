
var DESTINATIONS = [
 {name:"Indore",state:"Madhya Pradesh",lat:22.7196,lon:75.8577,cats:["Heritage"],img:"images/indore-2.jpg",tag:"Food Capital",
  desc:"India's cleanest city and its street-food capital — Holkar palaces by day, Sarafa Bazaar's midnight chaat by night.",
  best:"October to March",bestNote:"Pleasant days for palaces and food walks; summers cross 40°C.",
  attractions:[["Rajwada Palace","Seven-storey Holkar palace at the heart of the old city."],["Sarafa Bazaar","Legendary night street-food market — try garadu and bhutte ka kees."],["Lal Bagh Palace","European-style royal palace with grand halls and gardens."],["56 Dukan","The famous 56-shop food street, from poha-jalebi to momos."]],
  tips:["Start with poha-jalebi breakfast — it is a ritual here.","Sarafa Bazaar food stalls open after 9 PM; go hungry.","Day-trip to Ujjain's Mahakaleshwar temple, about an hour away."]},
 {name:"Delhi",state:"Delhi (NCT)",lat:28.6139,lon:77.2090,cats:["Heritage"],img:"images/delhi-3.jpg",tag:"Capital City",
  desc:"A thousand years of empires in one city — Mughal tombs, Lutyens' avenues, and bazaars that never sleep.",
  best:"October to March",bestNote:"Cool, clear days; avoid May–June heat and winter fog delays.",
  attractions:[["India Gate","War memorial and evening picnic lawns on Kartavya Path."],["Red Fort","Shah Jahan's 17th-century fort-palace in Old Delhi."],["Qutub Minar","73-metre victory tower, UNESCO World Heritage Site."],["Humayun's Tomb","Garden tomb that inspired the Taj Mahal."]],
  tips:["Use the metro — it beats traffic and covers most sights.","Old Delhi food walk: parathas in Chandni Chowk at dawn.","Book monument tickets online to skip queues."]},
 {name:"Mumbai",state:"Maharashtra",lat:19.0760,lon:72.8777,cats:["Beaches","Heritage"],img:"images/mumbai-4.jpg",tag:"City of Dreams",
  desc:"The city that never sleeps — colonial facades, sea breeze at Marine Drive, and Bollywood in the air.",
  best:"November to February",bestNote:"Dry and breezy; monsoon (June–Sep) brings heavy rain.",
  attractions:[["Gateway of India","Iconic harbour arch, ferries to Elephanta Caves depart here."],["Marine Drive","The Queen's Necklace — best at sunset and after dark."],["Elephanta Caves","Rock-cut Shiva temples on an island an hour by ferry."],["Bandra–Worli Sea Link","Drive the cable-stayed bridge over Mahim Bay."]],
  tips:["Local trains are fastest; avoid peak hours with luggage.","Try vada pav and pav bhaji at a street stall.","Sunset at Bandra Bandstand beats the crowds at Juhu."]},
 {name:"Jaipur",state:"Rajasthan",lat:26.9124,lon:75.7873,cats:["Heritage"],img:"images/jaipur-5.jpg",tag:"Pink City",
  desc:"The Pink City of forts, palaces and bazaars — Rajasthan's royal capital painted in terracotta rose.",
  best:"October to March",bestNote:"Warm days, cool nights; April–June is fiercely hot.",
  attractions:[["Hawa Mahal","953-window pink facade built for royal women to watch the street."],["Amber Fort","Hilltop fort-palace with mirror-work Sheesh Mahal."],["City Palace","Still home to the royal family; museum and courtyards."],["Jantar Mantar","18th-century astronomical instruments, UNESCO listed."]],
  tips:["Start Amber Fort at opening time to beat heat and crowds.","Bargain in Johari Bazaar — start at half the quoted price.","Evening view of Jal Mahal from the lake promenade is free."]},
 {name:"Goa",state:"Goa",lat:15.2993,lon:74.1240,cats:["Beaches"],img:"images/goa-6.jpg",tag:"Beach Paradise",
  desc:"Palm-fringed beaches, Portuguese churches and susegad afternoons — India's favourite coastal escape.",
  best:"November to February",bestNote:"Sunny beach weather; monsoon seas are rough and shacks close.",
  attractions:[["Baga & Calangute","North Goa's buzzing beach stretch with water sports."],["Palolem Beach","Calm crescent bay in South Goa, great for kayaking."],["Basilica of Bom Jesus","UNESCO church holding St. Francis Xavier's relics."],["Dudhsagar Falls","Four-tiered waterfall on the Goa–Karnataka border."]],
  tips:["Rent a scooter — the best beaches need wheels.","South Goa for quiet, North Goa for nightlife.","Carry cash for beach shacks; cards are hit-or-miss."]},
 {name:"Manali",state:"Himachal Pradesh",lat:32.2396,lon:77.1887,cats:["Mountains"],img:"images/manali-7.jpg",tag:"Mountain Escape",
  desc:"Pine forests, the Beas river and snow peaks — the Himalayas' most loved hill town.",
  best:"October to June",bestNote:"Snow in Dec–Feb; pleasant summers; monsoon landslides possible.",
  attractions:[["Solang Valley","Snow activities, ropeway and paragliding near town."],["Hadimba Temple","Pagoda-style wooden temple in a cedar forest."],["Old Manali","Cafés, bakeries and slow mountain mornings."],["Atal Tunnel & Sissu","Drive through to Lahaul's stark, stunning valley."]],
  tips:["Book Rohtang Pass permits online in advance in season.","Carry layers — evenings turn cold even in June.","Mall Road is for strolling; eat in Old Manali instead."]},
 {name:"Varanasi",state:"Uttar Pradesh",lat:25.3176,lon:82.9739,cats:["Spiritual","Heritage"],img:"images/varanasi-8.jpg",tag:"City of Light",
  desc:"One of the world's oldest living cities — dawn boats on the Ganga and fire-lit evening aartis.",
  best:"October to March",bestNote:"Mild days for ghat walks; summers are scorching.",
  attractions:[["Dashashwamedh Ghat","The grand Ganga Aarti every evening at dusk."],["Sunrise Boat Ride","Row past the ghats as the city wakes — unmissable."],["Kashi Vishwanath Temple","One of the twelve Jyotirlingas, newly expanded corridor."],["Sarnath","Where Buddha gave his first sermon, 10 km away."]],
  tips:["Take the sunrise boat ride before the crowds.","Walk the ghats end to end — about 6 km of riverfront.","Try kachori-sabzi breakfast and Banarasi paan."]},
 {name:"Bengaluru",state:"Karnataka",lat:12.9716,lon:77.5946,cats:["Heritage"],img:"images/bengaluru-9.jpg",tag:"Garden City",
  desc:"India's tech capital with a garden-city soul — palaces, parks, filter coffee and craft beer.",
  best:"Year-round",bestNote:"Famously mild climate; brief evening showers in monsoon.",
  attractions:[["Bangalore Palace","Tudor-style palace modelled on Windsor Castle."],["Lalbagh Botanical Garden","240 acres, glass house and a 3-billion-year-old rock."],["Cubbon Park","Green lung in the city centre, best on Sunday mornings."],["MG Road & Church Street","Bookshops, cafés and the city's social heart."]],
  tips:["Traffic is real — stay near a metro station.","Filter coffee at a darshini is a must-try ritual.","Weekend day-trip: Nandi Hills sunrise, 60 km away."]},
 {name:"Hyderabad",state:"Telangana",lat:17.3850,lon:78.4867,cats:["Heritage"],img:"images/hyderabad-10.jpg",tag:"City of Pearls",
  desc:"Nizami palaces, the Charminar's old-city buzz, and biryani that people cross the country for.",
  best:"October to February",bestNote:"Comfortable days; summers regularly cross 40°C.",
  attractions:[["Charminar","The 1591 four-minaret icon of the old city."],["Golconda Fort","Acoustic marvel — a clap at the gate echoes at the top."],["Hussain Sagar","Heart-shaped lake with a giant Buddha statue."],["Ramoji Film City","One of the world's largest film studio complexes."]],
  tips:["Hyderabadi biryani at lunch, Irani chai with Osmania biscuits after.","Laad Bazaar near Charminar for bangles and pearls.","Golconda sound-and-light show runs in the evening."]},
 {name:"Chennai",state:"Tamil Nadu",lat:13.0827,lon:80.2707,cats:["Beaches","Spiritual"],img:"images/chennai-11.jpg",tag:"Gateway to the South",
  desc:"Temple towers, filter coffee and Marina Beach — the cultural capital of the south.",
  best:"November to February",bestNote:"Warm but bearable; avoid the fierce Apr–June heat.",
  attractions:[["Marina Beach","One of the world's longest urban beaches, sunrise is best."],["Kapaleeshwarar Temple","Rainbow gopuram in Mylapore, centuries old."],["San Thome Basilica","Gothic cathedral built over St. Thomas's tomb."],["Mahabalipuram","Shore Temple and rock carvings, an hour down the coast."]],
  tips:["Start days early — the city wakes with the sun.","Banana-leaf meals and filter coffee are non-negotiable.","December music season if you love Carnatic concerts."]},
 {name:"Kolkata",state:"West Bengal",lat:22.5726,lon:88.3639,cats:["Heritage","Spiritual"],img:"images/kolkata-12.jpg",tag:"City of Joy",
  desc:"Trams, adda, rosogolla and colonial grandeur — India's cultural capital with a poet's heart.",
  best:"October to February",bestNote:"Pleasant winter; Durga Puja (Sep–Oct) is spectacular.",
  attractions:[["Howrah Bridge","Cantilever icon over the Hooghly, best at dawn."],["Victoria Memorial","White marble museum in sprawling gardens."],["Kumartuli","Potters' quarter where Durga idols are sculpted."],["College Street","The world's largest second-hand book market."]],
  tips:["Ride a tram at least once — slow, charming, cheap.","Kathi rolls and mishti doi; thank us later.","Book a Hooghly river cruise at sunset."]},
 {name:"Udaipur",state:"Rajasthan",lat:24.5854,lon:73.7125,cats:["Heritage"],img:"images/udaipur-13.jpg",tag:"City of Lakes",
  desc:"White palaces floating on blue lakes — Rajasthan's most romantic city.",
  best:"September to March",bestNote:"Lakes full after monsoon, days golden and mild.",
  attractions:[["City Palace","Rajasthan's largest palace complex on Lake Pichola."],["Lake Pichola Boat Ride","Sunset cruise past the Lake Palace."],["Jag Mandir","Island palace where Shah Jahan once stayed."],["Sajjangarh Monsoon Palace","Hilltop sunset views over the whole city."]],
  tips:["Sunset boat ride sells out — book by afternoon.","Stay near Lal Ghat for walkable old-city exploring.","Rooftop dinner overlooking the lake is the move."]},
 {name:"Rishikesh",state:"Uttarakhand",lat:30.0869,lon:78.2676,cats:["Spiritual","Mountains"],img:"images/rishikesh-14.jpg",tag:"Yoga Capital",
  desc:"Where the Ganga leaves the mountains — yoga ashrams, river rafting and Beatles history.",
  best:"September to June",bestNote:"Rafting Sep–Jun; monsoon river runs too high.",
  attractions:[["Lakshman Jhula & Ram Jhula","Suspension bridges over the emerald Ganga."],["Triveni Ghat Aarti","Evening fire ceremony on the riverbank."],["River Rafting","Grade II–IV rapids from Shivpuri, 16 km stretch."],["Beatles Ashram","Graffiti-covered ruins where the Beatles meditated."]],
  tips:["Book rafting with a certified operator; mornings are calmer.","Town is vegetarian and alcohol-free — plan accordingly.","Sunrise yoga by the river beats any studio class."]},
 {name:"Agra",state:"Uttar Pradesh",lat:27.1767,lon:78.0081,cats:["Heritage"],img:"images/hero-1.jpg",tag:"City of the Taj",
  desc:"Home of the Taj Mahal — arrive at dawn and watch marble turn from pearl to gold.",
  best:"October to March",bestNote:"Clear mornings; winter fog can hide the Taj till noon.",
  attractions:[["Taj Mahal","The world's greatest monument to love — go at sunrise."],["Agra Fort","Red sandstone city-within-a-city of the Mughals."],["Mehtab Bagh","Moonlight garden with the classic Taj river view."],["Fatehpur Sikri","Akbar's abandoned capital, 40 km away."]],
  tips:["Taj is closed on Fridays; tickets are online-only now.","Sunrise entry = thinnest crowds and best light.","Petha and bedai-jalebi are Agra's edible souvenirs."]},
 {name:"Pune",state:"Maharashtra",lat:18.5204,lon:73.8567,cats:["Mountains","Heritage"],img:"images/pune-15.jpg",tag:"Oxford of the East",
  desc:"Maratha history, student energy and monsoon-green hills ringing the city.",
  best:"October to February",bestNote:"Cool and dry; monsoon treks are lush but slippery.",
  attractions:[["Shaniwar Wada","Peshwa palace fort with evening light show."],["Aga Khan Palace","Where Gandhi was interned; serene gardens."],["Sinhagad Fort","Hill fort trek with famous pithla-bhakri at the top."],["Koregaon Park","Cafés, boutiques and leafy lanes."]],
  tips:["Sinhagad at sunrise, before the weekend crowds.","Misal pav for breakfast — ask for 'medium spicy' first.","Lonavala and Lavasa make easy monsoon day-trips."]}
];

/* ---- Expanded destination database (compact data, expanded below) ---- */
/* [name,state,lat,lon,cats,tag,desc,best,months,tier,attractions,veg,nonveg,stay,event,aliases] */
var EXTRA_DESTINATIONS = [
["Darjeeling","West Bengal",27.0410,88.2663,"Mountains,Heritage","Tea & Toy Train","Himalayan tea gardens, colonial lanes and Kanchenjunga views above the clouds.","October to May",[10,11,12,1,2,3,4,5],1.05,"Tiger Hill|Sunrise over Kanchenjunga on clear mornings;Darjeeling Himalayan Railway|UNESCO toy train through the hills;Batasia Loop|Spiral railway loop with memorial and views;Happy Valley Tea Estate|Working tea garden tours near town","Momos,Thukpa,Aloo dum,Churpi,Darjeeling tea","Pork momos,Chicken thukpa,Shapta,Egg chowmein","Chowrasta / Mall Road and Gandhi Road",["Darjeeling Carnival",12,"Usually December","Culture","Music, food and street events in peak winter season."],"queen of hills"],
["Gangtok","Sikkim",27.3314,88.6138,"Mountains,Spiritual","Himalayan Capital","Sikkim's clean hill capital — monasteries, MG Marg cafes and Himalayan viewpoints.","October to May",[10,11,12,1,2,3,4,5],1.1,"MG Marg|Pedestrian main street with cafes and shops;Rumtek Monastery|Major Tibetan Buddhist monastery near the city;Tsomgo Lake|High-altitude glacial lake, permit needed;Tashi View Point|Kanchenjunga views on clear mornings","Momos,Thukpa,Gundruk soup,Phagshapa-style veg,Nettle soup","Pork momos,Chicken thukpa,Phagshapa,Egg chowmein","MG Marg and Tibet Road",["Losar",2,"Usually February","Festival","Tibetan New Year prayers and celebrations at monasteries."],"sikkim"],
["Shillong","Meghalaya",25.5788,91.8933,"Mountains","Scotland of the East","Pine hills, waterfalls, live music and Khasi culture in Meghalaya's capital.","October to May",[10,11,12,1,2,3,4,5],1.0,"Umiam Lake|Reservoir lake on the Guwahati road;Elephant Falls|Tiered waterfall near town;Shillong Peak|Highest point with city views;Police Bazar|Markets, food and evening buzz","Jadoh-style veg rice,Tungrymbai,Khasi veg thali,Momos,Chowmein","Jadoh,Pork curry,Chicken curry,Fish curry","Police Bazar and Laitumkhrah",["Shillong Autumn Festival",11,"Usually November","Culture","Music, food and culture events across the city."],"meghalaya"],
["Guwahati","Assam",26.1445,91.7362,"Spiritual,Heritage","Gateway to the Northeast","Brahmaputra riverfront, Kamakhya temple and the gateway to all of the Northeast.","October to March",[10,11,12,1,2,3],0.95,"Kamakhya Temple|Major Shakti Peeth on Nilachal Hill;Umananda Island|River island temple by ferry;Brahmaputra Cruise|Sunset cruise on the great river;Assam State Museum|History and culture of the region","Assamese thali,Khar,Vegetable tenga,Masala chai,Pitha","Assamese fish tenga,Duck curry,Chicken curry,Egg curry","Paltan Bazar and GS Road",["Ambubachi Mela",6,"Usually June","Festival","Major Kamakhya temple festival drawing pilgrims from across India."],"assam,kamakhya"],
["Kochi","Kerala",9.9312,76.2673,"Beaches,Heritage","Queen of the Arabian Sea","Chinese fishing nets, spice warehouses, art cafes and island ferries.","October to March",[10,11,12,1,2,3],1.1,"Fort Kochi|Colonial streets, cafes and street art;Chinese Fishing Nets|Iconic shore nets at sunset;Mattancherry Palace|Dutch palace with Kerala murals;Jew Town|Synagogue, spice and antique shops","Kerala sadya,Appam with veg stew,Idiyappam,Vegetable thoran,Banana chips","Kerala fish curry,Prawn roast,Beef fry,Chicken curry","Fort Kochi for heritage stays, MG Road for city hotels",["Kochi-Muziris Biennale",12,"Dec–Mar (every two years)","Culture","India's biggest contemporary art exhibition across Fort Kochi."],"cochin,ernakulam"],
["Munnar","Kerala",10.0889,77.0595,"Mountains","Tea Garden Hills","Rolling tea estates, misty valleys and cool Western Ghats air.","September to May",[9,10,11,12,1,2,3,4,5],1.1,"Tea Museum|How Munnar tea is made, with tastings;Eravikulam National Park|Nilgiri tahr habitat, book entry online;Mattupetty Dam|Boating amid tea hills;Top Station|Valley views towards Tamil Nadu","Kerala meals,Appam,Veg stew,Idli sambar,Spiced tea","Chicken curry,Fish fry,Egg roast,Beef fry","Munnar town and Chithirapuram",["Neelakurinji Bloom",9,"Once in 12 years, monsoon end","Culture","Hills turn blue when kurinji flowers bloom — check the cycle year."],"tea gardens"],
["Alleppey","Kerala",9.4981,76.3388,"Beaches","Backwater Capital","Houseboats, canals and village life on Kerala's famous backwaters.","October to March",[10,11,12,1,2,3],1.1,"Houseboat Cruise|Slow backwater cruise with onboard meals;Alleppey Beach|Pier and sunset views;Vembanad Lake|Kerala's largest lake;Kuttanad Villages|Paddy fields below sea level","Kerala sadya,Appam,Kappa and veg curry,Banana fry","Karimeen fry,Prawn curry,Duck roast,Fish moilee","Near the houseboat jetty and Alleppey beach",["Nehru Trophy Boat Race",8,"Usually August","Festival","Famous snake-boat races on Punnamada Lake."],"alappuzha,backwaters,houseboat"],
["Pondicherry","Puducherry",11.9416,79.8083,"Beaches,Spiritual","French Riviera of the East","French Quarter lanes, promenade sunrises and Auroville's calm nearby.","October to March",[10,11,12,1,2,3],1.05,"Promenade Beach|Seafront walk with Gandhi statue;French Quarter|Mustard-yellow colonial streets and cafes;Sri Aurobindo Ashram|Quiet ashram in the heart of town;Auroville|Experimental township, Matrimandir viewpoint","South Indian meals,Dosa,Crepes and cafe food,Veg thali,Filter coffee","Fish curry,Prawn fry,Chicken curry,Egg dosa","White Town / French Quarter and Mission Street",["Bastille Day",7,"14 July","Culture","French National Day celebrations in the French Quarter."],"puducherry,pondy,auroville"],
["Mahabalipuram","Tamil Nadu",12.6269,80.1927,"Beaches,Heritage","Shore Temple Town","Pallava rock carvings and the Shore Temple by the Bay of Bengal.","November to February",[11,12,1,2],0.95,"Shore Temple|8th-century temple facing the sea;Arjuna's Penance|Giant open-air rock relief;Five Rathas|Monolithic chariot temples;Krishna's Butter Ball|Balancing boulder photo stop","South Indian meals,Dosa,Idli sambar,Veg thali,Filter coffee","Fish fry,Prawn masala,Chicken curry,Egg dosa","Near Shore Temple and East Coast Road",["Mamallapuram Dance Festival",12,"Dec–Jan","Culture","Classical dance performances against the rock monuments."],"mamallapuram"],
["Mysuru","Karnataka",12.2958,76.6394,"Heritage,Spiritual","City of Palaces","The illuminated Mysore Palace, silk, sandalwood and Chamundi Hill.","October to February",[10,11,12,1,2],0.95,"Mysore Palace|Grand palace, lit up on Sundays and festivals;Chamundi Hill|Temple and city views from the hill;Brindavan Gardens|Musical fountain gardens near KRS Dam;Devaraja Market|Flowers, spices and silk in the old market","Mysore masala dosa,Bisi bele bath,Mysore pak,Filter coffee,Veg meals","Chicken biryani,Mutton curry,Fish fry,Egg dosa","Near Mysore Palace and Sayyaji Rao Road",["Mysuru Dasara",10,"Sep–Oct (Navratri)","Festival","Ten-day royal festival with the famous Jumbo Savari procession."],"mysore"],
["Coorg","Karnataka",12.3375,75.8069,"Mountains","Coffee Country","Coffee estates, waterfalls and Kodava hospitality in the Western Ghats.","October to May",[10,11,12,1,2,3,4,5],1.1,"Abbey Falls|Waterfall inside coffee estates;Raja's Seat|Sunset viewpoint over Madikeri;Dubare Elephant Camp|River camp near Kushalnagar;Namdroling Monastery|Golden Temple at Bylakuppe","Akki rotti,Kadambuttu veg,Coorg veg curry,Filter coffee","Pandi curry,Koli curry,Chicken curry,Fish fry","Madikeri town and estate homestays",["Kailpodh",9,"Usually September","Festival","Kodava festival honouring weapons and ancestors."],"kodagu,madikeri"],
["Ooty","Tamil Nadu",11.4102,76.6950,"Mountains","Queen of Hill Stations","Nilgiri toy train, botanical gardens, lake boating and eucalyptus air.","October to June",[10,11,12,1,2,3,4,5,6],1.05,"Nilgiri Mountain Railway|UNESCO toy train from Mettupalayam;Botanical Gardens|Terraced gardens in the town centre;Ooty Lake|Boating with eucalyptus groves;Doddabetta Peak|Highest Nilgiri viewpoint","South Indian meals,Dosa,Varkey biscuits,Homemade chocolates,Filter coffee","Chicken curry,Fish fry,Egg dosa,Mutton curry","Commercial Road and Charing Cross",["Ooty Summer Festival",5,"Usually May","Culture","Flower show and events in peak summer season."],"ootacamund,udhagamandalam,nilgiri"],
["Kodaikanal","Tamil Nadu",10.2381,77.4892,"Mountains","Princess of Hill Stations","Star-shaped lake, pine forests and misty cliff walks.","October to June",[10,11,12,1,2,3,4,5,6],1.0,"Kodai Lake|Boating and cycling around the star lake;Coaker's Walk|Cliff-edge promenade with valley views;Pine Forest|Tall pines, a film-shoot favourite;Bryant Park|Flower gardens near the lake","South Indian meals,Dosa,Homemade chocolates,Veg thali","Chicken curry,Fish fry,Egg dosa,Mutton curry","Near Kodai Lake and Anna Salai",["Summer Festival",5,"Usually May","Culture","Flower and boat festival in peak season."],"kodai"],
["Tirupati","Andhra Pradesh",13.6288,79.4192,"Spiritual","Temple City","Gateway to the Tirumala Venkateswara temple on the Seshachalam hills.","Year-round; cooler Oct–Feb",[10,11,12,1,2],0.9,"Tirumala Temple|One of the world's most visited temples, book darshan online;Sri Kapileswara Temple|Shiva temple at the hill foot;ISKCON Tirupati|Temple and gardens in town;Talakona Waterfall|Forest waterfall day trip","Andhra veg meals,Dosa,Pulihora,Laddu prasadam,Filter coffee","Andhra chicken curry,Egg curry,Fish fry,Chicken biryani","Near Tirupati station and Alipiri for early darshan",["Brahmotsavam",10,"Sep–Oct","Festival","Nine-day grand festival at Tirumala with processions."],"tirumala,balaji"],
["Amritsar","Punjab",31.6340,74.8723,"Spiritual,Heritage","Golden Temple City","The Golden Temple's serenity, langar, and the Wagah border ceremony.","October to March",[10,11,12,1,2,3],0.95,"Golden Temple|Harmandir Sahib and the world's largest free kitchen;Jallianwala Bagh|Memorial garden near the temple;Wagah Border|Evening flag-lowering ceremony;Partition Museum|Stories of 1947 in Town Hall","Amritsari kulcha,Lassi,Langar meal,Paneer dishes,Jalebi","Amritsari fish,Butter chicken,Tandoori chicken,Egg curry","Near Golden Temple and Hall Bazaar",["Baisakhi",4,"Mid-April","Festival","Harvest festival and Khalsa founding day celebrations."],"golden temple,wagah"],
["Chandigarh","Chandigarh",30.7333,76.7794,"Heritage","The City Beautiful","Le Corbusier's planned city — Rock Garden, Sukhna Lake and wide green avenues.","October to March",[10,11,12,1,2,3],1.1,"Rock Garden|Nek Chand's recycled-art wonderland;Sukhna Lake|Boating and promenade at the foothills;Rose Garden|Asia's largest rose garden;Sector 17 Plaza|Shopping and cafe heart of the city","Chole bhature,Paratha,Lassi,Paneer tikka,Chaat","Butter chicken,Tandoori chicken,Fish fry,Egg curry","Sector 17, Sector 35 and near Sukhna Lake",["Chandigarh Carnival",11,"Usually November","Culture","Street festival with food, music and parades."],"rock garden,sukhna"],
["Shimla","Himachal Pradesh",31.1048,77.1734,"Mountains,Heritage","Queen of Hills","Colonial Mall Road, toy train views and pine-covered ridges.","October to June",[10,11,12,1,2,3,4,5,6],1.05,"The Ridge & Mall Road|Colonial promenade and Christ Church;Jakhoo Temple|Hanuman temple above town;Kalka–Shimla Toy Train|UNESCO narrow-gauge railway;Kufri|Snow point and views, 16 km away","Siddu,Aloo paratha,Veg momos,Chole bhature,Masala chai","Chicken momos,Mutton curry,Egg paratha,Chicken curry","Mall Road and Lakkar Bazaar",["Shimla Summer Festival",6,"Usually June","Culture","Cultural shows on the Ridge in peak summer."],"queen of hills"],
["Dharamshala","Himachal Pradesh",32.2190,76.3234,"Mountains,Spiritual","Little Lhasa","Dalai Lama's home, Tibetan monasteries and Dhauladhar views.","October to June",[10,11,12,1,2,3,4,5,6],1.0,"Tsuglagkhang Complex|Dalai Lama temple in McLeod Ganj;Bhagsu Waterfall|Waterfall and temple near McLeod Ganj;Dharamshala Stadium|Cricket ground with mountain backdrop;Triund Trek|Popular ridge trek above McLeod Ganj","Tibetan momos,Thukpa,Veg thali,Bakery items,Masala chai","Chicken momos,Chicken thukpa,Shapta,Egg chowmein","McLeod Ganj for cafes, lower Dharamshala for transport",["Losar",2,"Usually February","Festival","Tibetan New Year at McLeod Ganj monasteries."],"mcleod ganj,mcleodganj"],
["Kasol","Himachal Pradesh",32.0100,77.3150,"Mountains","Parvati Valley Village","Riverside cafes and treks in the Parvati valley — gateway to Kheerganga.","October to June",[10,11,12,1,2,3,4,5,6],0.95,"Parvati River Walk|Riverside trails from the village;Chalal Village|Short forest walk across the bridge;Manikaran|Hot springs and gurudwara, 4 km away;Kheerganga Trek|Hot-spring meadow trek, start from Barshaini","Israeli cafe food,Veg momos,Thukpa,Paratha,Masala chai","Chicken momos,Chicken curry,Egg paratha,Trout fry","Kasol main road and Chalal side",["Manikaran Festivals",4,"Through the year","Festival","Gurudwara and temple celebrations at Manikaran."],"parvati valley,kheerganga,manikaran"],
["Leh Ladakh","Ladakh",34.1526,77.5771,"Mountains,Spiritual","Land of High Passes","Monasteries, Pangong lake, Nubra dunes and stark Himalayan desert.","May to September",[5,6,7,8,9],1.25,"Pangong Tso|Blue high-altitude lake, permit needed;Nubra Valley|Sand dunes and double-humped camels via Khardung La;Thiksey Monastery|Hilltop monastery like a mini Potala;Shanti Stupa|Sunset views over Leh town","Thukpa,Skyu,Momos,Butter tea,Apricot jam","Chicken thukpa,Mutton momos,Egg chowmein,Chicken curry","Leh main bazaar and Changspa",["Hemis Festival",7,"Usually June–July","Festival","Mask dances at Hemis Monastery for Guru Padmasambhava."],"leh,ladakh,pangong,nubra"],
["Srinagar","Jammu & Kashmir",34.0837,74.7973,"Mountains,Beaches","Dal Lake City","Houseboats and shikaras on Dal Lake, Mughal gardens and old-city lanes.","March to October",[3,4,5,6,7,8,9,10],1.1,"Dal Lake|Shikara ride and houseboat stay;Mughal Gardens|Nishat and Shalimar terraced gardens;Shankaracharya Temple|Hill temple with lake views;Old City|Jamia Masjid and spice markets","Kashmiri veg thali,Dam aloo,Haak saag,Kahwa tea,Bakery girda","Rogan josh,Gushtaba,Yakhni,Chicken curry","Boulevard Road and Dal Lake houseboats",["Tulip Festival",4,"Usually April","Festival","Asia's largest tulip garden blooms for a few weeks."],"dal lake,kashmir"],
["Jodhpur","Rajasthan",26.2389,73.0243,"Heritage","Blue City","Mehrangarh Fort above a sea of blue houses and spice markets.","October to March",[10,11,12,1,2,3],0.95,"Mehrangarh Fort|One of India's grandest forts;Jaswant Thada|Marble cenotaph by a lake;Clock Tower & Sardar Market|Spices, textiles and street food;Blue City Lanes|Indigo old-town photo walk","Mirchi bada,Pyaaz kachori,Dal baati,Makhania lassi,Ghewar","Laal maas,Junglee maas,Chicken tikka,Egg curry","Near Clock Tower and old city havelis",["Marwar Festival",10,"Usually October","Culture","Folk music and dance celebrating Marwar heroes."],"blue city,mehrangarh"],
["Jaisalmer","Rajasthan",26.9157,70.9083,"Heritage","Golden City","Living fort, carved havelis and Thar desert camel safaris.","October to March",[10,11,12,1,2,3],1.0,"Jaisalmer Fort|Living fort with homes, temples and cafes;Patwon Ki Haveli|Intricately carved merchant havelis;Sam Sand Dunes|Desert safari and sunset, 40 km away;Gadisar Lake|Boating by old gateways","Dal baati,Ker sangri,Gatte ki sabzi,Kachori,Lassi","Laal maas,Mutton curry,Chicken tikka,Egg curry","Inside/near the fort and Hanuman Chowk",["Desert Festival",2,"Usually Jan–Feb","Festival","Camel races, folk music and turban-tying contests."],"golden city,thar"],
["Pushkar","Rajasthan",26.4899,74.5511,"Spiritual,Heritage","Sacred Lake Town","Brahma temple, ghats around a holy lake and a famous camel fair.","October to March",[10,11,12,1,2,3],0.85,"Pushkar Lake & Ghats|52 ghats around the sacred lake;Brahma Temple|Rare temple dedicated to Brahma;Savitri Temple|Ropeway and hill views;Pushkar Bazaar|Silver, textiles and cafe lanes","Malpua,Falafel and cafe food,Dal baati,Lassi,Veg thali","Egg curry,Chicken curry (outside the holy town centre),Kebab","Near the lake ghats and main bazaar — town is vegetarian",["Pushkar Camel Fair",11,"Oct–Nov (Kartik)","Festival","World-famous camel and livestock fair with cultural events."],"camel fair,brahma"],
["Mount Abu","Rajasthan",24.5926,72.7156,"Mountains,Spiritual","Rajasthan's Hill Station","Rajasthan's only hill station — Dilwara marble temples and Nakki Lake.","October to June",[10,11,12,1,2,3,4,5,6],0.95,"Dilwara Temples|Exquisite Jain marble carvings;Nakki Lake|Boating in the town centre;Sunset Point|Valley sunset views;Guru Shikhar|Highest Aravalli peak nearby","Rajasthani thali,Dal baati,Kachori,Softie ice cream,Masala chai","Chicken curry,Egg curry,Mutton curry,Kebab","Near Nakki Lake and main market",["Summer Festival",5,"Usually May","Culture","Cultural events in Rajasthan's only hill station."],"abu,dilwara"],
["Ahmedabad","Gujarat",23.0225,72.5714,"Heritage,Spiritual","Heritage City","Sabarmati Ashram, pols of the old city and Gujarat's food capital.","October to March",[10,11,12,1,2,3],1.0,"Sabarmati Ashram|Gandhi's ashram on the river;Adalaj Stepwell|Carved stepwell near the city;Sidi Saiyyed Jali|Famous stone lattice window;Manek Chowk|Night street-food market","Gujarati thali,Dhokla,Thepla,Fafda jalebi,Khaman","Chicken curry,Egg dishes,Mutton curry,Chicken biryani","CG Road, Ashram Road and old city heritage stays",["Uttarayan Kite Festival",1,"14–15 January","Festival","The sky fills with kites for Makar Sankranti."],"sabarmati,amdavad"],
["Surat","Gujarat",21.1702,72.8311,"Beaches,Heritage","Diamond City","Textile and diamond hub with famous Surti food and Tapi riverfront.","October to March",[10,11,12,1,2,3],0.95,"Surat Castle|Old fort on the Tapi river;Dumas Beach|Black-sand beach near the city;Dutch Garden|Colonial-era garden and tombs;Textile Markets|Ring Road saree and fabric markets","Locho,Surti undhiyu,Khaman,Ghari sweets,Fafda","Surti fish curry,Prawn dishes,Chicken curry,Egg dishes","Adajan, Athwalines and near Surat station",["Navratri Garba",10,"Sep–Oct","Festival","Nine nights of garba across the city."],"diamond city"],
["Vadodara","Gujarat",22.3072,73.1812,"Heritage","Cultural Capital of Gujarat","Laxmi Vilas Palace, Sayaji Baug and a strong arts and university scene.","October to March",[10,11,12,1,2,3],0.95,"Laxmi Vilas Palace|One of India's largest private palaces;Sayaji Baug|Gardens, zoo and museum;EME Temple|Unique aluminium temple;Champaner-Pavagadh|UNESCO site day trip, 50 km","Gujarati thali,Sev usal,Thepla,Khaman,Fafda jalebi","Chicken curry,Egg curry,Mutton curry,Chicken biryani","Alkapuri and near Vadodara station",["Navratri Garba",10,"Sep–Oct","Festival","Famous large-scale garba nights, especially United Way."],"baroda"],
["Bhopal","Madhya Pradesh",23.2599,77.4126,"Heritage,Spiritual","City of Lakes","Lakes, old-city mosques, tribal museum and Bhimbetka day trips.","October to March",[10,11,12,1,2,3],0.9,"Upper Lake|Boating and lakeside promenade;Taj-ul-Masajid|One of India's largest mosques;Tribal Museum|Beautifully designed tribal art museum;Bhimbetka Caves|Prehistoric rock shelters, 45 km","Poha jalebi,Bhutte ka kees,Dal bafla,Veg thali,Chaat","Bhopali chicken curry,Mutton curry,Kebab,Egg curry","New Market, MP Nagar and lake-view stays",["Bhopal Utsav Mela",12,"Usually December","Culture","Winter fair with food, crafts and shows."],"city of lakes"],
["Khajuraho","Madhya Pradesh",24.8318,79.9199,"Heritage,Spiritual","Temple Sculpture Town","UNESCO temples famous for their intricate medieval sculpture.","October to March",[10,11,12,1,2,3],0.9,"Western Group Temples|Kandariya Mahadeva and Lakshmana temples;Eastern Group Temples|Jain temples in the old village;Light & Sound Show|Evening show at the western group;Raneh Falls|Canyon waterfall day trip","Bundeli thali,Dal bafla,Veg thali,Chaat,Masala chai","Chicken curry,Egg curry,Mutton curry,Kebab","Temple road hotels and Jain temple side",["Khajuraho Dance Festival",2,"Usually February","Culture","Classical dance before the floodlit temples."],"temples"],
["Jabalpur","Madhya Pradesh",23.1815,79.9864,"Heritage","Marble Rocks City","Marble Rocks at Bhedaghat, Dhuandhar falls and Narmada ghats.","October to March",[10,11,12,1,2,3],0.85,"Bhedaghat Marble Rocks|Boat ride between marble cliffs;Dhuandhar Falls|Narmada plunging through marble;Chausath Yogini Temple|Hilltop circular temple;Balancing Rock|Natural rock formation in the city","Poha jalebi,Dal bafla,Veg thali,Chaat,Mawa bati","Chicken curry,Egg curry,Mutton curry,Fish fry","Near Jabalpur station and Wright Town",["Narmada Jayanti",2,"Usually Jan–Feb","Festival","River celebrations at the ghats."],"bhedaghat"],
["Nagpur","Maharashtra",21.1458,79.0882,"Spiritual,Heritage","Orange City","Zero Mile marker, Deekshabhoomi and the gateway to tiger reserves.","October to February",[10,11,12,1,2],0.9,"Deekshabhoomi|Major Buddhist monument;Zero Mile Stone|Geographical centre marker of India;Futala Lake|Evening lakefront and food stalls;Pench Tiger Reserve|Safari day trip, about 90 km","Saoji veg thali,Tarri poha,Orange sweets,Veg thali,Misal","Saoji chicken,Mutton curry,Egg curry,Fish fry","Sitabuldi and Wardha Road",["Nagpur Orange Festival",12,"Usually December","Culture","Orange harvest celebrations and food events."],"orange city,zero mile"],
["Nashik","Maharashtra",19.9975,73.7898,"Spiritual,Heritage","Wine & Temple City","Trimbakeshwar Jyotirlinga, Godavari ghats and India's wine country.","October to March",[10,11,12,1,2,3],0.95,"Trimbakeshwar Temple|Jyotirlinga temple, 30 km away;Ramkund & Panchavati|Godavari ghats and Ramayana sites;Sula Vineyards|Wine tours and tastings;Pandavleni Caves|Ancient Buddhist caves","Misal pav,Sabudana khichdi,Veg thali,Pithla bhakri,Chaat","Chicken thali,Mutton curry,Egg curry,Fish fry","College Road, Gangapur Road and Panchavati",["Kumbh Mela",8,"Every 12 years","Festival","One of the four Kumbh cities — check the cycle year."],"trimbakeshwar,wine"],
["Lonavala","Maharashtra",18.7547,73.4062,"Mountains","Monsoon Getaway","Waterfalls, forts and chikki — Mumbai-Pune's favourite weekend hills.","October to May; monsoon for waterfalls",[10,11,12,1,2,3,4,5,6,7,8,9],1.0,"Tiger Point|Valley viewpoint, best in monsoon;Bhushi Dam|Monsoon picnic spot;Rajmachi Fort|Trek to twin forts;Lohagad Fort|Easy fort trek with views","Vada pav,Misal pav,Chikki,Veg thali,Corn pakoda","Chicken thali,Egg bhurji,Mutton curry,Fish fry","Lonavala main market and Tungarli",["Monsoon Season",7,"June–September","Culture","Waterfalls and mist — the town's peak charm."],"khandala"],
["Mahabaleshwar","Maharashtra",17.9235,73.6586,"Mountains","Strawberry Hills","Strawberry farms, Venna lake and Sahyadri viewpoints.","October to June",[10,11,12,1,2,3,4,5,6],1.05,"Venna Lake|Boating and horse rides;Arthur's Seat|Dramatic valley viewpoint;Mapro Garden|Strawberry products and cafe;Pratapgad Fort|Shivaji-era fort day trip","Strawberry cream,Corn pattice,Veg thali,Misal pav,Chikki","Chicken thali,Mutton curry,Egg curry,Fish fry","Near Venna Lake and main market",["Strawberry Festival",4,"Usually April","Food","Strawberry harvest celebrations at Mapro."],"strawberry,panchgani"],
["Aurangabad","Maharashtra",19.8762,75.3433,"Heritage,Spiritual","Ajanta & Ellora Gateway","Gateway to Ajanta and Ellora caves, Bibi Ka Maqbara and Daulatabad Fort.","October to March",[10,11,12,1,2,3],0.95,"Ellora Caves|Kailasa temple carved from one rock, 30 km;Ajanta Caves|Buddhist cave paintings, 100 km;Bibi Ka Maqbara|Taj-inspired mausoleum in the city;Daulatabad Fort|Hill fort on the Ellora road","Veg thali,Misal pav,Pithla bhakri,Chaat,Sheermal","Naan qalia,Chicken curry,Mutton curry,Egg curry","Station Road and near Bibi Ka Maqbara",["Ajanta-Ellora Festival",12,"Usually December","Culture","Cultural performances celebrating the cave heritage."],"ajanta,ellora,chhatrapati sambhajinagar"],
["Lucknow","Uttar Pradesh",26.8467,80.9462,"Heritage","City of Nawabs","Imambaras, kebabs, chikankari and tehzeeb in the Awadh capital.","October to March",[10,11,12,1,2,3],0.95,"Bara Imambara|Bhulbhulaiya maze and great hall;Rumi Darwaza|Iconic Awadhi gateway;Residency|1857 memorial gardens;Hazratganj|Shopping and cafe heart of the city","Basket chaat,Chole bhature,Malai makhan,Veg biryani,Kulfi","Tunday kebab,Galouti kebab,Awadhi biryani,Chicken curry","Hazratganj and Aminabad",["Lucknow Mahotsav",12,"Usually Nov–Dec","Culture","Crafts, food and cultural festival."],"nawabs,tunday"],
["Ayodhya","Uttar Pradesh",26.7922,82.1998,"Spiritual,Heritage","Ram Janmabhoomi City","Ram Mandir, Sarayu ghats and one of India's oldest sacred cities.","October to March",[10,11,12,1,2,3],0.85,"Ram Mandir|Grand temple at Ram Janmabhoomi, book passes if needed;Hanuman Garhi|Hill temple with city views;Saryu Ghats|Evening aarti on the river;Kanak Bhawan|Ornate temple in the old city","Satvik thali,Kachori sabzi,Chaat,Lassi,Malpua","Chicken curry and egg dishes outside the temple core","Near Ram Mandir and Saryu ghats — mostly vegetarian",["Deepotsav",11,"Oct–Nov (Diwali)","Festival","Record-breaking diya lighting on the Saryu ghats."],"ram mandir,saryu"],
["Prayagraj","Uttar Pradesh",25.4358,81.8463,"Spiritual,Heritage","Sangam City","Triveni Sangam of Ganga, Yamuna and Saraswati; Kumbh's home.","October to March",[10,11,12,1,2,3],0.85,"Triveni Sangam|Boat to the confluence of three rivers;Allahabad Fort|Akbar's fort by the Sangam;Anand Bhavan|Nehru family home museum;Khusro Bagh|Mughal tomb gardens","Kachori sabzi,Chaat,Satvik thali,Lassi,Jalebi","Chicken curry,Egg curry,Mutton curry,Kebab","Civil Lines and near Prayagraj station",["Magh Mela / Kumbh",1,"Jan–Feb (Kumbh every 12 years)","Festival","Massive pilgrim gathering at the Sangam."],"allahabad,sangam,kumbh"],
["Patna","Bihar",25.5941,85.1376,"Heritage,Spiritual","Ancient Pataliputra","Ganga ghats, Takht Sri Patna Sahib and Bihar Museum.","October to March",[10,11,12,1,2,3],0.85,"Takht Sri Patna Sahib|Guru Gobind Singh's birthplace gurudwara;Bihar Museum|Modern museum of Bihar's history;Gandhi Ghat|Ganga aarti and riverfront;Kumhrar|Ancient Pataliputra ruins","Litti chokha,Sattu paratha,Chaat,Khaja sweets,Veg thali","Chicken curry,Mutton curry,Fish fry,Egg curry","Frazer Road, Boring Road and near Patna Junction",["Chhath Puja",11,"Oct–Nov","Festival","Sun worship on the Ganga ghats — Bihar's biggest festival."],"pataliputra"],
["Ranchi","Jharkhand",23.3441,85.3096,"Mountains","City of Waterfalls","Waterfalls, lakes and the gateway to Jharkhand's forests.","October to March",[10,11,12,1,2,3],0.85,"Hundru Falls|Tall waterfall outside the city;Dassam Falls|Kanchi river cascade;Rock Garden & Kanke Dam|Garden by the reservoir;Jagannath Temple|Hill temple with city views","Litti chokha,Dhuska,Chaat,Veg thali,Thekua","Chicken curry,Mutton curry,Fish fry,Egg curry","Main Road and Lalpur",["Sarhul",4,"Usually March–April","Festival","Tribal spring festival celebrating sal trees."],"waterfalls"],
["Bhubaneswar","Odisha",20.2961,85.8245,"Spiritual,Heritage","Temple City of India","Lingaraj temple, ancient caves and Odisha's capital.","October to March",[10,11,12,1,2,3],0.9,"Lingaraj Temple|Towering Kalinga temple in old town;Udayagiri & Khandagiri|Ancient Jain cave hills;Dhauli Shanti Stupa|Peace pagoda where Ashoka turned to dhamma;Nandankanan Zoo|White tiger safari park","Odia veg thali,Dalma,Pakhala,Chhena poda,Rasagola","Odia fish curry,Prawn curry,Chicken curry,Egg curry","Saheed Nagar, Patia and old town",["Ekamra Utsav",1,"Usually January","Culture","City festival of heritage, food and crafts."],"lingaraj,temple city"],
["Puri","Odisha",19.8135,85.8312,"Beaches,Spiritual","Jagannath Dham","Jagannath temple, Rath Yatra and a long golden beach.","October to March",[10,11,12,1,2,3],0.9,"Jagannath Temple|One of the Char Dham, famous for Rath Yatra;Puri Beach|Golden beach with lifeguard zones;Konark Sun Temple|UNESCO chariot temple day trip, 35 km;Chilika Lake|Dolphins and migratory birds at Satapada","Mahaprasad,Odia veg thali,Dalma,Chhena poda,Khaja","Fish curry,Prawn curry,Crab curry,Chicken curry","Grand Road and Marine Drive beachfront",["Rath Yatra",7,"Usually June–July","Festival","The world-famous chariot festival of Lord Jagannath."],"jagannath,konark,rath yatra"],
["Visakhapatnam","Andhra Pradesh",17.6868,83.2185,"Beaches","City of Destiny","Beach road, submarine museum and Araku valley trips.","October to March",[10,11,12,1,2,3],1.0,"RK Beach|City beach with INS Kursura submarine museum;Kailasagiri|Hill park with sea views and ropeway;Araku Valley|Coffee valley train ride, full day;Borra Caves|Million-year-old limestone caves","Andhra veg meals,Dosa,Pulihora,Veg biryani,Filter coffee","Andhra fish curry,Prawn fry,Chicken biryani,Egg curry","Beach Road and Dwaraka Nagar",["Visakha Utsav",12,"Usually December","Culture","Beach festival with cultural programmes."],"vizag,araku"],
["Vijayawada","Andhra Pradesh",16.5062,80.6480,"Spiritual,Heritage","Krishna River City","Kanaka Durga temple, Prakasam Barrage and Undavalli caves.","October to February",[10,11,12,1,2],0.9,"Kanaka Durga Temple|Hill temple over the Krishna river;Prakasam Barrage|Iconic barrage and river views;Undavalli Caves|Rock-cut caves across the river;Bhavani Island|River island park","Andhra veg meals,Dosa,Pesarattu,Veg biryani,Filter coffee","Andhra chicken curry,Fish curry,Egg curry,Chicken biryani","Benz Circle, MG Road and near the station",["Dasara at Kanaka Durga Temple",10,"Sep–Oct","Festival","Grand Navratri celebrations on Indrakeeladri hill."],"krishna river"],
["Dehradun","Uttarakhand",30.3165,78.0322,"Mountains","Gateway to the Hills","Doon valley base for Mussoorie, Rishikesh and forest research institutes.","October to June",[10,11,12,1,2,3,4,5,6],0.95,"Robber's Cave|River cave walk near the city;Sahastradhara|Sulphur springs and waterfalls;Mindrolling Monastery|Large Tibetan monastery;Forest Research Institute|Colonial building and museum","Garhwali thali,Momos,Veg thali,Bakery items,Masala chai","Chicken momos,Chicken curry,Egg paratha,Mutton curry","Rajpur Road, Clock Tower and Paltan Bazaar",["Jhanda Mela",3,"Usually March","Festival","Major fair at Guru Ram Rai Darbar Sahib."],"doon"],
["Haridwar","Uttarakhand",29.9457,78.1642,"Spiritual","Gateway to the Gods","Har Ki Pauri aarti and the Ganga entering the plains.","October to March",[10,11,12,1,2,3],0.85,"Har Ki Pauri|Evening Ganga aarti at the main ghat;Mansa Devi Temple|Ropeway hill temple;Chandi Devi Temple|Hill temple across the river;Rajaji National Park|Safari gate near the city","Satvik thali,Aloo puri,Kachori,Lassi,Jalebi","Egg and chicken dishes outside the holy core, towards Jwalapur","Near Har Ki Pauri and Haridwar station — vegetarian town",["Kumbh Mela",4,"Every 12 years; annual Kanwar Yatra in monsoon","Festival","One of the four Kumbh cities."],"har ki pauri,kumbh"],
["Mussoorie","Uttarakhand",30.4598,78.0644,"Mountains","Queen of the Hills","Mall Road walks, Kempty Falls and Doon valley views.","October to June",[10,11,12,1,2,3,4,5,6],1.05,"Mall Road & Camel's Back Road|Classic hill-town promenades;Kempty Falls|Popular waterfall, 15 km away;Gun Hill|Ropeway viewpoint over the town;Lal Tibba|Highest point with Himalayan views","Momos,Veg thali,Paratha,Bakery items,Masala chai","Chicken momos,Mutton curry,Egg paratha,Chicken curry","Mall Road and Library Bazaar",["Mussoorie Winterline Carnival",12,"Usually December","Culture","Winter festival celebrating the rare winterline phenomenon."],"queen of hills,kempty"],
["Nainital","Uttarakhand",29.3919,79.4542,"Mountains","Lake District Town","Emerald Naini Lake, Mall Road and Kumaon lake day trips.","October to June",[10,11,12,1,2,3,4,5,6],1.0,"Naini Lake|Boating in the heart of town;Naina Devi Temple|Lakeside temple;Snow View Point|Ropeway to Himalayan views;Bhimtal & Sattal|Quieter lakes nearby","Kumaoni thali,Bal mithai,Momos,Veg thali,Masala chai","Chicken curry,Mutton curry,Egg paratha,Fish fry","Mall Road and Tallital",["Nanda Devi Mahotsav",9,"Usually September","Festival","Kumaon's major goddess festival."],"naini lake,kumaon"],
["Jim Corbett","Uttarakhand",29.5300,78.7747,"Mountains","Tiger Reserve","India's oldest national park — jeep safaris and Ramganga river forests.","November to June",[11,12,1,2,3,4,5,6],1.15,"Jeep Safari|Bijrani and Jhirna zones, book permits online;Dhikala Zone|Core forest stay, advance booking needed;Garjiya Devi Temple|River island temple near Ramnagar;Corbett Museum|Jim Corbett's home at Kaladhungi","Kumaoni thali,Veg thali,Paratha,Momos,Masala chai","Chicken curry,Egg curry,Mutton curry,Kebab","Ramnagar and Dhikula road resorts",["Park Opening Season",11,"Mid-November","Culture","Core zones open after monsoon — best safari months begin."],"corbett,ramnagar,tiger,safari"],
["Agartala","Tripura",23.8315,91.2868,"Heritage,Spiritual","Tripura Capital","Ujjayanta Palace, Neermahal lake palace and Tripura's royal heritage.","October to March",[10,11,12,1,2,3],0.85,"Ujjayanta Palace|White royal palace and state museum;Neermahal|Lake palace at Melaghar, day trip;Tripura Sundari Temple|Shakti Peeth at Udaipur town;Sepahijala Sanctuary|Wildlife sanctuary near the city","Tripuri veg thali,Mui borok dishes,Bamboo shoot curry,Pitha","Fish curry,Duck curry,Chicken curry,Pork dishes","Near Ujjayanta Palace and Battala",["Kharchi Puja",7,"Usually July","Festival","Major Tripura festival at Chaturdash Devta temple."],"tripura,neermahal"],
["Imphal","Manipur",24.8170,93.9368,"Heritage,Spiritual","Manipur Capital","Kangla Fort, Ima Keithel women's market and Loktak lake trips.","October to March",[10,11,12,1,2,3],0.85,"Kangla Fort|Historic royal citadel in the city;Ima Keithel|Asia's largest women-run market;Loktak Lake|Floating phumdi lake, day trip;Shree Govindajee Temple|Vaishnavite temple by the palace","Manipuri veg thali,Chak-hao kheer,Eromba,Chamthong","Fish curry,Chicken curry,Egg curry,Pork dishes","Thangal Bazar and near Kangla Fort",["Sangai Festival",11,"Usually November","Culture","Manipur's biggest tourism and culture festival."],"manipur,loktak"],
["Aizawl","Mizoram",23.7271,92.7176,"Mountains","Mizoram Capital","Ridge-top city above clouds, Mizo culture and bamboo forests.","October to May",[10,11,12,1,2,3,4,5],0.9,"Solomon's Temple|Grand white temple on the ridge;Durtlang Hills|City and valley views;Mizoram State Museum|Mizo history and culture;Bara Bazar|Local markets and food","Bai (veg stew),Mizo veg thali,Momos,Chowmein","Pork dishes,Chicken curry,Smoked meat,Egg chowmein","Zarkawt and Chanmari",["Chapchar Kut",3,"Usually March","Festival","Mizoram's biggest spring festival with bamboo dance."],"mizoram"],
["Kohima","Nagaland",25.6751,94.1086,"Mountains,Heritage","Naga Hills Capital","War cemetery, Naga heritage village and Hornbill festival country.","October to May",[10,11,12,1,2,3,4,5],0.9,"Kohima War Cemetery|WWII memorial in the city centre;Kisama Heritage Village|Hornbill festival site, 12 km;Kohima Cathedral|Hilltop cathedral with views;Dzukou Valley Trek|Famous valley trek from Viswema","Naga veg thali,Bamboo shoot dishes,Momos,Chowmein","Smoked pork,Chicken curry,Fish dishes,Egg chowmein","Near the War Cemetery and PR Hill",["Hornbill Festival",12,"1–10 December","Festival","Nagaland's famous festival of festivals at Kisama."],"nagaland,hornbill"],
["Itanagar","Arunachal Pradesh",27.0844,93.6053,"Mountains,Heritage","Arunachal Capital","Ita Fort, Ganga Lake and the gateway to Arunachal's tribal heartland.","October to April",[10,11,12,1,2,3,4],0.9,"Ita Fort|15th-century fort that names the city;Ganga Lake (Gyekar Sinyi)|Forest lake near the city;Jawaharlal Nehru Museum|Tribal culture of Arunachal;Gompa Temple|Buddhist temple with city views","Thukpa,Momos,Veg thali,Bamboo shoot dishes","Pork dishes,Chicken curry,Fish curry,Egg chowmein","Near the Secretariat and Naharlagun",["Losar",2,"Usually February","Festival","Tibetan New Year celebrations in the state."],"arunachal"],
["Raipur","Chhattisgarh",21.2514,81.6296,"Heritage","Chhattisgarh Capital","Chhattisgarh's capital — lakes, tribal culture and Sirpur day trips.","October to February",[10,11,12,1,2],0.85,"Marine Drive Raipur|Telibandha lake promenade;Mahant Ghasidas Museum|Tribal and regional history;Nandan Van Zoo|Jungle safari near the city;Sirpur|Ancient Buddhist site day trip","Chhattisgarhi thali,Chila,Faraa,Thethri,Veg thali","Chicken curry,Mutton curry,Fish fry,Egg curry","Pandri, Telibandha and near Raipur station",["Rajyotsava",11,"1 November","Culture","Chhattisgarh state formation day celebrations."],"chhattisgarh"],
["Hampi","Karnataka",15.3350,76.4600,"Heritage,Spiritual","Vijayanagara Ruins","Boulder landscapes and the ruined capital of the Vijayanagara empire.","October to February",[10,11,12,1,2],0.9,"Virupaksha Temple|Living temple by the Tungabhadra;Vittala Temple|Stone chariot and musical pillars;Matanga Hill|Sunrise over the ruins;Hampi Bazaar|Old market street to the temple","South Indian meals,Dosa,Banana-leaf meals,Filter coffee,Veg thali","Chicken curry,Egg dosa,Fish fry,Mutton curry","Hampi village and Kamalapura; Hospet for hotels",["Hampi Utsav",11,"Usually Nov–Jan","Culture","Cultural festival among the ruins."],"vijayanagara,stone chariot"],
["Madurai","Tamil Nadu",9.9252,78.1198,"Spiritual,Heritage","Temple City","Meenakshi temple's towering gopurams and jasmine-scented streets.","October to March",[10,11,12,1,2,3],0.9,"Meenakshi Amman Temple|Iconic gopurams and thousand-pillar hall;Thirumalai Nayakkar Palace|Grand 17th-century palace;Gandhi Museum|Memorial museum in the city;Alagar Kovil|Hill temple day trip","Jigarthanda,Idli sambar,Dosa,Veg meals,Filter coffee","Madurai mutton curry,Chicken curry,Fish fry,Egg dosa","Near Meenakshi temple and Madurai station",["Chithirai Festival",4,"Usually April","Festival","Meenakshi's celestial wedding festival."],"meenakshi"],
["Thiruvananthapuram","Kerala",8.5241,76.9366,"Beaches,Spiritual","Kerala Capital","Padmanabhaswamy temple, Kovalam beach and Kerala's capital calm.","October to March",[10,11,12,1,2,3],1.0,"Padmanabhaswamy Temple|Famous Vishnu temple, dress code applies;Kovalam Beach|Lighthouse beach, 16 km away;Napier Museum|Art and history in a garden setting;Poovar Island|Backwater and beach day trip","Kerala sadya,Appam with veg stew,Idiyappam,Banana chips","Kerala fish curry,Prawn roast,Chicken curry,Beef fry","MG Road, East Fort and Kovalam",["Attukal Pongala",2,"Usually Feb–Mar","Festival","One of the world's largest women's festivals."],"trivandrum,kovalam"],
["Gokarna","Karnataka",14.5479,74.3188,"Beaches,Spiritual","Temple Beach Town","Temple town meets quiet beaches — Om Beach and cliff walks.","October to March",[10,11,12,1,2,3],0.95,"Om Beach|Om-shaped bay with cafes;Mahabaleshwar Temple|Ancient Shiva temple in town;Kudle Beach|Sunset beach near town;Half Moon & Paradise Beach|Cliff-trek beaches","South Indian meals,Dosa,Veg thali,Cafe food,Filter coffee","Fish thali,Prawn fry,Chicken curry,Egg dosa","Gokarna town and Kudle/Om beach stays",["Mahashivratri",2,"Feb–Mar","Festival","Major Shiva festival at Mahabaleshwar temple."],"om beach"]
];
var CATEGORY_IMG = {Mountains:"images/img-16.png",Beaches:"images/img-17.png",Heritage:"images/img-18.png",Spiritual:"images/img-19.png"};
EXTRA_DESTINATIONS.forEach(function(x){
  DESTINATIONS.push({
    name:x[0], state:x[1], lat:x[2], lon:x[3], cats:x[4].split(","), img:CATEGORY_IMG[x[4].split(",")[0]],
    tag:x[5], desc:x[6], best:x[7],
    bestNote:"Best in "+x[7].toLowerCase()+". Check the live forecast before fixing dates.",
    attractions:x[10].split(";").map(function(a){ var p=a.split("|"); return [p[0],p[1]||""]; }),
    tips:["Start sightseeing early to beat crowds and heat.",
          "Stay near "+x[13].split(" and ")[0].toLowerCase()+" for easy food and transport.",
          "Carry some cash along with cards, and download offline maps."],
    aliases:(x[15]||"").split(",").filter(Boolean),
    _extra:x
  });
});

var WMO = {0:"Clear sky",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Foggy",48:"Icy fog",51:"Light drizzle",53:"Drizzle",55:"Heavy drizzle",56:"Freezing drizzle",57:"Freezing drizzle",61:"Light rain",63:"Rain",65:"Heavy rain",66:"Freezing rain",67:"Freezing rain",71:"Light snow",73:"Snow",75:"Heavy snow",77:"Snow grains",80:"Light showers",81:"Rain showers",82:"Violent showers",85:"Snow showers",86:"Snow showers",95:"Thunderstorm",96:"Thunderstorm with hail",99:"Thunderstorm with hail"};
var WICON = function(c){
  if(c===0||c===1) return "☀️"; if(c===2) return "⛅"; if(c===3) return "☁️";
  if(c===45||c===48) return "🌫️"; if(c>=51&&c<=57) return "🌦️";
  if((c>=61&&c<=67)||(c>=80&&c<=82)) return "🌧️";
  if((c>=71&&c<=77)||c===85||c===86) return "❄️";
  if(c>=95) return "⛈️"; return "🌤️";
};

/* ---- Extra features: favourites, language, budget, packing, compare ---- */
var favourites = {};
var lang = "en";
var currentCat = "All";
var lastResult = null;
var budgetState = {days:3, trav:1, style:"Comfort"};
var packLists = {}, packSuggested = {}, packEditingId = null, packIdSeq = 0;
var packDraft = {text:"", cat:"Essentials"};
var compareWeather = {};

var I18N = {
en:{home:"Home",destinations:"Destinations",compare:"Compare",why:"Why Explorer",
kicker:"✦ Live weather · Real maps · Smart tips",heroTitle:"Where to <em>next</em>, traveller?",
heroSub:"Live weather, maps, routes, stays, food, events and travel buddies — for any Indian destination.",
popular:"Popular:",recent:"Recent Searches",clearAll:"Clear all",
recentEmpty:"No searches yet.",
destTitle:"Popular <em>Destinations</em>",destSub:"75 places across India. Search, filter by mood, tap a card.",
fAll:"All",fMountains:"🏔 Mountains",fBeaches:"🏖 Beaches",fHeritage:"🏛 Heritage",fSpiritual:"🛕 Spiritual",fFavourites:"♥ Favourites",
compareTitle:"Compare <em>Two Places</em>",compareSub:"Live weather, season, budget and distance — side by side.",
placeA:"First place",placeB:"Second place",
whyTitle:"Why <em>Travel Explorer?</em>",whySub:"Real data for smarter trips.",
explore:"Explore",exploring:"Exploring…",best:"Best",fromYourCity:"from your city",youAreHome:"You are already here!",
favEmpty:"No favourites yet — tap the ♥ on any card to save it here for this session.",
noCards:"No destinations in this category yet — try another mood.",
liveWeather:"Live Weather &amp; 3-Day Forecast",smartRec:"Smart Recommendation",mapOf:"Map of",
topAttr:"Top Attractions",planTrip:"Plan Your Trip",travelTips:"Travel Tips",
budgetTitle:"Trip Budget Estimator",packingTitle:"Packing Checklist",itinTitle:"2-Day Itinerary Suggestion",
days:"Trip days",travellers:"Travellers",travelStyle:"Travel style",
stay:"Stay",food:"Food",localTransport:"Local transport",totalEstimate:"Estimated total",
estimateNote:"Estimate only · Excludes travel to destination · Not a booking price.",
bestTime:"Best time to visit",distanceFrom:"Distance from your city",approxKm:"~",
goodNow:"Good time to go right now",offNow:"Off-season right now — plan for the highlighted months",
copySummary:"Copy trip summary",copied:"Copied! Paste it anywhere ✓",copyFail:"Copy failed — your browser blocked it",
addFav:"Add to favourites",removeFav:"Remove from favourites",favourite:"Favourite",
packed:"packed",day:"Day",morning:"Morning",afternoon:"Afternoon",evening:"Evening",
weatherNow:"Weather now",category:"Category",budget3:"Budget (3 days, Comfort)",
loadingWeather:"Loading live weather…",weatherNA:"Live weather unavailable right now",
seasonNow:"Season now",goodSeason:"Good season",offSeason:"Off-season",
placeholder:"Try Darjeeling, Goa, Leh, Kochi…",login:"Login",signup:"Sign Up",logout:"Logout",welcomeBack:"Welcome back, traveller",createAccount:"Create your account",loginSub:"Your favourites and recent searches, together.",signupSub:"Create an account in seconds.",yourName:"Your name",email:"Email",password:"Password",show:"Show",hide:"Hide",remember:"Remember me (this session only)",continueGuest:"Continue as guest",orWord:"or",demoNote:"Your details stay on this page only and are never sent anywhere.",authSmall:"Refresh clears everything.",createDemo:"Create account",welcomeToast:"Welcome",guestToast:"Exploring as guest — favourites stay in this session",logoutToast:"Logged out. See you soon, traveller!",errName:"Please enter your name (at least 2 characters).",errEmail:"Please enter a valid email address.",errPassword:"Password must be at least 6 characters.",errMismatch:"That password does not match this account. Try again or sign up.",reachTitle:"How to Reach & Stay",foodTitle:"Food — Veg & Non-Veg",fromCity:"Where are you travelling from?",vegBadge:"Veg and non-veg picks",groupTitle:"Group Trip — Travel Together"},
};
function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

/* Best months (1=Jan) + cost tier per featured destination */
var META = {
"Indore":{months:[10,11,12,1,2,3],tier:0.9},"Delhi":{months:[10,11,12,1,2,3],tier:1.25},
"Mumbai":{months:[11,12,1,2],tier:1.35},"Jaipur":{months:[10,11,12,1,2,3],tier:1.0},
"Goa":{months:[11,12,1,2],tier:1.25},"Manali":{months:[10,11,12,1,2,3,4,5,6],tier:1.15},
"Varanasi":{months:[10,11,12,1,2,3],tier:0.9},"Bengaluru":{months:[1,2,3,4,5,6,7,8,9,10,11,12],tier:1.2},
"Hyderabad":{months:[10,11,12,1,2],tier:1.05},"Chennai":{months:[11,12,1,2],tier:1.05},
"Kolkata":{months:[10,11,12,1,2],tier:0.95},"Udaipur":{months:[9,10,11,12,1,2,3],tier:1.1},
"Rishikesh":{months:[9,10,11,12,1,2,3,4,5,6],tier:0.95},"Agra":{months:[10,11,12,1,2,3],tier:0.95},
"Pune":{months:[10,11,12,1,2],tier:1.1}
};
function metaFor(dest){ return META[dest.name] || {months:null,tier:1}; }
function seasonInfo(dest){
  var m = metaFor(dest).months;
  if(!m) return null;
  var now = new Date().getMonth()+1;
  return {months:m, now:now, good:m.indexOf(now)>-1};
}

var INDORE = {lat:22.7196, lon:75.8577};
function distanceFromOrigin(dest){
  if(!originPlace) return null;
  if(typeof distanceBetween==="function") return distanceBetween(originPlace,dest);
  return null;
}
function transportSuggestion(dest, km){
  if(km==null) return "Set your starting city to see routes.";
  if(km===0) return t("youAreHome");
  var special={"Manali":"Flight/train to Delhi or Chandigarh, then cab/bus up the hills",
    "Rishikesh":"Train to Haridwar, then a short cab ride",
    "Goa":"Direct flight, or overnight train to Madgaon",
    "Udaipur":"Train or flight via Jaipur/Delhi, cab for the last stretch"};
  if(special[dest.name]) return special[dest.name];
  if(km<=300) return "Train, bus or a road trip by car";
  if(km<=800) return "Overnight train is comfy; flight if short on time";
  if(km<=1400) return "Flight is easiest; long train ride is the budget option";
  return "Flight recommended — it is a long way by land";
}

var STYLES = {
  Budget:{stay:900, food:600, local:300},
  Comfort:{stay:2200, food:1200, local:700},
  Premium:{stay:5500, food:2600, local:1600}
};
function inr(n){ return "₹"+Math.round(n).toLocaleString("en-IN"); }
function round100(n){ return Math.round(n/100)*100; }
function budgetFor(dest, days, trav, style){
  var s=STYLES[style]||STYLES.Comfort, tier=metaFor(dest).tier;
  var rooms=Math.max(1, Math.ceil(trav/2));
  var stay=round100(s.stay*tier*days*rooms);
  var food=round100(s.food*tier*days*trav);
  var local=round100(s.local*tier*days*trav);
  return {stay:stay, food:food, local:local, total:stay+food+local, rooms:rooms};
}

var PACK_CATS = ["Essentials","Clothing","Weather","Health","Documents","Electronics","Other"];
function packItem(text, cat){ return {id:++packIdSeq, text:text, cat:cat||"Other", done:false}; }
function packingList(dest, weather){
  var items=[["Comfortable walking shoes","Clothing"],["Phone charger + power bank","Electronics"],
    ["Government ID + a photo copy","Documents"],["Small daypack","Essentials"],
    ["Reusable water bottle","Essentials"],["Basic medicines (fever, stomach, band-aids)","Health"],
    ["Some cash + cards","Essentials"]];
  var month=new Date().getMonth()+1;
  var code=weather?weather.code:null, temp=weather?weather.temp:null, hum=weather?weather.humidity:null;
  var rainy=(code!=null&&((code>=51&&code<=67)||(code>=80&&code<=82)||code>=95))||(month>=6&&month<=9);
  if(rainy){ items.push(["Umbrella or raincoat","Weather"],["Quick-dry clothes + a spare set in a plastic pouch","Weather"]); }
  if(temp!=null&&temp<=8){ items.push(["Heavy jacket, thermals, gloves and a warm cap","Weather"]); }
  else if(temp!=null&&temp<=17){ items.push(["Light jacket or sweater for mornings/evenings","Weather"]); }
  if(temp!=null&&temp>=32){ items.push(["Sunscreen, cap and sunglasses","Weather"],["Light cotton clothes + ORS/electrolyte sachets","Health"]); }
  if(hum!=null&&hum>=75&&temp!=null&&temp>=24){ items.push(["Breathable, sweat-friendly fabrics","Clothing"]); }
  if(dest.cats&&dest.cats.indexOf("Beaches")>-1){ items.push(["Swimwear, beach towel and flip-flops","Clothing"],["Waterproof pouch for phone","Essentials"]); }
  if(dest.cats&&dest.cats.indexOf("Mountains")>-1){ items.push(["Sturdy shoes with grip for slopes","Clothing"],["Warm layers — hill evenings turn cold fast","Weather"]); }
  if(dest.cats&&dest.cats.indexOf("Spiritual")>-1){ items.push(["Modest clothing that covers shoulders/knees for temples","Clothing"]); }
  if(dest.cats&&dest.cats.indexOf("Heritage")>-1){ items.push(["Cap/hat for long fort and palace walks","Essentials"]); }
  var seen={}, out=[];
  items.forEach(function(i){ if(!seen[i[0]]){seen[i[0]]=1;out.push(packItem(i[0],i[1]));} });
  return out.slice(0,13);
}
function packStateFor(dest, weather){
  var suggested=packingList(dest, weather);
  packSuggested[dest.name]=suggested.map(function(i){return {text:i.text,cat:i.cat};});
  if(!packLists[dest.name]) packLists[dest.name]=suggested;
  return packLists[dest.name];
}
function packCatOptions(selected){
  return PACK_CATS.map(function(c){
    return '<option value="'+c+'"'+(c===selected?" selected":"")+'>'+c+'</option>';
  }).join("");
}
function packingInnerHtml(dest){
  var list=packLists[dest.name]||[];
  var done=list.filter(function(i){return i.done;}).length;
  var pct=list.length?Math.round(done/list.length*100):0;
  var html='<p class="pack-progress" aria-live="polite">'
    +(list.length===0?"Your list is empty — add an item below."
      :done===list.length?"All packed. Have a great trip!"
      :done+" / "+list.length+" packed · "+pct+"%")+'</p>'
    +'<div class="pack-bar" aria-hidden="true"><span style="width:'+pct+'%"></span></div>'
    +'<form class="pack-add" id="packAddForm">'
    +'<input type="text" id="packAddInput" maxlength="90" placeholder="Add your own item…" aria-label="New packing item" value="'+esc(packDraft.text)+'">'
    +'<select id="packAddCat" aria-label="Category for new item">'+packCatOptions(packDraft.cat)+'</select>'
    +'<button type="submit" class="add-btn">Add</button></form>';
  if(!list.length) html+='<p class="pack-empty">Nothing here yet.</p>';
  PACK_CATS.forEach(function(cat){
    var inCat=list.filter(function(i){return i.cat===cat;});
    if(!inCat.length) return;
    html+='<h4 class="pack-cat">'+cat+'</h4><ul class="pack-list">'
      +inCat.map(function(item){
        if(packEditingId===item.id){
          return '<li class="pack-row"><span class="pack-edit">'
            +'<input type="text" id="packEditInput" maxlength="90" value="'+esc(item.text)+'" aria-label="Edit item text">'
            +'<select id="packEditCat" aria-label="Edit item category">'+packCatOptions(item.cat)+'</select>'
            +'<button type="button" class="save-btn" data-pack-save="'+item.id+'">Save</button>'
            +'<button type="button" class="cancel-btn" data-pack-cancel>Cancel</button>'
            +'</span></li>';
        }
        return '<li class="pack-row'+(item.done?" done":"")+'">'
          +'<label><input type="checkbox" data-pack-toggle="'+item.id+'"'+(item.done?" checked":"")+' aria-label="Mark packed: '+esc(item.text)+'">'
          +'<span class="pack-text">'+esc(item.text)+'</span></label>'
          +'<button type="button" class="pack-icon-btn" data-pack-edit="'+item.id+'" aria-label="Edit: '+esc(item.text)+'" title="Edit">✎</button>'
          +'<button type="button" class="pack-icon-btn del" data-pack-delete="'+item.id+'" aria-label="Delete: '+esc(item.text)+'" title="Delete">✕</button>'
          +'</li>';
      }).join("")+'</ul>';
  });
  html+='<div class="pack-foot"><button type="button" class="pack-reset" data-pack-reset>Reset to suggested list</button>'
    +'<span class="estimate-note" style="margin:0">Your changes stay for this session.</span></div>';
  return html;
}
function packingHtml(dest, weather){
  packStateFor(dest, weather);
  return '<div id="packApp">'+packingInnerHtml(dest)+'</div>';
}
function bindPacking(dest){
  var app=document.getElementById("packApp");
  if(!app) return;
  function list(){ return packLists[dest.name]||[]; }
  function rerender(focusEdit){
    app.innerHTML=packingInnerHtml(dest);
    if(focusEdit){
      var inp=document.getElementById("packEditInput");
      if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); }
    }
  }
  function findItem(id){ return list().filter(function(i){return i.id===id;})[0]; }
  app.addEventListener("input",function(e){
    if(e.target.id==="packAddInput") packDraft.text=e.target.value;
    if(e.target.id==="packAddCat") packDraft.cat=e.target.value;
  });
  app.addEventListener("change",function(e){
    var box=e.target.closest("input[data-pack-toggle]");
    if(box){
      var item=findItem(+box.getAttribute("data-pack-toggle"));
      if(item){ item.done=box.checked; rerender(false); }
      return;
    }
    if(e.target.id==="packAddCat") packDraft.cat=e.target.value;
  });
  app.addEventListener("submit",function(e){
    if(e.target.id!=="packAddForm") return;
    e.preventDefault();
    var inp=document.getElementById("packAddInput");
    var cat=document.getElementById("packAddCat");
    var text=(inp?inp.value:"").trim();
    if(!text){ showToast("Type an item first."); if(inp) inp.focus(); return; }
    if(list().some(function(i){return i.text.toLowerCase()===text.toLowerCase();})){
      showToast("Already on your list."); return;
    }
    list().push(packItem(text, cat?cat.value:"Other"));
    packDraft.text=""; packDraft.cat=cat?cat.value:"Essentials";
    rerender(false);
    var next=document.getElementById("packAddInput");
    if(next) next.focus();
  });
  app.addEventListener("click",function(e){
    var edit=e.target.closest("[data-pack-edit]");
    var del=e.target.closest("[data-pack-delete]");
    var save=e.target.closest("[data-pack-save]");
    var cancel=e.target.closest("[data-pack-cancel]");
    var reset=e.target.closest("[data-pack-reset]");
    if(edit){ packEditingId=+edit.getAttribute("data-pack-edit"); rerender(true); }
    else if(del){
      var id=+del.getAttribute("data-pack-delete");
      packLists[dest.name]=list().filter(function(i){return i.id!==id;});
      if(packEditingId===id) packEditingId=null;
      rerender(false);
    }
    else if(save){
      var item=findItem(+save.getAttribute("data-pack-save"));
      var inp=document.getElementById("packEditInput");
      var cat=document.getElementById("packEditCat");
      var text=(inp?inp.value:"").trim();
      if(!text){ showToast("Item cannot be empty."); if(inp) inp.focus(); return; }
      if(item){ item.text=text; if(cat) item.cat=cat.value; }
      packEditingId=null; rerender(false);
    }
    else if(cancel){ packEditingId=null; rerender(false); }
    else if(reset){
      packLists[dest.name]=(packSuggested[dest.name]||[]).map(function(i){return packItem(i.text,i.cat);});
      packEditingId=null; rerender(false);
      showToast("Packing list reset to suggestions.");
    }
  });
  app.addEventListener("keydown",function(e){
    if(e.target.id!=="packEditInput") return;
    if(e.key==="Enter"){
      e.preventDefault();
      var save=app.querySelector("[data-pack-save]");
      if(save) save.click();
    } else if(e.key==="Escape"){ packEditingId=null; rerender(false); }
  });
}

var tripMode = "none";
function itineraryFor(dest){
  if(tripMode==="family"){
    var fa=dest.attractions||[];
    var f1=fa[0]?fa[0][0]:"the main sight", f2=fa[1]?fa[1][0]:"a nearby park or market";
    var f3=fa[2]?fa[2][0]:"one more easy sight";
    return [
      [t("morning")+": "+f1+" early, before crowds. Carry water and snacks.",
       t("afternoon")+": Back to the hotel for lunch and a rest break. No rushing.",
       t("evening")+": Short stroll near the stay, early dinner, early night."],
      [t("morning")+": "+f2+" at an easy pace, with sitting breaks.",
       t("afternoon")+": "+f3+" only if everyone feels fresh; otherwise pool or park time.",
       t("evening")+": Souvenirs close to the hotel, pack, and rest."]
    ];
  }
  var a=dest.attractions||[];
  if(a.length>=4){
    return [
      [t("morning")+": "+a[0][0]+" — "+a[0][1],
       t("afternoon")+": "+a[1][0]+" — "+a[1][1],
       t("evening")+": "+(dest.tips&&dest.tips[0]?dest.tips[0]:"Local food walk and an early night.")],
      [t("morning")+": "+a[2][0]+" — "+a[2][1],
       t("afternoon")+": "+a[3][0]+" — "+a[3][1],
       t("evening")+": "+(dest.tips&&dest.tips[1]?dest.tips[1]:"Sunset viewpoint, souvenirs, and pack up.")]
    ];
  }
  return [
    [t("morning")+": Arrive, check in, and walk the main market area of "+dest.name+".",
     t("afternoon")+": Visit the best-known landmark near the map pin; ask locals what they recommend.",
     t("evening")+": Try a local dinner spot and check tomorrow's forecast."],
    [t("morning")+": Sunrise outing to the most scenic spot you found on Day 1.",
     t("afternoon")+": One more sight or a nearby day-trip, keeping buffer time.",
     t("evening")+": Souvenirs, pack, and head back with time to spare."]
  ];
}

/* ---- How to reach & stay + Food data ---- */
var ROAD_KM_FROM_INDORE = {"Indore":0,"Delhi":800,"Mumbai":590,"Jaipur":580,"Goa":1000,"Manali":1250,
"Varanasi":820,"Bengaluru":1320,"Hyderabad":800,"Chennai":1400,"Kolkata":1520,"Udaipur":380,
"Rishikesh":1050,"Agra":620,"Pune":600};
var originPlace = null; /* {name,lat,lon} chosen by the user, this session only */

var REACH = {
"Indore":{station:"Indore Junction (INDB)",airport:"Devi Ahilya Bai Holkar Airport (IDR), in the city",centre:"Rajwada",
 walk:["At Rajwada itself","0.3 km · ~5 min walk","3.5 km · auto/cab ~15 min","2.5 km · auto ~10 min"],
 walkNote:"Old city (Rajwada–Sarafa) is very walkable; wider city needs auto/cab.",
 stayArea:"Palasia / Vijay Nagar for hotels, old city for budget stays near food streets",
 local:"City bus & iBus ~₹10–40 per ride; auto ~₹40–100 for short rides; cab apps ~₹120–300 across town."},
"Delhi":{station:"New Delhi (NDLS) / Hazrat Nizamuddin / Anand Vihar",airport:"Indira Gandhi Intl (DEL)",centre:"Connaught Place",
 walk:["2.5 km · ~30 min walk or metro","5 km · metro to Chandni Chowk","15 km · metro to Qutub Minar station","6 km · metro + short walk"],
 walkNote:"CP and Old Delhi lanes are walkable; use the metro for everything else — distances are big.",
 stayArea:"Karol Bagh / Paharganj for budget, Connaught Place / Aerocity for comfort & premium",
 local:"Metro ~₹20–60 per ride; auto ~₹30–50 to start, then ~₹15–20/km; cab apps ~₹150–400 for city rides."},
"Mumbai":{station:"Mumbai Central / CSMT / Bandra Terminus",airport:"Chhatrapati Shivaji Maharaj Intl (BOM)",centre:"Colaba",
 walk:["0.5 km · ~7 min walk","2 km · ~25 min seaside walk","Ferry from Gateway of India (~1 hr)","Drive only — cab over the sea link"],
 walkNote:"South Mumbai (Colaba–Fort–Marine Drive) is lovely on foot; local trains beat traffic for suburbs.",
 stayArea:"Colaba / Fort for sightseeing, Bandra for cafes and nightlife, Andheri near airport for transit",
 local:"Local train ~₹10–50; metro ~₹20–60; auto (suburbs only) ~₹25–40 to start; cab apps ~₹150–450."},
"Jaipur":{station:"Jaipur Junction (JP)",airport:"Jaipur Intl (JAI), ~25 min from old city",centre:"Johari Bazaar (Old City)",
 walk:["0.5 km · ~7 min walk","11 km · cab/bus ~35 min, not walkable","0.8 km · ~10 min walk","0.7 km · ~9 min walk"],
 walkNote:"Old City sights cluster together and are walkable early morning; Amber Fort needs a cab.",
 stayArea:"Bani Park / MI Road for value hotels, Old City haveli stays for heritage feel",
 local:"Auto ~₹50–120 for old-city hops; cab apps ~₹120–300; metro covers limited routes ~₹10–40."},
"Goa":{station:"Madgaon (MAO) for South, Thivim (THVM) for North",airport:"Manohar Intl, Mopa (GOX) / Dabolim (GOI)",centre:"Panjim",
 walk:["16 km from Panjim · cab/scooter ~40 min","65 km from Panjim · cab ~2 hrs","10 km · cab/bus ~30 min","~60 km · jeep tour from Kulem"],
 walkNote:"Beaches are spread out — walking works within a beach village, not between them. Renting a scooter is the classic move.",
 stayArea:"Baga–Calangute–Candolim for action, Palolem–Agonda for quiet, Panjim for city + food",
 local:"Scooter rental ~₹400–700/day (estimate, licence needed); local bus ~₹20–60; taxi ~₹300–800 for beach-to-beach hops — agree fare first."},
"Manali":{station:"No station in Manali — nearest Chandigarh / Una, then cab or bus up",airport:"Bhuntar (KUU) near Kullu, limited flights; most fly to Delhi/Chandigarh",centre:"Mall Road",
 walk:["14 km · cab ~45 min","1.5 km · ~20 min uphill walk","2 km · ~25 min walk","25+ km · cab through Atal Tunnel"],
 walkNote:"Mall Road, Hadimba and Old Manali are walkable; Solang and beyond need a cab.",
 stayArea:"Mall Road for convenience, Old Manali for cafes and quiet, Aleo/Shuru for river views",
 local:"Auto ~₹60–150 in town; cab to Solang ~₹800–1,500 return; HRTC local bus ~₹20–80."},
"Varanasi":{station:"Varanasi Junction (BSB) / Banaras (BSBS)",airport:"Lal Bahadur Shastri Intl (VNS), ~45 min out",centre:"Godowlia",
 walk:["0.8 km · ~10 min walk","Boats leave from the ghats","0.7 km · ~10 min walk via lanes","10 km · auto/cab ~35 min"],
 walkNote:"The ghats are one long walkable riverfront (~6 km end to end); old-city lanes are pedestrian only.",
 stayArea:"Godowlia / Dashashwamedh for first-timers, Assi Ghat for a calmer, cafe-side stay",
 local:"E-rickshaw ~₹20–50 shared / ₹80–150 private short rides; boat ride ~₹150–300 per person shared — fix price before boarding."},
"Bengaluru":{station:"KSR Bengaluru (SBC) / Yesvantpur",airport:"Kempegowda Intl (BLR), ~1–1.5 hrs from centre",centre:"MG Road",
 walk:["3 km · metro/cab ~15 min","5 km · metro to Lalbagh gate","1 km · ~12 min walk","You are on MG Road"],
 walkNote:"MG Road–Cubbon Park–Church Street is walkable; traffic makes the metro your best friend elsewhere.",
 stayArea:"MG Road / Indiranagar for food & nightlife, Koramangala for cafes, near metro stations anywhere",
 local:"Metro ~₹20–60; BMTC bus ~₹15–50; auto ~₹40–60 to start; cab apps ~₹150–450."},
"Hyderabad":{station:"Hyderabad Deccan (HYB) / Secunderabad (SC)",airport:"Rajiv Gandhi Intl (HYD), ~45–60 min out",centre:"Abids / Koti",
 walk:["4 km · metro to Charminar side + walk","11 km · cab ~40 min","4 km · cab/metro ~20 min","35 km · cab ~1 hr, full-day plan"],
 walkNote:"Old City around Charminar is walkable in bursts; heat means metro/cab between areas.",
 stayArea:"Abids / Koti for budget & central, Banjara Hills / Jubilee Hills for premium, Hitech City for work trips",
 local:"Metro ~₹20–60; auto ~₹40–60 to start; cab apps ~₹150–400; airport bus ~₹200–350."},
"Chennai":{station:"Chennai Central (MAS) / Egmore",airport:"Chennai Intl (MAA), metro-connected",centre:"Triplicane / Marina side",
 walk:["0.5 km · ~7 min walk to Marina","3 km · auto/metro ~15 min","4 km · auto ~18 min","58 km · cab/bus ~1.5–2 hrs"],
 walkNote:"Marina promenade and Mylapore temple streets are walkable early/late; midday heat is serious.",
 stayArea:"T. Nagar / Mylapore for food & temples, Egmore/Central for transit, ECR side for beach stays",
 local:"Metro ~₹20–60; MTC bus ~₹10–40; auto ~₹40–60 to start — agree fare; cab apps ~₹150–400."},
"Kolkata":{station:"Howrah (HWH) / Sealdah (SDAH)",airport:"Netaji Subhas Chandra Bose Intl (CCU)",centre:"Esplanade / Park Street",
 walk:["3 km · metro/bus + walk over bridge","3 km · metro to Maidan + walk","4 km · metro/bus ~25 min","2.5 km · ~30 min walk or metro"],
 walkNote:"Park Street, College Street and the Maidan are walkable; metro covers the long north–south spine.",
 stayArea:"Park Street / Esplanade for first-timers, Salt Lake / New Town for modern hotels",
 local:"Metro ~₹10–40; tram ~₹10–20 — slow but charming; yellow taxi ~₹50–80 to start; cab apps ~₹120–350."},
"Udaipur":{station:"Udaipur City (UDZ)",airport:"Maharana Pratap (UDR), ~40 min out",centre:"Lal Ghat (Old City)",
 walk:["0.5 km · ~7 min walk","0.3 km · boat jetty by the ghat","Boat from City Palace jetty","6 km · cab ~20 min for sunset"],
 walkNote:"Old City lanes around the lake are made for walking; Sajjangarh and Fateh Sagar need an auto/cab.",
 stayArea:"Lal Ghat / Old City lake-view stays, Fateh Sagar side for quieter premium hotels",
 local:"Auto ~₹50–120 in old city; cab apps ~₹120–300; boat ride ~₹300–500 per person."},
"Rishikesh":{station:"Yog Nagari Rishikesh (YNRK) / Haridwar (HW), 25 km",airport:"Jolly Grant, Dehradun (DED), ~35 km",centre:"Triveni Ghat",
 walk:["3 km · ~40 min riverside walk","At Triveni Ghat itself","Rafting starts at Shivpuri, 16 km by cab","2 km · ~25 min walk"],
 walkNote:"Very walkable along the river and bridges; town is vegetarian and alcohol-free.",
 stayArea:"Laxman Jhula / Tapovan for cafes & yoga, Triveni Ghat side for aarti and ashrams",
 local:"Shared auto ~₹20–50; private auto ~₹100–250; rafting ~₹800–1,500 per person for 16 km (estimate, certified operators only)."},
"Agra":{station:"Agra Cantt (AGC) / Agra Fort (AF)",airport:"Agra (AGR) has limited flights; most use Delhi (DEL) + expressway/train",centre:"Taj Ganj / Sadar Bazaar",
 walk:["~1 km from Taj Ganj · ~12 min walk","3 km · auto ~15 min","4 km by road (across river) · auto ~20 min","40 km · cab/bus ~1 hr"],
 walkNote:"Taj Ganj to the Taj east gate is an easy walk; other sights need auto/cab.",
 stayArea:"Taj Ganj for budget + sunrise walk to Taj, Fatehabad Road for comfort/premium hotels",
 local:"E-rickshaw/auto ~₹50–150 for city hops; cab apps ~₹150–350; Yamuna Expressway cab to Delhi ~₹3,500–5,500."},
"Pune":{station:"Pune Junction (PUNE)",airport:"Pune Intl (PNQ), ~30–45 min from centre",centre:"FC Road / Deccan",
 walk:["3 km · auto/metro ~15 min","6 km · cab ~25 min","25 km · bus/cab + trek up","5 km · cab ~20 min"],
 walkNote:"Deccan–FC Road–JM Road is walkable and student-friendly; hills around need transport.",
 stayArea:"Deccan / FC Road for central & food, Koregaon Park for premium cafes, Hinjewadi for IT work",
 local:"Metro ~₹15–50 on open routes; PMPML bus ~₹10–40; auto ~₹30–50 to start; cab apps ~₹130–350."}
};

var FOOD = {
"Indore":{
 veg:{dishes:["Poha-jalebi","Garadu (winter)","Bhutte ka kees","Sev tamatar","Dal bafla","Sabudana khichdi"],
  areas:"Sarafa Bazaar (night market, after 9 PM), 56 Dukan, Vijay Nagar cafés",
  jain:"Jain and no onion-garlic options are common at Sarafa and 56 Dukan — ask at the stall.",
  sweet:"Jalebi, shikanji, and Indori namkeen to carry home",
  meals:["Poha-jalebi with chai","Dal bafla thali or sev tamatar with roti","Sarafa night walk: garadu, bhutte ka kees, kulfi"]},
 nonveg:{dishes:["Chicken tikka","Mutton curry","Chicken biryani","Seekh kebab","Egg curry","Keema pav"],
  areas:"Vijay Nagar and Palasia restaurants; kebab and egg stalls in the old city",
  sweet:"Kulfi or falooda after a spicy dinner",
  meals:["Egg bhurji or keema pav","Chicken curry with roti, or chicken biryani","Kebab and tikka platter with roomali roti"]}},
"Delhi":{
 veg:{dishes:["Chole bhature","Aloo paratha","Rajma chawal","Aloo chaat & golgappe","Bedmi puri","Kulfi faluda"],
  areas:"Chandni Chowk and Paranthe Wali Gali, Connaught Place, Bengali Market, Lajpat Nagar",
  jain:"Jain and satvik thalis are easy to find in Old Delhi and around temple areas.",
  sweet:"Jalebi with rabri, kulfi faluda",
  meals:["Bedmi puri or aloo paratha in Old Delhi","Rajma chawal or chole bhature","Chaat walk: golgappe, aloo tikki, kulfi"]},
 nonveg:{dishes:["Butter chicken","Chicken tikka","Mutton korma","Nihari","Seekh kebab","Egg curry"],
  areas:"Matia Mahal near Jama Masjid, Connaught Place, Khan Market, Lajpat Nagar",
  sweet:"Shahi tukda or kulfi faluda",
  meals:["Nihari with khameeri roti in Old Delhi","Butter chicken with naan","Kebab trail near Jama Masjid"]}},
"Mumbai":{
 veg:{dishes:["Vada pav","Pav bhaji","Misal pav","Bhel puri & sev puri","Bombay sandwich","Modak"],
  areas:"Juhu and Girgaon Chowpatty, Matunga for South Indian, Bandra cafés, Fort",
  jain:"Jain pav bhaji and Jain chaat are widely available — look for the Jain option on menus.",
  sweet:"Modak, kulfi, and falooda",
  meals:["Misal pav or idli in Matunga","Pav bhaji or Bombay sandwich near Churchgate","Chowpatty at sunset: bhel puri, pav bhaji, kulfi"]},
 nonveg:{dishes:["Bombay duck fry","Pomfret fry","Prawns koliwada","Malvani fish thali","Chicken sukka","Kheema pav"],
  areas:"Malvani eateries in Dadar and Mahim, Bandra, Fort, Versova",
  sweet:"Sol kadhi to finish; kulfi for dessert",
  meals:["Kheema pav or egg bhurji pav","Malvani fish thali with sol kadhi","Prawns koliwada and pomfret fry"]}},
"Jaipur":{
 veg:{dishes:["Dal baati churma","Pyaaz kachori","Gatte ki sabzi","Ker sangri","Masala chai & bun maska","Ghewar"],
  areas:"Johari Bazaar and Bapu Bazaar lanes, MI Road, Masala Chowk food court",
  jain:"Jain thalis are common across the old city — many places skip onion and garlic on request.",
  sweet:"Ghewar (monsoon special) and mawa kachori",
  meals:["Pyaaz kachori with chai","Dal baati churma thali","Masala Chowk street-food evening"]},
 nonveg:{dishes:["Laal maas","Junglee maas","Chicken tikka","Mutton kebab","Egg curry","Keema baati"],
  areas:"MI Road and C-Scheme restaurants; old-city eateries near Johari Bazaar",
  sweet:"Ghewar or kulfi after a fiery laal maas",
  meals:["Egg curry with paratha","Laal maas with bajra roti","Kebab and tikka platter"]}},
"Goa":{
 veg:{dishes:["Veg xacuti","Mushroom cafreal","Sol kadhi","Poi bread with bhaji","Goan veg thali","Dodol"],
  areas:"Panjim Latin Quarter cafés, Mapusa market, beach shacks — confirm pure-veg preparation",
  jain:"Jain options are limited; ask for no onion-garlic cooking at cafés in Panjim.",
  sweet:"Dodol and coconut sweets; bebinca usually contains egg",
  meals:["Poi with bhaji, or dosa at a Panjim café","Goan veg thali with sol kadhi","Veg cafreal or xacuti with poi at a beach shack"]},
 nonveg:{dishes:["Fish thali","Prawn curry rice","Chicken xacuti","Pork vindaloo","Crab masala","Squid butter garlic"],
  areas:"Beach shacks in Baga–Calangute and Palolem, Panjim, Mapusa market eateries",
  sweet:"Bebinca or serradura",
  meals:["Ros omelette with poi","Fish thali with prawn curry rice","Crab masala or pork vindaloo at a shack"]}},
"Manali":{
 veg:{dishes:["Siddu","Veg thukpa","Veg momos","Babru","Aloo paratha","Veg thenthuk"],
  areas:"Mall Road eateries, Old Manali cafés and bakeries, Vashisht dhabas",
  jain:"No onion-garlic cooking is available on request at most Mall Road dhabas.",
  sweet:"Babru and bakery cakes in Old Manali",
  meals:["Aloo paratha and chai on Mall Road","Siddu with ghee and chutney","Veg thukpa and momos in Old Manali"]},
 nonveg:{dishes:["River trout fry","Chicken momos","Chicken thukpa","Mutton curry","Egg paratha","Chicken siddu"],
  areas:"Old Manali cafés, Mall Road restaurants, Vashisht",
  sweet:"Bakery cake or hot chocolate in Old Manali",
  meals:["Egg paratha with chai","Chicken thukpa or chicken momos","Trout fry or mutton curry with rice"]}},
"Varanasi":{
 veg:{dishes:["Kachori sabzi","Tamatar chaat","Litti chokha","Baati chokha","Malaiyo (winter)","Banarasi paan"],
  areas:"Kachori Gali near the Vishwanath temple, Godowlia, Lanka, Assi Ghat cafés",
  jain:"Satvik and Jain food is the norm near the ghats and temple lanes.",
  sweet:"Malaiyo on winter mornings; Banarasi paan after meals",
  meals:["Kachori sabzi with jalebi","Satvik thali near Godowlia","Tamatar chaat and lassi, then Ganga aarti"]},
 nonveg:{dishes:["Banarasi chicken curry","Mutton curry","Chicken biryani","Fish fry","Egg curry","Kebab"],
  areas:"Lanka, Sigra, and the Cantonment side — away from the temple lanes",
  sweet:"Banarasi paan to finish",
  meals:["Egg curry with paratha","Chicken biryani in Lanka or Sigra","Banarasi chicken curry with roti"]}},
"Bengaluru":{
 veg:{dishes:["Masala dosa","Idli vada","Bisi bele bath","Filter coffee","Mysore pak","Chaat at VV Puram"],
  areas:"VV Puram Food Street (evenings), Malleswaram darshinis, Indiranagar, Koramangala",
  jain:"Jain dosas and no onion-garlic meals are available at many darshinis.",
  sweet:"Mysore pak and filter coffee",
  meals:["Idli vada and filter coffee at a darshini","Bisi bele bath or banana-leaf meals","VV Puram food street: dosa, chaat, sweets"]},
 nonveg:{dishes:["Donne biryani","Chicken ghee roast","Fish fry","Prawns masala","Kebab","Egg dosa"],
  areas:"Shivajinagar, Frazer Town, Indiranagar, Koramangala",
  sweet:"Filter coffee or falooda to finish",
  meals:["Egg dosa or kheema dosa","Donne biryani, chicken or mutton","Chicken ghee roast with neer dosa"]}},
"Hyderabad":{
 veg:{dishes:["Veg biryani","Mirchi ka salan","Bagara baingan","Double ka meetha","Irani chai & Osmania biscuit","Qubani ka meetha"],
  areas:"Old City near Charminar for chai and sweets, Banjara Hills, Jubilee Hills, Abids",
  jain:"Jain and no onion-garlic options are available at larger restaurants in Banjara Hills.",
  sweet:"Double ka meetha, qubani ka meetha, Osmania biscuits",
  meals:["Idli or dosa; Irani chai with Osmania biscuit","Veg biryani with mirchi ka salan and raita","Old City evening: chai, biscuits, double ka meetha"]},
 nonveg:{dishes:["Chicken dum biryani","Mutton biryani","Haleem (seasonal)","Pathar ka gosht","Chicken 65","Mirchi ka salan with biryani"],
  areas:"Old City near Charminar, Tolichowki, Banjara Hills, Secunderabad",
  sweet:"Double ka meetha or qubani ka meetha",
  meals:["Kheema with Irani chai","Chicken or mutton dum biryani","Pathar ka gosht and kebabs"]}},
"Chennai":{
 veg:{dishes:["Idli & pongal","Masala dosa","Banana-leaf meals","Filter coffee","Jangiri","Sundal"],
  areas:"Mylapore temple streets, T. Nagar, Marina Beach sundal stalls",
  jain:"Jain and no onion-garlic meals are available in T. Nagar and around Jain temples.",
  sweet:"Jangiri, Mysore pak, and strong filter coffee",
  meals:["Pongal, vada, and filter coffee","Banana-leaf meals: rice, sambar, poriyal","Dosa and sundal near Marina at sunset"]},
 nonveg:{dishes:["Chicken 65","Fish fry","Prawn masala","Mutton biryani","Crab masala","Egg dosa & kalakki"],
  areas:"Triplicane, Royapettah, Anna Nagar, Marina Beach stalls",
  sweet:"Filter coffee or jigarthanda",
  meals:["Egg dosa or kalakki","Mutton or chicken biryani","Fish fry and prawn masala"]}},
"Kolkata":{
 veg:{dishes:["Luchi aloo dum","Shukto","Veg kathi roll","Phuchka","Mishti doi","Rosogolla"],
  areas:"Park Street, College Street coffee houses, New Market, Gariahat",
  jain:"Jain and no onion-garlic Bengali thalis are available on request at larger restaurants.",
  sweet:"Rosogolla, mishti doi, and sandesh",
  meals:["Luchi aloo dum with chai","Veg thali with shukto and dal","Phuchka and veg kathi roll; mishti doi to end"]},
 nonveg:{dishes:["Bhetki fish fry","Kosha mangsho","Chicken kathi roll","Chingri malai curry","Egg devil","Macher jhol"],
  areas:"Park Street, New Market, Tangra for Chinese, Gariahat",
  sweet:"Mishti doi or rosogolla",
  meals:["Egg devil or chicken roll","Macher jhol with rice","Kosha mangsho with luchi"]}},
"Udaipur":{
 veg:{dishes:["Dal baati","Gatte ki sabzi","Ker sangri","Kachori","Malpua","Rajasthani thali"],
  areas:"Old City rooftop cafés near Lal Ghat, Fateh Sagar stalls, Bapu Bazaar",
  jain:"Jain thalis are widely available in the old city.",
  sweet:"Malpua and rabri",
  meals:["Kachori and chai in the old city","Dal baati thali","Lake-view rooftop: gatte ki sabzi with roti"]},
 nonveg:{dishes:["Laal maas","Junglee maas","Chicken tikka","Mutton kebab","Egg curry","Chicken curry"],
  areas:"Old City rooftop restaurants, Fateh Sagar side, Hiran Magri",
  sweet:"Malpua after a spicy dinner",
  meals:["Egg curry with paratha","Laal maas with roti","Kebab platter at a lake-view rooftop"]}},
"Rishikesh":{
 veg:{dishes:["Satvik thali","Aloo puri","Veg momos","Bakery items","Masala chai by the Ganga","Chotiwala-style thali"],
  areas:"Laxman Jhula and Tapovan cafés, Triveni Ghat eateries — the town is vegetarian",
  jain:"Satvik, Jain, and no onion-garlic food is available across town.",
  sweet:"Bakery cakes and jalebi near Triveni Ghat",
  meals:["Aloo puri or paratha before rafting","Satvik thali","Riverside café dinner with masala chai"]},
 nonveg:{dishes:["Chicken momos","Mutton curry","Egg curry","Chicken thukpa","Chicken curry","Kebab"],
  areas:"Not served in Rishikesh town. Nearest options are in Dehradun, about 45 km away.",
  sweet:"Bakery desserts back in Tapovan",
  meals:["Egg dishes at highway dhabas outside town","Chicken momos or thukpa in Dehradun","Mutton or chicken curry in Dehradun"]}},
"Agra":{
 veg:{dishes:["Bedai & jalebi","Petha","Aloo chaat","Dalmoth","Paneer curries","Kulfi"],
  areas:"Sadar Bazaar chaat lanes, Taj Ganj eateries, Kinari Bazaar",
  jain:"Jain and no onion-garlic options are common in Sadar Bazaar.",
  sweet:"Agra petha in many flavours; dalmoth to carry home",
  meals:["Bedai sabzi with jalebi","Veg thali or paneer dishes in Sadar","Chaat walk, kulfi, and petha shopping"]},
 nonveg:{dishes:["Mughlai chicken curry","Mutton korma","Chicken tikka","Seekh kebab","Egg curry","Chicken biryani"],
  areas:"Sadar Bazaar, Taj Ganj, Sanjay Place",
  sweet:"Kulfi or petha to finish",
  meals:["Egg curry with paratha","Chicken biryani","Mutton korma or kebabs in Sadar"]}},
"Pune":{
 veg:{dishes:["Misal pav","Sabudana khichdi","Mastani","Bhakarwadi","Vada pav","Pithla bhakri"],
  areas:"FC Road and JM Road, Koregaon Park cafés, Camp and MG Road",
  jain:"Jain misal and no onion-garlic thalis are easy to find in Deccan and Camp.",
  sweet:"Mango mastani (seasonal) and bhakarwadi",
  meals:["Misal pav — start with medium spicy","Sabudana khichdi or a thali in Deccan","FC Road evening: vada pav, mastani, bhakarwadi"]},
 nonveg:{dishes:["Maharashtrian chicken thali","Mutton thali","Chicken sukka","Egg curry","Fish fry","Kheema pav"],
  areas:"Deccan, Camp, Koregaon Park, Baner",
  sweet:"Mastani or sol kadhi to finish",
  meals:["Kheema pav or egg bhurji","Chicken or mutton thali with bhakri","Chicken sukka with kombdi vade"]}}
};

function haversineKm(a,b){
  var R=6371, dLat=(b.lat-a.lat)*Math.PI/180, dLon=(b.lon-a.lon)*Math.PI/180;
  var x=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLon/2)*Math.sin(dLon/2);
  return 2*R*Math.asin(Math.sqrt(x));
}
function distanceBetween(origin, dest){
  if(origin.name===dest.name) return 0;
  if(origin.name==="Indore" && ROAD_KM_FROM_INDORE[dest.name]!=null) return ROAD_KM_FROM_INDORE[dest.name];
  if(dest.name==="Indore" && ROAD_KM_FROM_INDORE[origin.name]!=null) return ROAD_KM_FROM_INDORE[origin.name];
  var road=haversineKm(origin,dest)*1.22;
  return road>100 ? Math.round(road/10)*10 : Math.max(5,Math.round(road/5)*5);
}
function fmtTimeRange(km, fastKmh, slowKmh){
  if(km===0) return "You are already here";
  var lo=km/fastKmh, hi=km/slowKmh;
  function f(h){ return h<1 ? Math.round(h*60)+" min" : (Math.round(h*2)/2)+" hrs"; }
  return "~"+f(lo)+"–"+f(hi);
}
function mapsSearchUrl(query){
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);
}
function reachInfo(dest){
  return REACH[dest.name] || {
    station:"Nearest major railway station — check the map pin and IRCTC",
    airport:"Nearest airport — check flights to the closest big city",
    centre:dest.name+" centre",
    walk:(dest.attractions||[]).map(function(){return "Check map for walking distance";}),
    walkNote:"Walk the central market area; use auto/cab for anything beyond ~2 km.",
    stayArea:"Near "+dest.name+" centre / main market for food and transport",
    local:"Auto ~₹40–120 for short rides; local bus ~₹10–50; cab apps where available ~₹150–400."
  };
}
function originPickerHtml(prefix){
  return '<div class="origin-picker">'
    +(originPlace?'<span class="origin-current">📍 From: '+esc(originPlace.name)
      +' <button type="button" data-origin-clear aria-label="Clear starting city">✕</button></span>':'')
    +'<input type="text" id="'+prefix+'OriginInput" list="originCities" placeholder="Where are you travelling from? e.g. Delhi, Pune, Lucknow…" aria-label="Your starting city" autocomplete="off">'
    +'<button type="button" class="set-btn" id="'+prefix+'OriginSet">Set city</button>'
    +'<button type="button" class="loc-btn" id="'+prefix+'OriginLoc">📍 Use my location</button>'
    +'</div><p class="origin-status" id="'+prefix+'OriginStatus" aria-live="polite"></p>';
}
function setOrigin(place){
  originPlace=place;
  refreshOriginUI();
  showToast("📍 Starting city set: "+place.name+" — distances updated");
}
function refreshOriginUI(){
  renderOriginBar();
  renderCards(currentCat);
  renderCompare();
  if(lastResult && resultEl.classList.contains("show")){
    var dest=lastResult.dest;
    var wrap=document.getElementById("reachSection");
    if(wrap){ wrap.innerHTML=reachHtml(dest); bindReach(dest); }
    var tk=document.getElementById("toolkitSection");
    if(tk){ tk.innerHTML=toolkitHtml(dest,lastResult.weather,lastResult.forecast); bindToolkit(dest,lastResult.weather,lastResult.forecast); }
    var fact=document.getElementById("distanceFact");
    if(fact){
      var km=distanceFromOrigin(dest);
      fact.innerHTML='<b>'+esc(t("distanceFrom"))+': '
        +(km==null?'not set yet':km===0?esc(t("youAreHome")):esc(t("approxKm"))+' '+km.toLocaleString("en-IN")+' km from '+esc(originPlace.name))
        +'</b><span>'+esc(transportSuggestion(dest,km))+'</span>';
    }
  }
}
function renderOriginBar(){
  var bar=document.getElementById("originBar");
  if(!bar) return;
  bar.innerHTML='<h3>📍 Where are you travelling from?</h3>'
    +'<p>Distances and route times are calculated from your city. Location uses rounded coordinates (~1 km) via BigDataCloud, session only.</p>'
    +originPickerHtml("bar");
  var dl=document.getElementById("originCities");
  if(dl) dl.innerHTML=DESTINATIONS.map(function(d){return '<option value="'+esc(d.name)+'">'}).join("");
  bindOriginPicker("bar");
}
function bindOriginPicker(prefix){
  var input=document.getElementById(prefix+"OriginInput");
  var setBtn=document.getElementById(prefix+"OriginSet");
  var locBtn=document.getElementById(prefix+"OriginLoc");
  var status=document.getElementById(prefix+"OriginStatus");
  if(!input||!setBtn||!locBtn) return;
  function setStatus(msg,isError){
    if(status){ status.textContent=msg; status.classList.toggle("error",!!isError); }
  }
  function resolveText(){
    var q=input.value.trim();
    if(!q){ setStatus("Type your starting city first — e.g. Delhi, Pune, Lucknow.",true); input.focus(); return; }
    var built=findBuiltIn(q);
    if(built){ setOrigin({name:built.name,lat:built.lat,lon:built.lon}); return; }
    setStatus("Looking up "+q+"…");
    fetchJSON("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(q)+"&count=1&language=en&format=json")
      .then(function(j){
        var r=(j.results||[])[0];
        if(!r){ setStatus("Could not find “"+q+"”. Check the spelling or pick a nearby big city.",true); return; }
        setOrigin({name:r.name,lat:r.latitude,lon:r.longitude});
      })
      .catch(function(){ setStatus("City lookup failed — check your connection and try again.",true); });
  }
  setBtn.addEventListener("click",resolveText);
  input.addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); resolveText(); } });
  locBtn.addEventListener("click",function(){
    if(!navigator.geolocation){
      setStatus("Location is not supported in this browser — please type your city instead.",true);
      return;
    }
    locBtn.disabled=true; locBtn.textContent="📍 Locating…";
    setStatus("Asking your browser for location permission…");
    navigator.geolocation.getCurrentPosition(function(pos){
      var lat=Math.round(pos.coords.latitude*100)/100, lon=Math.round(pos.coords.longitude*100)/100;
      fetchJSON("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude="+lat+"&longitude="+lon+"&localityLanguage=en",8000)
        .then(function(j){
          var city=j.city||j.locality||j.principalSubdivision||"Your location";
          setOrigin({name:city,lat:lat,lon:lon});
        })
        .catch(function(){ setOrigin({name:"Your location",lat:lat,lon:lon}); });
    },function(){
      locBtn.disabled=false; locBtn.textContent="📍 Use my location";
      setStatus("Location permission was denied or unavailable — no problem, just type your starting city above.",true);
    },{timeout:10000,maximumAge:300000});
  });
  var clearBtn=input.parentNode.querySelector("[data-origin-clear]");
  if(clearBtn) clearBtn.addEventListener("click",function(){
    originPlace=null;
    refreshOriginUI();
    showToast("Starting city cleared");
  });
}
function reachHtml(dest){
  var info=reachInfo(dest);
  var origin=originPlace;
  var km=origin?distanceBetween(origin,dest):null;
  var same=km===0;
  var flightCard="";
  if(origin && !same && km>=650){
    var flyHrs=Math.max(1,Math.round(haversineKm(origin,dest)/650*2)/2);
    flightCard='<div class="transport-card"><div class="tic">✈️</div><h4>Flight</h4>'
      +'<p>Nearest airport: '+esc(info.airport)+'. Add airport transfers and reporting time.</p>'
      +'<span class="time">~'+flyHrs+' hrs flying</span></div>';
  } else if(origin && !same){
    flightCard='<div class="transport-card"><div class="tic">✈️</div><h4>Flight</h4>'
      +'<p>Not worth it at this distance. Nearest airport: '+esc(info.airport)+'.</p>'
      +'<span class="time">Train/road is simpler</span></div>';
  }
  var tier=metaFor(dest).tier;
  var hotelRanges=[[700,1500],[1800,3500],[4500,9000]].map(function(r){
    return [round100(r[0]*tier), round100(r[1]*tier)];
  });
  var hotelNotes=[
    "Clean room, attached bath. Check reviews before paying.",
    "AC and breakfast options. Best value overall.",
    "Pool, spa or heritage stays. Book early in season."
  ];
  var walkRows=(dest.attractions&&dest.attractions.length?dest.attractions:[["Main market / centre",""]]).map(function(a,i){
    return '<li><b>'+esc(a[0])+'</b><span>'+esc(info.walk[i]||"Check map for distance")+'</span></li>';
  }).join("");
  var transportHtml;
  if(!origin){
    transportHtml='<p class="demo-note" style="margin-top:16px">📍 Set your starting city to see distance and train, bus, flight and road times.</p>';
  } else if(same){
    transportHtml='<p class="weather-note" style="margin-top:16px">You are already in '+esc(dest.name)+'. Local info below.</p>';
  } else {
    transportHtml='<div class="transport-grid" style="margin-top:16px">'
      +'<div class="transport-card"><div class="tic">🚆</div><h4>Train</h4><p>Nearest major station: '+esc(info.station)+'. Check IRCTC for live trains.</p><span class="time">'+fmtTimeRange(km,70,50)+'</span></div>'
      +'<div class="transport-card"><div class="tic">🚌</div><h4>Bus</h4><p>State and private buses. Check RedBus for live seats.</p><span class="time">'+fmtTimeRange(km,48,36)+'</span></div>'
      +flightCard
      +'<div class="transport-card"><div class="tic">🚗</div><h4>Road / Self-drive</h4><p>Highway drive from '+esc(origin.name)+'. Add fuel, tolls and breaks.</p><span class="time">'+fmtTimeRange(km,62,46)+' + breaks</span></div>'
      +'</div>';
  }
  return '<div class="panel wide-panel"><h3><span class="ic">🚆</span> '+esc(t("reachTitle"))+' — '+esc(dest.name)+'</h3>'
    +'<div class="origin-row" style="display:block"><label style="display:block;margin-bottom:10px">'+esc(t("fromCity"))+'</label>'
    +originPickerHtml("reach")
    +(origin?'<span class="dist-pill" style="display:inline-block;margin-top:12px">📍 '+(same?"Same city":esc(origin.name)+' → '+esc(dest.name)+': '+esc(t("approxKm"))+" "+km.toLocaleString("en-IN")+" km")+'</span>':'')
    +'</div>'
    +transportHtml
    +'<h4 class="subhead">🚶 Walking within '+esc(dest.name)+' (from '+esc(info.centre)+')</h4>'
    +'<ul class="walk-list">'+walkRows+'</ul>'
    +'<p class="weather-note" style="margin-top:10px">'+esc(info.walkNote)+'</p>'
    +'<h4 class="subhead">🏨 Where to stay — '+esc(info.stayArea)+'</h4>'
    +'<div class="hotel-grid">'
    +["Budget","Comfort","Premium"].map(function(tierName,i){
        return '<div class="hotel-card"><div class="tier">'+tierName+'</div>'
          +'<div class="price">'+inr(hotelRanges[i][0])+'–'+inr(hotelRanges[i][1])+'</div>'
          +'<p>per night · estimate<br>'+esc(hotelNotes[i])+'</p></div>';
      }).join("")
    +'</div>'
    +'<a class="maps-link" href="'+mapsSearchUrl("hotels near "+info.stayArea.split("/")[0].trim()+", "+dest.name)+'" target="_blank" rel="noopener">🗺️ See hotels in this area on Google Maps →</a>'
    +'<h4 class="subhead">🛺 Local transport (estimates)</h4><p class="weather-note">'+esc(info.local)+'</p>'
    +'<p class="disclaimer">Estimates only. Verify trains on IRCTC, buses on RedBus, and hotel prices before booking.</p>'
    +'</div>';
}
function bindReach(dest){
  bindOriginPicker("reach");
}

var foodMode = "all";
function foodColHtml(dest, kind, data, tier){
  var veg = kind==="veg";
  var budget = veg ? [round100(150*tier),round100(300*tier)] : [round100(250*tier),round100(450*tier)];
  var comfort = veg ? [round100(400*tier),round100(800*tier)] : [round100(600*tier),round100(1200*tier)];
  var rows = [
    ["Best areas", data.areas],
    veg ? ["Jain / satvik", data.jain] : null,
    ["Sweet finish", data.sweet],
    ["Meal cost", "Budget "+inr(budget[0])+"–"+inr(budget[1])+" · Restaurant "+inr(comfort[0])+"–"+inr(comfort[1])+" per person (estimate)"],
    ["Breakfast", data.meals[0]],
    ["Lunch", data.meals[1]],
    ["Dinner", data.meals[2]]
  ].filter(Boolean);
  return '<div class="food-col" data-food-col="'+kind+'"'+((foodMode==="all"||foodMode===kind)?"":" hidden")+'>'
    +'<div class="food-col-head"><span class="diet-mark'+(veg?"":" nonveg")+'" aria-hidden="true"></span>'
    +'<h4>'+(veg?"Vegetarian":"Non-Vegetarian")+'</h4>'
    +'<span class="cost-pill">'+inr(budget[0])+"–"+inr(comfort[1])+' / meal</span></div>'
    +'<div class="dish-chips">'+data.dishes.map(function(d){
        return '<span class="'+(veg?"veg":"nonveg")+'">'+esc(d)+'</span>';
      }).join("")+'</div>'
    +'<div class="food-rows">'+rows.map(function(r){
        return '<div class="frow"><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div>';
      }).join("")+'</div>'
    +'<a class="maps-link" href="'+mapsSearchUrl((veg?"pure veg restaurants near ":"non veg restaurants near ")+dest.name)
    +'" target="_blank" rel="noopener">Find '+(veg?"pure-veg":"non-veg")+' places near '+esc(dest.name)+' on Google Maps →</a>'
    +'</div>';
}
function foodHtml(dest){
  var f = FOOD[dest.name] || {
    veg:{dishes:["Local veg thali","Seasonal sabzi with roti or rice","Street chaat","Masala chai","Regional sweets"],
      areas:"Main market and station food lanes in "+dest.name+" — pick busy, clean eateries",
      jain:"Ask for Jain or no onion-garlic preparation; availability varies.",
      sweet:"Ask locals for the famous local sweet shop",
      meals:["Local breakfast with chai","Veg thali at a family restaurant","Street-food walk in the main market"]},
    nonveg:{dishes:["Chicken curry","Egg curry","Chicken biryani","Kebab","Local fish or mutton dish"],
      areas:"Main market restaurants in "+dest.name+" — availability varies by town",
      sweet:"Local sweets after dinner",
      meals:["Egg curry or omelette with bread","Chicken curry or biryani","Kebab or local meat speciality"]}
  };
  var tier = metaFor(dest).tier;
  var toggle = [["all","All"],["veg","Veg"],["nonveg","Non-Veg"]].map(function(m){
    var cls = foodMode===m[0] ? "active"+(m[0]==="veg"?" veg-on":m[0]==="nonveg"?" nonveg-on":"") : "";
    var mark = m[0]==="all" ? "" : '<span class="diet-mark'+(m[0]==="nonveg"?" nonveg":"")+'" aria-hidden="true"></span>';
    return '<button type="button" data-food-mode="'+m[0]+'" class="'+cls+'" aria-pressed="'+(foodMode===m[0])+'">'+mark+m[1]+'</button>';
  }).join("");
  return '<div class="panel wide-panel" id="foodPanel"><h3><span class="ic">🍽️</span> Food in '+esc(dest.name)+' — Veg &amp; Non-Veg</h3>'
    +'<div class="food-top"><p>Famous dishes, best areas, and a one-day plan for both.</p>'
    +'<div class="food-toggle" id="foodToggle" role="group" aria-label="Show vegetarian, non-vegetarian, or all food">'+toggle+'</div></div>'
    +'<div class="food-cols'+(foodMode==="all"?"":" single")+'" id="foodCols">'
    +foodColHtml(dest,"veg",f.veg,tier)
    +foodColHtml(dest,"nonveg",f.nonveg,tier)
    +'</div>'
    +'<p class="food-note">Prices are estimates per person. Check the menu before ordering.</p>'
    +'</div>';
}
function bindFood(){
  var toggle=document.getElementById("foodToggle");
  if(!toggle) return;
  toggle.addEventListener("click",function(e){
    var btn=e.target.closest("button[data-food-mode]"); if(!btn) return;
    foodMode=btn.getAttribute("data-food-mode");
    Array.prototype.forEach.call(toggle.querySelectorAll("button"),function(x){
      var on=x===btn, mode=x.getAttribute("data-food-mode");
      x.className=on?("active"+(mode==="veg"?" veg-on":mode==="nonveg"?" nonveg-on":"")):"";
      x.setAttribute("aria-pressed",on?"true":"false");
    });
    var cols=document.getElementById("foodCols");
    if(cols){
      cols.classList.toggle("single",foodMode!=="all");
      Array.prototype.forEach.call(cols.querySelectorAll("[data-food-col]"),function(col){
        col.hidden = !(foodMode==="all"||foodMode===col.getAttribute("data-food-col"));
      });
    }
  });
}

var recent = [];
var input = document.getElementById("searchInput");
var sugBox = document.getElementById("suggestions");
var statusArea = document.getElementById("statusArea");
var resultEl = document.getElementById("result");
var exploreBtn = document.getElementById("exploreBtn");
var activeSug = -1, currentSugs = [];

function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function destNames(d){
  return [d.name.toLowerCase()].concat((d.aliases||[]).map(function(a){return a.toLowerCase();}));
}
function findBuiltIn(q){
  q = q.trim().toLowerCase(); if(!q) return null;
  var exact = DESTINATIONS.filter(function(d){return destNames(d).indexOf(q)>-1})[0];
  if(exact) return exact;
  var starts = DESTINATIONS.filter(function(d){
    return destNames(d).some(function(n){return n.indexOf(q)===0;});
  });
  if(starts.length===1) return starts[0];
  var contains = DESTINATIONS.filter(function(d){
    return destNames(d).some(function(n){return n.indexOf(q)>-1;});
  });
  return contains.length===1 ? contains[0] : null;
}
function wttrToWmo(c){
  if(c===113)return 0; if(c===116)return 2; if(c===119||c===122)return 3;
  if(c===143||c===248)return 45; if(c===260)return 48;
  if([176,263,266].indexOf(c)>-1)return 51;
  if([293,296,353].indexOf(c)>-1)return 61;
  if([299,302,356].indexOf(c)>-1)return 63;
  if([305,308,359].indexOf(c)>-1)return 65;
  if([200,386,389,392,395].indexOf(c)>-1)return 95;
  if([179,227,323,326,368].indexOf(c)>-1)return 71;
  if([230,329,332,335,338,371].indexOf(c)>-1)return 75;
  if([182,185,281,284,311,314,317,320].indexOf(c)>-1)return 66;
  return 2;
}
function fetchJSON(url, ms){
  return new Promise(function(resolve,reject){
    var done=false;
    var t=setTimeout(function(){if(!done){done=true;reject(new Error("timeout"))}}, ms||9000);
    fetch(url).then(function(r){ if(!r.ok) throw new Error("http "+r.status); return r.json(); })
      .then(function(j){ if(!done){done=true;clearTimeout(t);resolve(j);} })
      .catch(function(e){ if(!done){done=true;clearTimeout(t);reject(e);} });
  });
}

/* Cards */
var grid = document.getElementById("cardGrid");
var cardQuery = "", cardLimit = 12;
function renderCards(cat){
  currentCat = cat;
  var q = cardQuery.trim().toLowerCase();
  var list = DESTINATIONS.filter(function(d){
    if(cat==="Favourites" && !favourites[d.name]) return false;
    if(cat!=="All" && cat!=="Favourites" && d.cats.indexOf(cat)<0) return false;
    if(!q) return true;
    var hay = (d.name+" "+d.state+" "+d.tag+" "+d.cats.join(" ")+" "+(d.aliases||[]).join(" ")).toLowerCase();
    return hay.indexOf(q)>-1;
  });
  var countEl=document.getElementById("destCount");
  if(countEl) countEl.textContent=list.length+(list.length===1?" destination":" destinations")
    +(q?' matching “'+cardQuery.trim()+'”':"")
    +(cat!=="All"?" · "+cat:"");
  var moreEl=document.getElementById("cardMore");
  if(!list.length){
    grid.innerHTML = '<p class="no-cards">'+(q
      ? 'No built-in destination matches “'+esc(cardQuery.trim())+'”. Use the search at the top — any town works with live weather and map.'
      : cat==="Favourites" ? esc(t("favEmpty")) : esc(t("noCards")))+'</p>';
    if(moreEl) moreEl.innerHTML="";
    return;
  }
  var shown=list.slice(0,cardLimit);
  if(moreEl){
    moreEl.innerHTML = list.length>shown.length
      ? '<button type="button" class="action-btn primary" id="showMoreCards">Show more destinations ('+shown.length+' of '+list.length+') ↓</button>'
      : "";
    var moreBtn=document.getElementById("showMoreCards");
    if(moreBtn) moreBtn.addEventListener("click",function(){
      cardLimit+=12; renderCards(currentCat);
      var b=document.getElementById("showMoreCards"); if(b) b.focus();
    });
  }
  grid.innerHTML = shown.map(function(d){
    var fav = !!favourites[d.name];
    var km = distanceFromOrigin(d);
    return '<div class="card-wrap">'
      +'<button type="button" class="fav-btn'+(fav?' active':'')+'" data-fav="'+esc(d.name)+'" aria-pressed="'+fav+'" aria-label="'+esc(fav?t("removeFav"):t("addFav"))+': '+esc(d.name)+'">'+(fav?'♥':'♡')+'</button>'
      +'<button type="button" class="card" data-name="'+esc(d.name)+'" aria-label="Explore '+esc(d.name)+'">'
      +'<span class="ph" style="display:block"><img src="'+d.img+'" alt="'+esc(d.name)+', '+esc(d.state)+'" loading="lazy"><span class="tag">'+esc(d.tag)+'</span></span>'
      +'<span class="body" style="display:block"><h3>'+esc(d.name)+'</h3><div class="state">'+esc(d.state)+' · '+esc(d.cats.join(" · "))+'</div>'
      +'<p>'+esc(d.desc)+'</p>'
      +'<span class="meta"><span>'+esc(t("best"))+': '+esc(d.best)+'</span><span class="go">'+esc(t("explore"))+' →</span></span>'
      +'<span class="dist">📍 '+(km==null ? 'Set starting city for distance' : km===0 ? esc(t("youAreHome")) : esc(t("approxKm"))+' '+km.toLocaleString("en-IN")+' km from '+esc(originPlace.name))+'</span>'
      +'</span></button></div>';
  }).join("");
  Array.prototype.forEach.call(grid.querySelectorAll(".card"),function(c){
    c.addEventListener("click",function(){ search(c.getAttribute("data-name")); });
  });
  Array.prototype.forEach.call(grid.querySelectorAll(".fav-btn"),function(b){
    b.addEventListener("click",function(e){
      e.stopPropagation();
      var name=b.getAttribute("data-fav");
      if(favourites[name]) delete favourites[name]; else { favourites[name]=true; awardPoints('fav:'+name,'Favourite added',20); }
      renderCards(currentCat);
      syncResultFavBtn();
    });
  });
}
function syncResultFavBtn(){
  var b=document.getElementById("resultFavBtn");
  if(!b||!lastResult) return;
  var fav=!!favourites[lastResult.dest.name];
  b.classList.toggle("faved",fav);
  b.innerHTML=(fav?'♥ ':'♡ ')+esc(t("favourite"));
  b.setAttribute("aria-pressed",fav?"true":"false");
}
renderCards("All");
document.getElementById("filters").addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b) return;
  Array.prototype.forEach.call(this.querySelectorAll("button"),function(x){x.classList.remove("active")});
  b.classList.add("active"); cardLimit=12; renderCards(b.getAttribute("data-cat"));
});
var destSearchEl=document.getElementById("destSearch");
if(destSearchEl) destSearchEl.addEventListener("input",function(){
  cardQuery=destSearchEl.value; cardLimit=12; renderCards(currentCat);
});

/* Quick chips */
var chipsEl=document.getElementById("quickChips");
["Indore","Goa","Manali","Jaipur","Varanasi"].forEach(function(n){
  var b=document.createElement("button"); b.type="button"; b.textContent=n;
  b.addEventListener("click",function(){search(n)}); chipsEl.appendChild(b);
});

/* Recent searches (this session) */
function renderRecent(){
  var area=document.getElementById("recentArea");
  document.getElementById("clearRecent").hidden = recent.length===0;
  if(!recent.length){
    area.innerHTML='<p class="recent-empty">'+esc(t("recentEmpty"))+'</p>';
    return;
  }
  area.innerHTML='<div class="recent-list">'+recent.map(function(r){
    return '<button type="button" data-name="'+esc(r.name)+'">'
      +(r.img?'<img src="'+r.img+'" alt="">':'<span style="width:34px;height:34px;border-radius:50%;background:var(--orange-soft);display:grid;place-items:center">📍</span>')
      +esc(r.name)+'</button>';
  }).join("")+"</div>";
  Array.prototype.forEach.call(area.querySelectorAll("button"),function(b){
    b.addEventListener("click",function(){search(b.getAttribute("data-name"))});
  });
}
document.getElementById("clearRecent").addEventListener("click",function(){recent=[];renderRecent();});
function addRecent(dest){
  recent = recent.filter(function(r){return r.name.toLowerCase()!==dest.name.toLowerCase()});
  recent.unshift({name:dest.name,img:dest.img||null});
  recent = recent.slice(0,8); renderRecent();
}

/* Autocomplete */
function showSugs(q){
  q=q.trim().toLowerCase();
  if(!q){hideSugs();return;}
  currentSugs = DESTINATIONS.map(function(d){
    var names=destNames(d), score=-1;
    if(names.indexOf(q)>-1) score=0;
    else if(names.some(function(n){return n.indexOf(q)===0;})) score=1;
    else if(names.some(function(n){return n.indexOf(q)>-1;})) score=2;
    else if(d.state.toLowerCase().indexOf(q)>-1 || d.tag.toLowerCase().indexOf(q)>-1) score=3;
    return {d:d,score:score};
  }).filter(function(x){return x.score>-1;})
    .sort(function(a,b){return a.score-b.score;})
    .slice(0,8).map(function(x){return x.d;});
  if(!currentSugs.length){
    sugBox.innerHTML='<button type="button" id="sugFree"><span style="font-size:1.3rem">🔎</span><span><b>Search “'+esc(input.value.trim())+'”</b><small>Live lookup — weather &amp; map for any place</small></span></button>';
    sugBox.classList.add("open"); input.setAttribute("aria-expanded","true");
    document.getElementById("sugFree").addEventListener("click",function(){search(input.value)});
    return;
  }
  activeSug=-1;
  sugBox.innerHTML=currentSugs.map(function(d,i){
    return '<button type="button" role="option" data-i="'+i+'"><img src="'+d.img+'" alt=""><span><b>'+esc(d.name)+'</b><small>'+esc(d.state)+'</small></span><span class="cat">'+esc(d.cats[0])+'</span></button>';
  }).join("");
  sugBox.classList.add("open"); input.setAttribute("aria-expanded","true");
  Array.prototype.forEach.call(sugBox.querySelectorAll("button"),function(b){
    b.addEventListener("click",function(){search(currentSugs[+b.getAttribute("data-i")].name)});
  });
}
function hideSugs(){sugBox.classList.remove("open");input.setAttribute("aria-expanded","false");activeSug=-1;}
input.addEventListener("input",function(){showSugs(input.value)});
input.addEventListener("focus",function(){if(input.value.trim())showSugs(input.value)});
document.addEventListener("click",function(e){if(!e.target.closest(".searchbox"))hideSugs();});
input.addEventListener("keydown",function(e){
  var items=sugBox.querySelectorAll("button[data-i]");
  if(e.key==="Escape"){hideSugs();return;}
  if(!items.length) return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
    e.preventDefault();
    activeSug += (e.key==="ArrowDown"?1:-1);
    if(activeSug<0)activeSug=items.length-1;
    if(activeSug>=items.length)activeSug=0;
    Array.prototype.forEach.call(items,function(b,i){b.classList.toggle("active",i===activeSug)});
    input.value=currentSugs[activeSug].name;
  }
});
document.getElementById("searchForm").addEventListener("submit",function(e){
  e.preventDefault(); hideSugs(); search(input.value);
});

/* Mobile menu */
var menuBtn=document.getElementById("menuBtn"), navLinks=document.getElementById("navLinks");
menuBtn.addEventListener("click",function(){
  var open=navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
});
navLinks.addEventListener("click",function(e){if(e.target.closest("a"))navLinks.classList.remove("open");});

/* Recommendation engine */
function recommendation(dest, w){
  var first = dest.attractions && dest.attractions.length ? dest.attractions[0][0] : "the main sights";
  if(!w) return {verdict:"Plan Ahead", text:"Best visited "+dest.best.toLowerCase()+". Start with "+first+"; recheck weather before you go."};
  var c=w.code, t=w.temp;
  if(c>=95) return {verdict:"Stay Indoors", text:"Thunderstorms now. Stay indoors; check the 3-day forecast for a clear window."};
  if((c>=61&&c<=67)||(c>=80&&c<=82)||(c>=51&&c<=57)) return {verdict:"Rainy Day Plan", text:"Raining ("+Math.round(t)+"°C). Umbrella up, indoor sights today; save "+first+" for a dry morning."};
  if((c>=71&&c<=77)||c===85||c===86) return {verdict:"Snow Day", text:"Snowfall at "+Math.round(t)+"°C. Serious layers, grippy shoes, check roads before driving."};
  if(t>=36) return {verdict:"Beat the Heat", text:"Scorching "+Math.round(t)+"°C. Sightsee before 10 AM / after 5 PM; rest at noon, carry water."};
  if(t>=32) return {verdict:"Go Early", text:"Hot ("+Math.round(t)+"°C). "+first+" early, long shaded lunch, markets at sunset."};
  if(t<=8) return {verdict:"Bundle Up", text:"Cold ("+Math.round(t)+"°C). Layer up; crisp air usually means clear views."};
  if(w.wind>=40) return {verdict:"Windy Out There", text:"Strong winds ("+Math.round(w.wind)+" km/h). Skip boats and exposed viewpoints."};
  if(c===45||c===48) return {verdict:"Foggy Start", text:"Foggy morning. Start late, drive carefully; views should clear by midday."};
  return {verdict:"Perfect to Explore", text:""+Math.round(t)+"°C and "+(WMO[c]||"pleasant").toLowerCase()+" — ideal sightseeing weather. Start with "+first+"."};
}


/* ---- Safety, language, photo spots, shopping, offline card, diary ---- */
var PHRASES = {
 hindi:[["Hello","Namaste","nuh-muh-STAY"],["Thank you","Dhanyavaad","dhun-yuh-VAAD"],
  ["How much is this?","Ye kitne ka hai?","yeh KIT-nay kaa hai"],["Too expensive","Bahut mehenga hai","buh-HOOT meh-HEN-gaa hai"],
  ["Where is …?","… kahan hai?","kuh-HAAN hai"],["I need help","Mujhe madad chahiye","moo-JHAY muh-DUD chaa-HI-yay"],
  ["Water, please","Paani milega?","PAA-nee mi-LAY-gaa"],["No onion-garlic, please","Bina pyaaz-lahsun ke","BI-naa PYAAZ-luh-SUN kay"],
  ["Bill, please","Bill de dijiye","bill day DEE-ji-yay"],["See you again","Phir milenge","phir mi-LEN-gay"]],
 marathi:[["Hello","Namaskar","nuh-muh-SKAAR"],["Thank you","Dhanyavaad","dhun-yuh-VAAD"],
  ["How much is this?","He kiti la aahe?","hay KI-tee laa AA-hay"],["Too expensive","Khup mahag aahe","khoop muh-HAAG AA-hay"],
  ["Where is …?","… kuthe aahe?","KOO-thay AA-hay"],["I need help","Mala madat havi aahe","MUH-laa muh-DUT HU-vee AA-hay"],
  ["Water, please","Paani milel ka?","PAA-nee mi-LAYL kaa"],["No onion-garlic, please","Kanda-lasun nako","KUN-daa-LU-soon NU-ko"],
  ["Bill, please","Bill dya","bill dyaa"],["See you again","Punha bhetu","POO-nhaa BHAY-too"]],
 konkani:[["Hello","Namaskar","nuh-muh-SKAAR"],["Thank you","Dev borem korum","dayv BOH-rem KOH-room"],
  ["How much is this?","Hem kitleak?","hem KIT-lee-aak"],["Too expensive","Khup mahag","khoop muh-HAAG"],
  ["Where is …?","… khoim asa?","khoim UH-saa"],["I need help","Mhaka adhar zai","MHAA-kaa UH-dhaar zaai"],
  ["Water, please","Udok melltelem?","OO-dok MEL-te-lem"],["No onion-garlic, please","Kando-losun naka","KUN-do-LOH-soon NU-kaa"],
  ["Bill, please","Bill di","bill dee"],["See you again","Parat melluya","PUH-raat MEL-loo-yaa"]],
 kannada:[["Hello","Namaskara","nuh-muh-SKAA-raa"],["Thank you","Dhanyavaadagalu","dhun-yuh-VAA-duh-guh-loo"],
  ["How much is this?","Idu eshtu?","i-doo ESH-too"],["Too expensive","Tumba jaasti","TOOM-baa JAA-stee"],
  ["Where is …?","… ellide?","EL-li-day"],["I need help","Nanage sahaya beku","NUH-nuh-gay suh-HAA-yuh BAY-koo"],
  ["Water, please","Neeru sigutta?","NEE-roo si-GOOT-taa"],["No onion-garlic, please","Eerulli-bellulli beda","EE-rool-lee-BEL-lool-lee BAY-daa"],
  ["Bill, please","Bill kodi","bill KOH-dee"],["See you again","Matte sigona","MUT-tay si-GOH-naa"]],
 telugu:[["Hello","Namaskaram","nuh-muh-SKAA-rum"],["Thank you","Dhanyavaadaalu","dhun-yuh-VAA-daa-loo"],
  ["How much is this?","Idi enta?","i-dee EN-taa"],["Too expensive","Chaala ekkuva","CHAA-laa EK-koo-vaa"],
  ["Where is …?","… ekkada undi?","EK-kuh-daa OON-dee"],["I need help","Naaku sahaayam kaavaali","NAA-koo suh-HAA-yum KAA-vaa-lee"],
  ["Water, please","Neellu dorukutaaya?","NEEL-loo doh-roo-koo-TAA-yaa"],["No onion-garlic, please","Ullipaaya-vellulli vaddu","OOL-li-paa-yaa-VEL-lool-lee VUD-doo"],
  ["Bill, please","Bill ivvandi","bill IV-vun-dee"],["See you again","Malli kaluddaam","MUL-lee kuh-LOOD-daam"]],
 tamil:[["Hello","Vanakkam","vuh-NUK-kum"],["Thank you","Nandri","NUN-dree"],
  ["How much is this?","Idhu evlo?","i-dhoo EV-loh"],["Too expensive","Romba adhigam","ROM-baa uh-DHI-gum"],
  ["Where is …?","… enga irukku?","EN-gaa i-ROOK-koo"],["I need help","Enakku udhavi venum","e-NUK-koo oo-DHU-vee VAY-num"],
  ["Water, please","Thanni kidaikkuma?","THUN-nee ki-DAI-koo-maa"],["No onion-garlic, please","Vengayam-poondu venaam","VEN-gaa-yum-POON-doo VAY-naam"],
  ["Bill, please","Bill kudunga","bill koo-DOON-gaa"],["See you again","Meendum sandhippom","MEEN-doom sun-DHIP-pom"]],
 bengali:[["Hello","Nomoshkar","noh-MOSH-kaar"],["Thank you","Dhonnobaad","DHON-noh-baad"],
  ["How much is this?","Eta koto?","EH-taa KOH-toh"],["Too expensive","Onek daam","OH-nek daam"],
  ["Where is …?","… kothay?","KOH-thaay"],["I need help","Amar shahajyo dorkar","AA-maar shaa-HAA-jo DOR-kaar"],
  ["Water, please","Jol pawa jabe?","jol PAA-waa JAA-bay"],["No onion-garlic, please","Peyaaj-roshun chara","PEH-yaaj-ROH-shun CHHAA-raa"],
  ["Bill, please","Bill din","bill deen"],["See you again","Abar dekha hobe","AA-baar DEH-khaa HOH-bay"]]
};
var LANG_INFO = {
"Indore":["Hindi (Malwi flavour)","hindi"],"Delhi":["Hindi","hindi"],"Mumbai":["Marathi","marathi"],
"Jaipur":["Hindi (Marwari flavour)","hindi"],"Goa":["Konkani","konkani"],"Manali":["Hindi (Pahari flavour)","hindi"],
"Varanasi":["Hindi (Bhojpuri flavour)","hindi"],"Bengaluru":["Kannada","kannada"],"Hyderabad":["Telugu","telugu"],
"Chennai":["Tamil","tamil"],"Kolkata":["Bengali","bengali"],"Udaipur":["Hindi (Mewari flavour)","hindi"],
"Rishikesh":["Hindi (Garhwali flavour)","hindi"],"Agra":["Hindi (Braj flavour)","hindi"],"Pune":["Marathi","marathi"]
};
var PHOTO_SPOTS = {
"Indore":[["Rajwada Palace front","Golden light on the seven-storey facade","Morning"],["Sarafa Bazaar","Night food market colours and crowds","After 9 PM"],["Lal Bagh Palace","Palace lawns and grand halls","Morning"],["56 Dukan","Neon food-street evening shots","Evening"]],
"Delhi":[["India Gate","Kartavya Path at golden hour","Sunset"],["Humayun's Tomb","Symmetry with soft morning light","Morning"],["Lodhi Art District","Colourful street-art walls","Morning"],["Qutub Minar","Tower framed by arches","Morning"]],
"Mumbai":[["Marine Drive","The Queen's Necklace curve","Sunset"],["Gateway of India","Harbour light, fewer crowds","Sunrise"],["Bandra–Worli Sea Link","Bridge view from Bandra side","Sunset"],["Kala Ghoda","Heritage streets and cafes","Morning"]],
"Jaipur":[["Hawa Mahal","Pink facade from the cafe opposite","Morning"],["Amber Fort","Ramparts over Maota Lake","Morning"],["Jal Mahal","Palace reflected in the lake","Sunset"],["Nahargarh Fort","City lights from the hill","Sunset"]],
"Goa":[["Palolem Beach","Calm bay and palm silhouettes","Sunrise"],["Fontainhas, Panjim","Colourful Portuguese lanes","Morning"],["Chapora Fort","River-mouth sunset panorama","Sunset"],["Basilica of Bom Jesus","Old Goa heritage frame","Morning"]],
"Manali":[["Old Manali bridge","Beas river and cafe lanes","Morning"],["Hadimba Temple","Cedar forest temple","Morning"],["Solang Valley","Snow peaks and meadows","Midday"],["Beas riverbank","Golden light on the water","Sunset"]],
"Varanasi":[["Sunrise boat ride","Ghats glowing from the river","Sunrise"],["Dashashwamedh Ghat","Ganga Aarti fire and crowds","Evening"],["Assi Ghat","Quieter ghat, morning chai","Morning"],["Ghat walk","Boats, temples, daily life","Morning"]],
"Bengaluru":[["Lalbagh Glass House","Gardens in soft light","Morning"],["Cubbon Park","Tree tunnels and Sunday calm","Morning"],["Bangalore Palace","Tudor towers and lawns","Morning"],["Church Street","City evening energy","Evening"]],
"Hyderabad":[["Charminar","Old-city icon, thin crowds","Morning"],["Golconda Fort","Ramparts over the city","Sunset"],["Hussain Sagar","Buddha statue across the lake","Sunset"],["Laad Bazaar","Bangle colours near Charminar","Evening"]],
"Chennai":[["Marina Beach","One of the longest urban beaches","Sunrise"],["Kapaleeshwarar Temple","Rainbow gopuram in Mylapore","Morning"],["San Thome Basilica","White Gothic cathedral","Morning"],["Mahabalipuram Shore Temple","Temple by the sea, 1 hr away","Sunrise"]],
"Kolkata":[["Howrah Bridge","Steel icon over the Hooghly","Dawn"],["Victoria Memorial","Marble dome and gardens","Morning"],["Kumartuli","Idol-makers' lanes","Morning"],["College Street & trams","Book stalls and a passing tram","Afternoon"]],
"Udaipur":[["Lake Pichola","Palaces on the water","Sunset"],["City Palace","Lake-facing balconies","Morning"],["Sajjangarh Palace","Whole-city panorama","Sunset"],["Gangaur Ghat","Steps, boats, old-city life","Morning"]],
"Rishikesh":[["Lakshman Jhula","Bridge over the emerald Ganga","Morning"],["Triveni Ghat","Evening aarti by the river","Evening"],["Beatles Ashram","Graffiti walls in the forest","Morning"],["River beach","Sand, stones, mountain backdrop","Sunset"]],
"Agra":[["Taj Mahal","Marble turning gold","Sunrise"],["Mehtab Bagh","Taj across the Yamuna","Sunset"],["Agra Fort","Red sandstone courtyards","Morning"],["Itmad-ud-Daulah","The 'Baby Taj' inlay work","Morning"]],
"Pune":[["Sinhagad Fort","Hilltop views over the city","Sunrise"],["Shaniwar Wada","Peshwa-era gates and walls","Morning"],["Parvati Hill","City panorama from the temple","Sunset"],["Koregaon Park","Leafy cafe lanes","Evening"]]
};
var SHOPPING = {
"Indore":{buy:["Indori namkeen","Maheshwari sarees","Handicrafts","Dry snacks for home"],markets:"Sarafa Bazaar, 56 Dukan, MT Cloth Market",tip:"Compare two stalls before buying namkeen in bulk."},
"Delhi":{buy:["Handicrafts","Silver jewellery","Books","Spices"],markets:"Chandni Chowk, Dilli Haat, Janpath",tip:"Start bargaining near half the quoted price in bazaars."},
"Mumbai":{buy:["Fashion finds","Kolhapuri chappals","Antiques","Street jewellery"],markets:"Colaba Causeway, Linking Road, Chor Bazaar",tip:"Check stitching and zips before paying at street stalls."},
"Jaipur":{buy:["Blue pottery","Block-print textiles","Mojari shoes","Gemstone jewellery"],markets:"Johari Bazaar, Bapu Bazaar",tip:"Ask for a bill with gemstone jewellery."},
"Goa":{buy:["Cashews","Spices","Azulejos tiles","Beachwear"],markets:"Mapusa market, Panjim, Arpora night market (seasonal)",tip:"Taste cashews first; prices vary by grade."},
"Manali":{buy:["Woollen shawls","Caps and gloves","Apple products","Tibetan crafts"],markets:"Mall Road, Old Manali",tip:"Check wool quality by feel, not just the label."},
"Varanasi":{buy:["Banarasi silk saree","Brassware","Wooden toys","Banarasi paan"],markets:"Thatheri Bazaar, Vishwanath Gali, Godowlia",tip:"For silk, ask for the silk-mark tag."},
"Bengaluru":{buy:["Mysore silk","Sandalwood items","Filter coffee powder","Books"],markets:"Commercial Street, MG Road, Chickpet",tip:"Buy coffee powder fresh-ground for aroma."},
"Hyderabad":{buy:["Pearls","Laad bangles","Bidriware","Attar"],markets:"Laad Bazaar, Charminar lanes",tip:"Buy pearls only from shops that give a certificate."},
"Chennai":{buy:["Kanchipuram silk saree","Filter coffee","Bronze icons","Temple jewellery"],markets:"T. Nagar, Mylapore",tip:"Silk sarees: look for the silk-mark tag."},
"Kolkata":{buy:["Books","Terracotta crafts","Handloom sarees","Sweets"],markets:"College Street, New Market, Gariahat",tip:"College Street: check second-hand books page by page."},
"Udaipur":{buy:["Miniature paintings","Silver jewellery","Leather journals","Textiles"],markets:"Hathi Pol, Bapu Bazaar, old-city lanes",tip:"Watch the artist paint before buying miniatures."},
"Rishikesh":{buy:["Yoga gear","Rudraksha beads","Crystals","Ayurvedic products"],markets:"Laxman Jhula market, Tapovan",tip:"Compare three shops; prices differ a lot."},
"Agra":{buy:["Petha","Marble inlay work","Leather goods","Dalmoth"],markets:"Sadar Bazaar, Kinari Bazaar",tip:"Marble inlay: check the stone work up close."},
"Pune":{buy:["Bhakarwadi","Paithani sarees","Kolhapuri chappals","Books"],markets:"FC Road, Tulsi Baug, Laxmi Road",tip:"Tulsi Baug is best for bargain hunting."}
};

function weatherAlert(weather, forecast){
  var alerts=[];
  function add(level,title,text){ alerts.push({level:level,title:title,text:text}); }
  if(weather){
    if(weather.code>=95) add("danger","Thunderstorm alert","Thunderstorms right now. Stay indoors and avoid open water and hilltops.");
    else if([65,67,82].indexOf(weather.code)>-1) add("danger","Heavy rain alert","Heavy rain right now. Expect waterlogging; delay road travel.");
    if(weather.temp>=40) add("danger","Extreme heat alert","It is "+Math.round(weather.temp)+"°C. Sightsee early or late, rest at noon, carry water and ORS.");
    else if(weather.temp>=37) add("warn","Heat alert","It is "+Math.round(weather.temp)+"°C. Plan shade breaks and carry water.");
    if(weather.temp<=2) add("danger","Extreme cold alert","It is "+Math.round(weather.temp)+"°C. Heavy layers, gloves, and check road conditions.");
    else if(weather.temp<=6) add("warn","Cold alert","It is "+Math.round(weather.temp)+"°C. Layer up, especially after sunset.");
    if(weather.wind>=50) add("warn","Strong wind alert","Winds near "+Math.round(weather.wind)+" km/h. Skip boats and exposed viewpoints.");
  }
  (forecast||[]).forEach(function(f){
    if(f.code>=95) add("warn","Thunderstorms expected "+f.day,"Plan indoor sights that day and recheck the forecast.");
    else if([65,67,82].indexOf(f.code)>-1||(f.rain!=null&&f.rain>=85))
      add("warn","Heavy rain expected "+f.day,"Carry rain gear and keep travel plans flexible.");
    if(f.max>=42) add("warn","Extreme heat expected "+f.day,"Up to "+Math.round(f.max)+"°C. Start early, rest at noon.");
    if(f.min<=0) add("warn","Freezing night expected "+f.day,"Down to "+Math.round(f.min)+"°C. Carry heavy woollens.");
  });
  if(!alerts.length) return "";
  var top=alerts.filter(function(a){return a.level==="danger";})[0]||alerts[0];
  var extra=alerts.length>1?" Also: "+alerts.filter(function(a){return a!==top;}).map(function(a){return a.title.toLowerCase();}).join(", ")+".":"";
  return '<div class="weather-alert '+top.level+'" role="alert"><span class="wa-ic">⚠️</span>'
    +'<span><b>'+esc(top.title)+'</b>'+esc(top.text+extra)+'</span></div>';
}

function safetyHtml(dest){
  var lines=[["Emergency (all India)","112"],["Police","100"],["Ambulance","108"],
    ["Women helpline","1091"],["Tourist helpline","1363"]];
  return '<div class="panel"><h3><span class="ic">🆘</span> Emergency Help — '+esc(dest.name)+'</h3>'
    +'<a class="sos-btn" href="tel:112">🆘 SOS — Call 112</a>'
    +'<div class="helpline-grid">'+lines.map(function(l){
        return '<a class="helpline" href="tel:'+l[1]+'"><span>'+esc(l[0])+'</span><b>'+l[1]+'</b></a>';
      }).join("")+'</div>'
    +'<a class="maps-link" href="'+mapsSearchUrl("hospital near "+dest.name)+'" target="_blank" rel="noopener">🏥 Nearest hospital on Google Maps →</a>'
    +'<div class="share-box"><h4 class="subhead" style="margin-top:0">📍 Share my location</h4>'
    +'<p class="weather-note">Copies a message with your location to paste anywhere. It does not track you live.</p>'
    +'<div class="card-actions" style="margin-top:12px"><button type="button" class="add-btn" id="shareLocBtn">Copy location message</button></div>'
    +'<p class="share-status" id="shareLocStatus" aria-live="polite"></p>'
    +'<div id="shareLocPreview"></div></div></div>';
}
function languageHtml(dest){
  var info=LANG_INFO[dest.name]||["Hindi / English","hindi"];
  var phrases=PHRASES[info[1]]||PHRASES.hindi;
  return '<div class="panel"><h3><span class="ic">🗣️</span> Language &amp; Phrases</h3>'
    +'<p class="weather-note" style="margin-bottom:8px">Local language: <b>'+esc(info[0])+'</b>. Hindi and English work in most tourist areas.</p>'
    +'<ul class="phrase-list">'+phrases.map(function(ph){
        return '<li><span class="en">'+esc(ph[0])+'</span><span><span class="local">'+esc(ph[1])+'</span>'
          +'<span class="pron">Say: '+esc(ph[2])+'</span></span></li>';
      }).join("")+'</ul></div>';
}
function photoHtml(dest, weather){
  var spots=PHOTO_SPOTS[dest.name]||(dest.attractions||[]).slice(0,4).map(function(a){
    return [a[0],a[1],"Morning"];
  });
  if(!spots.length) spots=[["Main market","Local life and colour","Morning"],["Best-known landmark","Ask locals for the classic view","Sunset"]];
  var sun="";
  if(weather&&(weather.sunrise||weather.sunset)){
    sun='<div class="sun-row">'
      +(weather.sunrise?'<span class="sun-pill">🌅 Sunrise '+esc(weather.sunrise)+'</span>':"")
      +(weather.sunset?'<span class="sun-pill">🌇 Sunset '+esc(weather.sunset)+'</span>':"")
      +'<span class="sun-pill">Golden hour: 30 min either side</span></div>';
  } else {
    sun='<p class="weather-note">Sunrise and sunset shift with the season — golden hour is roughly 6–7 AM and 5:30–7 PM. Check the day\'s forecast.</p>';
  }
  return '<div class="panel"><h3><span class="ic">📸</span> Photo Spots — '+esc(dest.name)+'</h3>'+sun
    +'<ul class="spot-list">'+spots.map(function(sp){
        return '<li><span><b>'+esc(sp[0])+'</b><span>'+esc(sp[1])+'</span></span><span class="when">'+esc(sp[2])+'</span></li>';
      }).join("")+'</ul></div>';
}
function shoppingHtml(dest){
  var sh=SHOPPING[dest.name]||{buy:["Local handicrafts","Regional sweets","Handloom textiles"],
    markets:"Main market in "+dest.name,tip:"Compare two or three shops before buying."};
  return '<div class="panel"><h3><span class="ic">🛍️</span> Souvenir Shopping</h3>'
    +'<div class="dish-chips" style="margin-top:0">'+sh.buy.map(function(b){return '<span>'+esc(b)+'</span>';}).join("")+'</div>'
    +'<div class="food-rows"><div class="frow"><b>Best markets</b><span>'+esc(sh.markets)+'</span></div>'
    +'<div class="frow"><b>Bargain tip</b><span>'+esc(sh.tip)+'</span></div></div>'
    +'<a class="maps-link" href="'+mapsSearchUrl("markets near "+dest.name)+'" target="_blank" rel="noopener">Find markets near '+esc(dest.name)+' on Google Maps →</a></div>';
}
function offlineCardHtml(dest){
  return '<div class="panel"><h3><span class="ic">📥</span> Offline Trip Card</h3>'
    +'<div class="trip-card-preview"><h4>'+esc(dest.name)+', '+esc(dest.state)+'</h4>'
    +'<p>Weather, budget, top places, food picks, packing list, itinerary, and emergency numbers — in one file that works without internet.</p></div>'
    +'<div class="card-actions"><button type="button" class="add-btn" id="downloadCardBtn">Download trip card (.txt)</button>'
    +'<button type="button" class="ghost-btn" id="copyCardBtn">Copy as text</button></div>'
    +'<p class="share-status" id="cardStatus" aria-live="polite"></p></div>';
}
function tripCardText(dest, weather, forecast){
  var b=budgetFor(dest,budgetState.days,budgetState.trav,budgetState.style);
  var f=FOOD[dest.name];
  var lines=["TRAVEL EXPLORER — OFFLINE TRIP CARD","",
    dest.name+", "+dest.state,
    dest.desc,"",
    "Best time: "+dest.best+" — "+dest.bestNote,
    weather?("Weather now: "+Math.round(weather.temp)+"°C, "+(weather.desc||WMO[weather.code]||"")
      +(weather.sunrise?" · Sunrise "+weather.sunrise:"")+(weather.sunset?" · Sunset "+weather.sunset:""))
      :"Weather: check before you travel",
    (forecast&&forecast.length)?"Next days: "+forecast.map(function(x){
      return x.day+" "+Math.round(x.max)+"°/"+Math.round(x.min)+"° "+(WMO[x.code]||"");}).join(" · "):"",
    "",
    "Budget estimate ("+budgetState.days+" days, "+budgetState.trav+(budgetState.trav===1?" traveller, ":" travellers, ")+budgetState.style+"): "+inr(b.total)
      +" [Stay "+inr(b.stay)+" + Food "+inr(b.food)+" + Local "+inr(b.local)+"]",
    originPlace?("From "+originPlace.name+": "+(distanceFromOrigin(dest)===0?"same city":"~"+distanceFromOrigin(dest)+" km")):"",
    "",
    "Top places:"];
  (dest.attractions||[]).forEach(function(a,i){ lines.push((i+1)+". "+a[0]+" — "+a[1]); });
  if(f){
    lines.push("","Food — Veg: "+f.veg.dishes.slice(0,4).join(", "),
      "Food — Non-veg: "+f.nonveg.dishes.slice(0,4).join(", "));
  }
  var pack=packLists[dest.name]||[];
  if(pack.length){
    lines.push("","Packing list:");
    pack.forEach(function(i){ lines.push((i.done?"[x] ":"[ ] ")+i.text+" ("+i.cat+")"); });
  }
  lines.push("","Emergency: 112 · Police 100 · Ambulance 108 · Women helpline 1091 · Tourist helpline 1363",
    "Coordinates: "+dest.lat.toFixed(4)+", "+dest.lon.toFixed(4),
    "Map: https://www.google.com/maps?q="+dest.lat+","+dest.lon);
  return lines.filter(function(l){return l!=="";}).join("\n");
}

var diaryEntries={}, diaryRating=5, diarySeq=0;
function diaryHtml(dest){
  var today=new Date().toISOString().slice(0,10);
  return '<div class="panel"><h3><span class="ic">📔</span> Trip Diary — '+esc(dest.name)+'</h3>'
    +'<form class="diary-form" id="diaryForm"><div class="two">'
    +'<label>Date<input type="date" id="diaryDate" value="'+today+'" required></label>'
    +'<label>Your rating<span class="star-row" id="diaryStars" role="group" aria-label="Rate this day">'
    +[1,2,3,4,5].map(function(n){
        return '<button type="button" data-star="'+n+'" class="'+(n<=diaryRating?"on":"")+'" aria-label="'+n+' star'+(n>1?"s":"")+'">★</button>';
      }).join("")+'</span></label></div>'
    +'<label>What happened today?<textarea id="diaryNote" maxlength="600" placeholder="Best moment, food you loved, something to remember…"></textarea></label>'
    +'<button type="submit" class="add-btn">Add diary entry</button></form>'
    +'<div class="diary-list" id="diaryList"></div>'
    +'<p class="estimate-note">Entries stay for this session.</p></div>';
}
function renderDiary(dest){
  var box=document.getElementById("diaryList");
  if(!box) return;
  var list=(diaryEntries[dest.name]||[]).slice().sort(function(a,b){
    return b.date.localeCompare(a.date)||b.id-a.id;
  });
  if(!list.length){ box.innerHTML='<p class="pack-empty">No entries yet. Add your first memory above.</p>'; return; }
  box.innerHTML=list.map(function(en){
    var d=new Date(en.date+"T00:00:00");
    var label=isNaN(d)?en.date:d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
    return '<div class="diary-entry"><div class="dtop"><span class="ddate">'+esc(label)+'</span>'
      +'<span class="dstars" aria-label="'+en.rating+' out of 5 stars">'
      +"★".repeat(en.rating)+"☆".repeat(5-en.rating)+'</span>'
      +'<button type="button" class="del" data-diary-delete="'+en.id+'">Delete</button></div>'
      +'<p>'+esc(en.note)+'</p></div>';
  }).join("");
}
function bindSafetyExtras(dest, weather, forecast){
  var shareBtn=document.getElementById("shareLocBtn");
  if(shareBtn) shareBtn.addEventListener("click",function(){
    var status=document.getElementById("shareLocStatus");
    var preview=document.getElementById("shareLocPreview");
    function deliver(lat,lon,note){
      var msg="Hi! I am travelling in "+dest.name+", "+dest.state+". "
        +(note||"My current location: ")
        +lat.toFixed(5)+", "+lon.toFixed(5)
        +" — https://www.google.com/maps?q="+lat.toFixed(5)+","+lon.toFixed(5)
        +" (Shared from Travel Explorer)";
      if(preview) preview.innerHTML='<textarea readonly aria-label="Location share message">'+esc(msg)+'</textarea>';
      function done(ok){ if(status) status.textContent=ok?"Message copied — paste it anywhere to share.":"Copy the message above to share it."; }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(msg).then(function(){done(true);}).catch(function(){fallbackCopy(msg,done);});
      } else fallbackCopy(msg,done);
    }
    if(!navigator.geolocation){
      deliver(dest.lat,dest.lon,"Destination location: ");
      if(status) status.textContent="Location is not supported here — destination coordinates copied instead.";
      return;
    }
    shareBtn.disabled=true; shareBtn.textContent="Locating…";
    navigator.geolocation.getCurrentPosition(function(pos){
      shareBtn.disabled=false; shareBtn.textContent="Copy location message";
      deliver(pos.coords.latitude,pos.coords.longitude);
    },function(){
      shareBtn.disabled=false; shareBtn.textContent="Copy location message";
      deliver(dest.lat,dest.lon,"Destination location: ");
      if(status) status.textContent="Location permission denied — destination coordinates copied instead.";
    },{timeout:10000,maximumAge:60000});
  });

  var dl=document.getElementById("downloadCardBtn");
  if(dl) dl.addEventListener("click",function(){
    var text=tripCardText(dest,weather,forecast);
    var blob=new Blob([text],{type:"text/plain;charset=utf-8"});
    var url=URL.createObjectURL(blob);
    var a=document.createElement("a");
    a.href=url; a.download="travel-explorer-"+dest.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-trip-card.txt";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){URL.revokeObjectURL(url);},2000);
    var st=document.getElementById("cardStatus");
    if(st) st.textContent="Trip card downloaded — it works offline.";
  });
  var cp=document.getElementById("copyCardBtn");
  if(cp) cp.addEventListener("click",function(){
    var text=tripCardText(dest,weather,forecast);
    var st=document.getElementById("cardStatus");
    function done(ok){ if(st) st.textContent=ok?"Trip card copied.":"Copy failed — use Download instead."; }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){done(true);}).catch(function(){fallbackCopy(text,done);});
    } else fallbackCopy(text,done);
  });

  var stars=document.getElementById("diaryStars");
  if(stars) stars.addEventListener("click",function(e){
    var btn=e.target.closest("[data-star]"); if(!btn) return;
    diaryRating=+btn.getAttribute("data-star");
    Array.prototype.forEach.call(stars.querySelectorAll("[data-star]"),function(x){
      x.classList.toggle("on",+x.getAttribute("data-star")<=diaryRating);
    });
  });
  var form=document.getElementById("diaryForm");
  if(form) form.addEventListener("submit",function(e){
    e.preventDefault();
    var date=document.getElementById("diaryDate").value;
    var note=document.getElementById("diaryNote").value.trim();
    if(!date){ showToast("Pick a date first."); return; }
    if(!note){ showToast("Write a line about your day first."); document.getElementById("diaryNote").focus(); return; }
    if(!diaryEntries[dest.name]) diaryEntries[dest.name]=[];
    diaryEntries[dest.name].push({id:++diarySeq,date:date,note:note,rating:diaryRating});
    document.getElementById("diaryNote").value="";
    renderDiary(dest);
    showToast("Diary entry added.");
  });
  var listBox=document.getElementById("diaryList");
  if(listBox) listBox.addEventListener("click",function(e){
    var del=e.target.closest("[data-diary-delete]"); if(!del) return;
    var id=+del.getAttribute("data-diary-delete");
    diaryEntries[dest.name]=(diaryEntries[dest.name]||[]).filter(function(en){return en.id!==id;});
    renderDiary(dest);
  });
  renderDiary(dest);
}


/* ---- Trip Toolkit: crowd, gems, modes, work, carbon, road, adventure, nightlife, pets, guide, nearby, countdown, reviews, outfit ---- */
var GEMS = {
"Indore":[["Chhatri Bagh","Quiet Holkar cenotaphs by the river"],["Pipliyapala Lake","Sunset boating away from city rush"],["Ralamandal Sanctuary","Short forest trail on the city edge"]],
"Delhi":[["Agrasen ki Baoli","Stepwell hidden off Hailey Road"],["Lodhi Gardens tombs","Morning calm near India Gate crowds"],["Mehrauli Archaeological Park","Ruins beside the Qutub complex"]],
"Mumbai":[["Banganga Tank","Ancient temple tank in Walkeshwar"],["Sewri Flamingos","Winter flamingo mudflats"],["Khaki heritage lanes, Fort","Colonial details most people walk past"]],
"Jaipur":[["Panna Meena ka Kund","Geometric stepwell near Amber"],["Sisodia Rani Garden","Terraced gardens east of the city"],["Anokhi Museum","Block-print craft in a haveli"]],
"Goa":[["Divar Island","Ferry ride, old Goan village life"],["Cola Beach","Lagoon meets the sea, South Goa"],["Sahakari Spice Farm","Spice tour with a local lunch"]],
"Manali":[["Jana Waterfall","Village waterfall past Naggar"],["Sajla Waterfall","Short walk from the main road"],["Naggar Castle","Heritage stay town, 20 km away"]],
"Varanasi":[["Ramnagar Fort","Across the river, museum and views"],["Kedar Ghat lanes","Old neighbourhood away from main ghats"],["Bharat Kala Bhavan","Art museum inside BHU campus"]],
"Bengaluru":[["Bangalore Fort & Tipu's Palace","Old-city history in a small pocket"],["Ulsoor Lake at dawn","Boats and morning walkers"],["Malleswaram market lanes","Old Bengaluru shopping streets"]],
"Hyderabad":[["Paigah Tombs","Intricate stucco tombs in Santoshnagar"],["Qutb Shahi Tombs","Garden tombs near Golconda"],["Shilparamam","Craft village in Madhapur"]],
"Chennai":[["Theosophical Society gardens","Green calm in Adyar"],["DakshinaChitra","Heritage village on ECR"],["Broken Bridge, Besant Nagar","Sunset point locals love"]],
"Kolkata":[["Marble Palace","Mansion-museum in north Kolkata"],["South Park Street Cemetery","Atmospheric colonial tombs"],["Prinsep Ghat","Riverfront columns at sunset"]],
"Udaipur":[["Ahar Cenotaphs","Quiet royal memorials"],["Bagore Ki Haveli dance show","Evening folk performance by the lake"],["Sajjangarh biological park","Nature walk below the palace"]],
"Rishikesh":[["Kunjapuri Temple sunrise","Hilltop temple, 25 km drive"],["Neer Garh Waterfall","Forest falls near Tapovan"],["Phool Chatti","Quieter river stretch upstream"]],
"Agra":[["Mehtab Bagh","Taj view without Taj crowds"],["Ram Bagh","Mughal garden by the Yamuna"],["Kinari Bazaar lanes","Old-city shopping streets"]],
"Pune":[["Pataleshwar Cave Temple","Rock-cut temple on JM Road"],["Okayama Friendship Garden","Japanese-style garden, quiet mornings"],["Khadakwasla Lake","Sunset drive from the city"]]
};
var WORKATION = {
"Indore":["Vijay Nagar and Palasia cafés; growing coworking options","Good 4G/5G and fibre in most areas"],
"Delhi":["Hauz Khas, Connaught Place, Saket coworking","Excellent connectivity; pick stays near metro"],
"Mumbai":["Bandra, Andheri, Powai coworking hubs","Fast fibre; café work common, costs higher"],
"Jaipur":["C-Scheme and Malviya Nagar cafés/coworking","Reliable 4G/5G; many heritage stays offer Wi-Fi"],
"Goa":["Assagao, Anjuna, Panjim café-work scene","Fibre in towns; beach Wi-Fi can be patchy"],
"Manali":["Old Manali and Mall Road cafés","4G works; power cuts possible in snow"],
"Varanasi":["Assi Ghat and Lanka cafés","Decent 4G; quieter work spots near BHU"],
"Bengaluru":["Indiranagar, Koramangala, HSR coworking","Excellent fibre and café culture"],
"Hyderabad":["Hitech City, Banjara Hills, Jubilee Hills","Excellent connectivity, many coworking spaces"],
"Chennai":["Anna Nagar, Nungambakkam, OMR coworking","Strong fibre; café work common"],
"Kolkata":["Park Street and Salt Lake coworking","Good connectivity, lower costs"],
"Udaipur":["Old City rooftop cafés, Fateh Sagar side","Decent 4G; confirm Wi-Fi speed at stay"],
"Rishikesh":["Tapovan cafés and yoga-town coworking","4G fine; many stays market to remote workers"],
"Agra":["Sanjay Place and Fatehabad Road hotels","Decent connectivity; fewer coworking options"],
"Pune":["Koregaon Park, Baner, Hinjewadi coworking","Excellent fibre and café scene"]
};
var ADVENTURE = {
"Indore":[["Ralamandal nature trail",1,"Free–₹100"],["Patalpani waterfall trip (monsoon)",2,"₹300–600 transport"]],
"Delhi":[["Heritage cycling tour",2,"₹800–1,500"],["Rock climbing (indoor walls)",3,"₹500–1,000"]],
"Mumbai":[["Elephanta ferry + caves",1,"₹300–600"],["Matheran day trek",2,"₹800–1,500"]],
"Jaipur":[["Nahargarh sunrise trek",2,"Free–₹200"],["Hot-air balloon (seasonal)",2,"₹9,000–12,000"]],
"Goa":[["Scuba diving, Grande Island",3,"₹3,500–5,500"],["Kayaking, Palolem backwaters",2,"₹800–1,500"],["Parasailing, Baga",2,"₹1,200–2,000"]],
"Manali":[["Paragliding, Solang",3,"₹2,500–4,000"],["River rafting, Beas",3,"₹1,000–2,000"],["Snow activities, Solang/Sissu",2,"₹500–2,000"]],
"Varanasi":[["Sunrise boat ride",1,"₹300–800 per boat"],["Heritage walk, old lanes",1,"₹500–1,000"]],
"Bengaluru":[["Nandi Hills sunrise cycle",3,"₹1,000–2,000"],["Indoor climbing",3,"₹500–900"]],
"Hyderabad":[["Golconda fort climb",2,"Entry ~₹50"],["Kayaking, Hussain Sagar side lakes",2,"₹500–1,000"]],
"Chennai":[["Surfing lesson, Kovalam",3,"₹1,500–2,500"],["Mahabalipuram cycling",2,"₹600–1,200"]],
"Kolkata":[["Hooghly river cruise",1,"₹300–800"],["Heritage tram + walk tour",1,"₹500–1,000"]],
"Udaipur":[["Lake Pichola boat ride",1,"₹400–800"],["Monsoon palace trek",2,"Entry ~₹100"]],
"Rishikesh":[["White-water rafting, Shivpuri",4,"₹1,200–2,500"],["Bungee jumping, Mohan Chatti",5,"₹3,500–5,000"],["Cliff jumping (with rafting)",3,"Included in rafting"]],
"Agra":[["Taj nature walk",1,"₹100–300"],["Yamuna boat view of Taj",1,"₹300–600"]],
"Pune":[["Sinhagad fort trek",3,"Free; transport extra"],["Rajmachi / Lonavala treks",3,"₹800–1,500"],["Paragliding, Kamshet",3,"₹3,000–4,500"]]
};
var NIGHTLIFE = {
"Indore":["Sarafa night market, 56 Dukan, Vijay Nagar","Food stalls run past midnight; bars close around 11 PM–12 AM","Vijay Nagar and Palasia are the lively, well-lit areas"],
"Delhi":["Connaught Place, Hauz Khas Village, Khan Market","Most venues close by 1 AM","CP and Khan Market are busy and well-lit late"],
"Mumbai":["Bandra, Lower Parel, Colaba","Venues often run to 1:30 AM","Bandra and Marine Drive stay lively and safe-feeling"],
"Jaipur":["MI Road, C-Scheme, old-city bazaars","Markets wind down by 10–11 PM","MI Road is the central, well-lit stretch"],
"Goa":["Baga–Tito's Lane, Anjuna, Palolem beach shacks","Shacks run late in season; check local rules","Stay on lit beach stretches; arrange your ride back"],
"Manali":["Mall Road, Old Manali cafés","Cafés close around 10–11 PM","Mall Road is the main lit area at night"],
"Varanasi":["Dashashwamedh Ghat aarti, Assi Ghat cafés","City winds down early, by 10–11 PM","Ghats are busy at aarti; lanes get quiet later"],
"Bengaluru":["Indiranagar, Koramangala, MG Road","Pubs close around 1 AM","Indiranagar and Church Street are well-lit hubs"],
"Hyderabad":["Banjara Hills, Jubilee Hills, Necklace Road","Venues close around midnight–1 AM","Banjara/Jubilee Hills are the main late areas"],
"Chennai":["Nungambakkam, Anna Nagar, Marina evenings","Most places close by 11 PM–12 AM","Marina and Besant Nagar are busy in the evening"],
"Kolkata":["Park Street, New Market, Salt Lake","Park Street runs late, often to 1 AM","Park Street is the classic safe night hub"],
"Udaipur":["Lake Pichola rooftops, Fateh Sagar stalls","Rooftops close around 11 PM","Old-city lake side stays lively till dinner ends"],
"Rishikesh":["Triveni Ghat aarti, Tapovan cafés","Alcohol-free town; cafés close by 10 PM","Ghats and Tapovan are calm and family-friendly"],
"Agra":["Sadar Bazaar food lanes, Taj Ganj cafés","Markets wind down by 10–11 PM","Sadar Bazaar is the busy evening area"],
"Pune":["Koregaon Park, FC Road, Baner","Venues close around 1 AM","Koregaon Park and FC Road are well-lit hubs"]
};
var PET_INFO = {
"Indore":["Vijay Nagar and Palasia stays; some cafés allow pets outdoors","Confirm pet policy before booking; leash in public areas"],
"Delhi":["Hauz Khas and Shahpur Jat pet cafés; Lodi Gardens surroundings","Pets usually not allowed inside monuments and metro"],
"Mumbai":["Bandra and Juhu pet cafés; Carter Road promenade","Beach rules vary; keep pets leashed and clean up"],
"Jaipur":["C-Scheme cafés with outdoor seating; some heritage stays","Forts and palaces generally do not allow pets"],
"Goa":["Beach shacks and stays in Assagao, Palolem often welcome pets","Keep pets off crowded swimming zones; watch strays"],
"Manali":["Old Manali cafés and homestays are pet-friendly","Cold nights — carry a warm layer for your pet"],
"Varanasi":["Assi Ghat side stays; ghats are crowded","Keep pets away from temple lanes and aarti crowds"],
"Bengaluru":["Indiranagar and Koramangala pet cafés; Cubbon Park mornings","Parks have pet timings; leash required"],
"Hyderabad":["Jubilee Hills pet cafés; Necklace Road walks","Confirm stay policy; summer heat needs shade and water"],
"Chennai":["Besant Nagar and ECR stays; Elliot's Beach mornings","Avoid midday heat on paws; beach rules vary"],
"Kolkata":["Salt Lake and Park Street cafés with outdoor seating","Trams and metro do not allow pets"],
"Udaipur":["Lake-side cafés with outdoor seating; some heritage stays","Palaces and boat rides usually do not allow pets"],
"Rishikesh":["Tapovan cafés and stays often welcome pets","Keep pets leashed near ghats and rafting points"],
"Agra":["Fatehabad Road hotels; some allow small pets","Taj Mahal complex does not allow pets"],
"Pune":["Koregaon Park and Baner pet cafés","Hill forts: carry water and watch the heat"]
};
var SOLO_INFO = {
"Indore":["Vijay Nagar hostels and budget hotels","Sarafa night market, 56 Dukan food walk"],
"Delhi":["Paharganj and Hauz Khas hostels","Connaught Place, Dilli Haat, heritage walks"],
"Mumbai":["Bandra and Colaba hostels","Marine Drive sunset, Kala Ghoda cafés"],
"Jaipur":["Old-city and MI Road hostels","Masala Chowk, bazaar walks, rooftop cafés"],
"Goa":["Anjuna, Vagator, Palolem hostels","Beach shacks, Fontainhas cafés, night markets"],
"Manali":["Old Manali hostels and cafés","Mall Road, café hopping, group day trips"],
"Varanasi":["Assi Ghat hostels","Sunrise boat, ghat walk, café evenings"],
"Bengaluru":["Indiranagar and Koramangala hostels","Church Street, Cubbon Park Sundays"],
"Hyderabad":["Banjara Hills hostels","Necklace Road evenings, Old City food walk"],
"Chennai":["Nungambakkam and Anna Nagar hostels","Marina sunrise, Mylapore filter coffee"],
"Kolkata":["Park Street and Sudder Street hostels","College Street, tram rides, Park Street evenings"],
"Udaipur":["Lal Ghat hostels and rooftop cafés","Lake Pichola sunset, old-city lanes"],
"Rishikesh":["Tapovan hostels and yoga stays","Ganga aarti, café evenings, rafting groups"],
"Agra":["Taj Ganj hostels","Taj sunrise, Sadar Bazaar chaat walk"],
"Pune":["FC Road and Koregaon Park hostels","Sinhagad group treks, café evenings"]
};
var COUPLE_INFO = {
"Indore":["Sarafa night walk, Pipliyapala Lake sunset","Palasia and Vijay Nagar hotels"],
"Delhi":["Lodhi Gardens, Humayun's Tomb, India Gate at dusk","Connaught Place and Hauz Khas stays"],
"Mumbai":["Marine Drive sunset, Bandra Bandstand, sea-link drive","Bandra and Colaba stays"],
"Jaipur":["Nahargarh sunset, Jal Mahal, heritage rooftop dinner","Old-city heritage stays"],
"Goa":["Palolem sunset, Fontainhas lanes, Chapora Fort","South Goa beach stays; Assagao villas"],
"Manali":["Old Manali cafés, Beas riverside, snow viewpoints","Old Manali and riverside cottages"],
"Varanasi":["Sunrise boat ride, Assi Ghat mornings","Assi Ghat and river-view stays"],
"Bengaluru":["Cubbon Park mornings, Nandi Hills sunrise","Indiranagar and MG Road stays"],
"Hyderabad":["Necklace Road sunset, Golconda at dusk","Banjara Hills stays"],
"Chennai":["Marina sunrise, Mahabalipuram day trip","ECR beach resorts"],
"Kolkata":["Prinsep Ghat sunset, Victoria Memorial, tram ride","Park Street stays"],
"Udaipur":["Lake Pichola sunset boat, rooftop dinner","Lake-view old-city stays"],
"Rishikesh":["Ganga aarti, riverside cafés, Kunjapuri sunrise","Tapovan riverside stays"],
"Agra":["Taj at sunrise, Mehtab Bagh at sunset","Taj-view stays in Taj Ganj"],
"Pune":["Parvati Hill sunset, Koregaon Park cafés","Koregaon Park stays"]
};
var CROWD_WEEKEND = {"Indore":3,"Delhi":4,"Mumbai":4,"Jaipur":4,"Goa":5,"Manali":5,"Varanasi":4,"Bengaluru":3,"Hyderabad":3,"Chennai":3,"Kolkata":4,"Udaipur":4,"Rishikesh":5,"Agra":5,"Pune":3};
var DEMO_REVIEWS = [
 ["Ananya R.",5,"Went in the best season and it lived up to it. Start early in the morning to beat crowds."],
 ["Rohit K.",4,"Food was the highlight. Book stays near the centre — saves a lot of travel time."],
 ["Sana M.",4,"Beautiful place, but weekends get busy. Weekdays felt much calmer."]
];

var toolkitTab="today", reviewRating=5, userReviews={}, reviewSeq=0;
var roadInputs={mileage:15,price:105,people:2};
var countdownDates={};
var PREP_TIPS=["Book stays near the centre — location saves hours.","Check train/flight prices today; they only go up.",
 "Download offline maps for the area.","Pack medicines, chargers, and one spare outfit in hand baggage.",
 "Note emergency numbers: 112 works across India.","Carry some cash for small stalls and autos.",
 "Check the weather again and adjust your packing list.","Tell family your plan and hotel details."];

function outfitFor(temp, code){
  if(temp==null) return "Check the forecast before packing your day outfit.";
  var rain=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95;
  var base = temp>=34?"Light cotton clothes, cap, sunscreen, and sunglasses."
    :temp>=28?"Breathable T-shirt or kurta, comfortable shoes, sunscreen."
    :temp>=21?"Light layers — T-shirt with a thin jacket for evening."
    :temp>=14?"Sweater or light jacket, full pants, closed shoes."
    :temp>=7?"Warm jacket, thermals, and a cap for mornings."
    :"Heavy jacket, thermals, gloves, woollen cap, and warm socks.";
  if(rain) base+=" Carry an umbrella or raincoat and quick-dry clothes.";
  if(code>=71&&code<=86) base+=" Snow grip shoes and waterproof outer layer.";
  return base;
}
function meterHtml(level,label){
  var dots=""; for(var i=1;i<=5;i++) dots+='<i class="'+(i<=level?"on":"")+'"></i>';
  return '<span class="meter" role="img" aria-label="'+esc(label)+': '+level+' of 5">'+dots+'</span>';
}
function crowdHtml(dest){
  var months=metaFor(dest).months||[];
  var now=new Date().getMonth()+1;
  var names=["J","F","M","A","M","J","J","A","S","O","N","D"];
  var bars=names.map(function(n,i){
    var m=i+1, busy=months.indexOf(m)>-1;
    var shoulder=!busy&&(months.indexOf(m===1?12:m-1)>-1||months.indexOf(m===12?1:m+1)>-1);
    var h=busy?100:shoulder?58:30;
    return '<div class="'+(m===now?"now":"")+'"><div class="bar"><span style="height:'+h+'%"></span></div><small>'+n+'</small></div>';
  }).join("");
  var wk=CROWD_WEEKEND[dest.name]||3;
  return '<h4 class="subhead">👥 Crowd meter</h4>'
    +'<div class="crowd-months" aria-label="Busy months chart">'+bars+'</div>'
    +'<p class="weather-note">Tall bars = peak season ('+esc(dest.best)+'). Outlined bar = this month. '
    +'Weekend crowd: </p><div style="display:flex;gap:12px;align-items:center;margin-top:6px">'
    +meterHtml(wk,"Weekend crowd")+'<b>'+["","Quiet","Calm","Moderate","Busy","Very busy"][wk]+'</b></div>'
    +'<p class="weather-note" style="margin-top:8px">Tip: visit famous spots on weekday mornings.</p>';
}
function gemsHtml(dest){
  var gems=GEMS[dest.name]||[["Old town lanes","Walk beyond the main market"],["Local viewpoint","Ask residents for their sunset spot"]];
  return '<h4 class="subhead">💎 Hidden gems</h4><ul class="spot-list">'
    +gems.map(function(g){return '<li><span><b>'+esc(g[0])+'</b><span>'+esc(g[1])+'</span></span></li>';}).join("")
    +'</ul>';
}
function nearbyHtml(dest){
  var near=DESTINATIONS.filter(function(d){return d.name!==dest.name;})
    .map(function(d){return {d:d,km:distanceBetween(dest,d)};})
    .sort(function(a,b){return a.km-b.km;});
  var within=near.filter(function(x){return x.km<=300;});
  var list=(within.length?within:near.slice(0,3));
  return '<h4 class="subhead">🧭 Nearby trips '+(within.length?"(within ~300 km)":"(nearest featured places)")+'</h4>'
    +'<div class="nearby-grid">'+list.map(function(x){
        return '<button type="button" class="nearby-card" data-nearby="'+esc(x.d.name)+'">'
          +'<img src="'+x.d.img+'" alt="'+esc(x.d.name)+'"><span class="nb"><b>'+esc(x.d.name)+'</b>'
          +'<span>'+esc(x.d.state)+' · ~'+x.km.toLocaleString("en-IN")+' km</span></span></button>';
      }).join("")+'</div>';
}
function modesHtml(dest){
  var solo=SOLO_INFO[dest.name]||["Hostels near the main market","Main market and popular cafés"];
  var couple=COUPLE_INFO[dest.name]||["Sunset viewpoint and old-town walk","Stays near the centre"];
  var content="";
  if(tripMode==="family"){
    content='<div class="food-rows">'
      +'<div class="frow"><b>Pace</b><span>One main sight per half-day, rest break after lunch. The 2-day itinerary above is now set to family pace.</span></div>'
      +'<div class="frow"><b>Walking</b><span>Keep walks short; use autos/cabs between sights. Carry water, snacks, and medicines.</span></div>'
      +'<div class="frow"><b>Medical</b><span>Stay near the centre for quick hospital access. Emergency: 112 · Ambulance: 108.</span></div>'
      +'<div class="frow"><b>Stay</b><span>Ground-floor or lift access for seniors; family rooms near food streets.</span></div></div>'
      +'<a class="maps-link" href="'+mapsSearchUrl("hospital near "+dest.name)+'" target="_blank" rel="noopener">🏥 Hospitals near '+esc(dest.name)+' →</a>';
  } else if(tripMode==="solo"){
    content='<div class="food-rows">'
      +'<div class="frow"><b>Stay</b><span>Hostels: '+esc(solo[0])+'.</span></div>'
      +'<div class="frow"><b>Meet people</b><span>'+esc(solo[1])+'. Group tours and hostel common areas work best.</span></div>'
      +'<div class="frow"><b>Safety</b><span>Share your plan with family, keep your own ride back, meet new people in public places.</span></div></div>';
  } else if(tripMode==="couple"){
    content='<div class="food-rows">'
      +'<div class="frow"><b>Romantic spots</b><span>'+esc(couple[0])+'.</span></div>'
      +'<div class="frow"><b>Sunset</b><span>'+esc((PHOTO_SPOTS[dest.name]||[]).filter(function(sp){return /sunset/i.test(sp[2]);}).map(function(sp){return sp[0];}).join(", ")||"The best-known viewpoint")+'.</span></div>'
      +'<div class="frow"><b>Stay areas</b><span>'+esc(couple[1])+'.</span></div></div>';
  } else {
    content='<p class="weather-note">Pick a mode to tailor tips and pacing for your trip.</p>';
  }
  return '<div class="mode-seg" role="group" aria-label="Trip mode">'
    +[["family","👨‍👩‍👧 Family"],["solo","🎒 Solo"],["couple","💑 Couple"],["none","Standard"]].map(function(m){
        return '<button type="button" data-trip-mode="'+m[0]+'" class="'+(tripMode===m[0]?"active":"")+'" aria-pressed="'+(tripMode===m[0])+'">'+m[1]+'</button>';
      }).join("")+'</div><div id="modeContent">'+content+'</div>';
}
function carbonHtml(dest){
  var km=distanceFromOrigin(dest);
  if(km==null) return '<h4 class="subhead">🌱 Carbon footprint</h4><p class="weather-note">Set your starting city in “How to Reach &amp; Stay” to estimate trip emissions.</p>';
  if(km===0) return '<h4 class="subhead">🌱 Carbon footprint</h4><p class="weather-note">You are already in '+esc(dest.name)+' — no travel emissions.</p>';
  var modes=[["🚆 Train",0.035],["🚌 Bus",0.06],["🚗 Car (shared)",0.09],["✈️ Flight",0.18]];
  var rows=modes.map(function(m){
    var kg=km*m[1];
    return {label:m[0],kg:kg};
  });
  var max=rows[rows.length-1].kg;
  return '<h4 class="subhead">🌱 Carbon footprint — '+esc(originPlace.name)+' → '+esc(dest.name)+' (~'+km.toLocaleString("en-IN")+' km, one way, per person)</h4>'
    +'<div class="carbon-rows">'+rows.map(function(r){
        return '<div class="carbon-row"><span>'+r.label+'</span><span class="cbar"><span style="width:'+Math.max(4,Math.round(r.kg/max*100))+'%"></span></span><b>~'+Math.round(r.kg)+' kg CO₂</b></div>';
      }).join("")+'</div>'
    +'<p class="weather-note" style="margin-top:8px">Rough estimate using typical per-passenger emission factors.</p>';
}
function roadHtml(dest){
  var km=distanceFromOrigin(dest);
  var head='<h4 class="subhead">🚗 Road trip planner</h4>';
  if(km==null) return head+'<p class="weather-note">Set your starting city in “How to Reach &amp; Stay” to plan the drive.</p>';
  if(km===0) return head+'<p class="weather-note">You are already in '+esc(dest.name)+'.</p>';
  var litres=km/Math.max(5,roadInputs.mileage);
  var fuel=litres*roadInputs.price;
  var toll=Math.round(km*1.2/10)*10;
  var halts=Math.max(0,Math.floor((km/55)/3));
  var haltText=halts===0?"One short break midway is enough."
    :"Plan about "+halts+" halt"+(halts>1?"s":"")+", roughly every 3 hours (~"+Math.round(km/(halts+1))+" km apart). Pick busy highway dhabas with parking and clean washrooms.";
  var dir="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(originPlace.name)
    +"&destination="+encodeURIComponent(dest.name)+"%2C"+encodeURIComponent(dest.state)+"&travelmode=driving";
  return head
    +'<div class="road-inputs">'
    +'<label>Car mileage (km/litre)<input type="number" id="roadMileage" min="5" max="40" step="0.5" value="'+roadInputs.mileage+'"></label>'
    +'<label>Petrol price (₹/litre, estimate)<input type="number" id="roadPrice" min="50" max="200" step="1" value="'+roadInputs.price+'"></label>'
    +'<label>People sharing<input type="number" id="roadPeople" min="1" max="8" step="1" value="'+roadInputs.people+'"></label>'
    +'</div><div id="roadOut">'
    +'<div class="food-rows">'
    +'<div class="frow"><b>Drive</b><span>'+esc(originPlace.name)+' → '+esc(dest.name)+': ~'+km.toLocaleString("en-IN")+' km · '+fmtTimeRange(km,62,46)+' + breaks</span></div>'
    +'<div class="frow"><b>Fuel</b><span>~'+litres.toFixed(1)+' litres · '+inr(round100(fuel))+' one way · '+inr(round100(fuel/Math.max(1,roadInputs.people)))+' per person</span></div>'
    +'<div class="frow"><b>Tolls</b><span>~'+inr(toll)+' one way (rough estimate; FASTag routes vary)</span></div>'
    +'<div class="frow"><b>Halts</b><span>'+esc(haltText)+'</span></div>'
    +'</div></div>'
    +'<a class="maps-link" href="'+dir+'" target="_blank" rel="noopener">🗺️ Driving directions on Google Maps →</a>';
}
function adventureHtml(dest){
  var acts=ADVENTURE[dest.name]||[["Guided heritage walk",1,"₹500–1,000"],["Local day trek",2,"₹800–1,500"]];
  return '<h4 class="subhead">🧗 Adventure meter</h4><ul class="spot-list">'
    +acts.map(function(a){
        return '<li><span><b>'+esc(a[0])+'</b><span>Difficulty '+a[1]+'/5 · approx '+esc(a[2])+' per person</span></span>'
          +meterHtml(a[1],"Difficulty")+'</li>';
      }).join("")+'</ul>'
    +'<p class="weather-note">Costs are estimates. Use certified operators and check weather first.</p>';
}
function nightlifeHtml(dest){
  var n=NIGHTLIFE[dest.name]||["Main market and café streets","Most places close by 11 PM","Central, well-lit areas"];
  return '<h4 class="subhead">🌙 Nightlife guide</h4><div class="food-rows">'
    +'<div class="frow"><b>Late areas</b><span>'+esc(n[0])+'</span></div>'
    +'<div class="frow"><b>Timings</b><span>'+esc(n[1])+'</span></div>'
    +'<div class="frow"><b>Safe areas</b><span>'+esc(n[2])+'</span></div></div>';
}
function petGuideHtml(dest){
  var pet=PET_INFO[dest.name]||["Stays near the centre; confirm pet policy","Leash in public; carry vaccination record"];
  var tier=metaFor(dest).tier;
  return '<h4 class="subhead">🐾 Pet-friendly</h4><div class="food-rows">'
    +'<div class="frow"><b>Areas &amp; stays</b><span>'+esc(pet[0])+'</span></div>'
    +'<div class="frow"><b>Rules</b><span>'+esc(pet[1])+'. Carry vaccination records and clean up after your pet.</span></div></div>'
    +'<h4 class="subhead">🧑‍🤝‍🧑 Local guide <span class="demo-badge">SAMPLE</span></h4><div class="food-rows">'
    +'<div class="frow"><b>Approx charges</b><span>Half day '+inr(round100(800*tier))+'–'+inr(round100(1500*tier))+' · Full day '+inr(round100(1500*tier))+'–'+inr(round100(3000*tier))+' (estimate)</span></div>'
    +'<div class="frow"><b>Where to hire</b><span>State tourism office, licensed guides at monument entrances, or your hotel desk. Agree price and route before starting.</span></div></div>'
    +'<a class="maps-link" href="'+mapsSearchUrl("tourist guide near "+dest.name)+'" target="_blank" rel="noopener">Find guides near '+esc(dest.name)+' on Google Maps →</a>'
    +'<p class="weather-note">No booking here — hire and pay the guide directly.</p>';
}
function countdownHtml(dest){
  var val=countdownDates[dest.name]||"";
  var out="";
  if(val){
    var target=new Date(val+"T00:00:00"), today=new Date(); today.setHours(0,0,0,0);
    var days=Math.round((target-today)/86400000);
    if(days>0) out='<p class="countdown-big">'+days+' day'+(days===1?"":"s")+' to '+esc(dest.name)+' 🎒</p>'
      +'<p class="weather-note">Prep tip: '+esc(PREP_TIPS[days%PREP_TIPS.length])+'</p>';
    else if(days===0) out='<p class="countdown-big">Today is the day — have a great trip! 🎉</p>';
    else out='<p class="countdown-big">That date has passed.</p><p class="weather-note">Pick a future date to restart the countdown.</p>';
  }
  return '<h4 class="subhead">⏳ Trip countdown</h4>'
    +'<div class="countdown-row"><label>Travel date<input type="date" id="countdownDate" value="'+esc(val)+'"></label></div>'
    +'<div id="countdownOut">'+out+'</div>';
}
function reviewsHtml(dest){
  var mine=userReviews[dest.name]||[];
  var all=mine.map(function(r){return {name:r.name,rating:r.rating,text:r.text,mine:true};})
    .concat(DEMO_REVIEWS.map(function(r){return {name:r[0],rating:r[1],text:r[2],mine:false};}));
  var avg=all.reduce(function(a,r){return a+r.rating;},0)/all.length;
  return '<h4 class="subhead">⭐ Traveller reviews</h4>'
    +'<p style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span class="review-avg">'+avg.toFixed(1)+'</span>'
    +'<span class="dstars" style="color:#f59e0b;letter-spacing:2px">'+"★".repeat(Math.round(avg))+"☆".repeat(5-Math.round(avg))+'</span>'
    +'<span class="weather-note">'+all.length+' reviews · sample reviews are labelled Sample</span></p>'
    +'<div class="diary-list" style="margin:14px 0">'+all.map(function(r){
        return '<div class="review-card"><div class="rtop"><b>'+esc(r.name)+'</b>'
          +(r.mine?'<span class="demo-badge">YOUR REVIEW</span>':'<span class="demo-badge">SAMPLE</span>')
          +'<span style="color:#f59e0b;letter-spacing:2px">'+"★".repeat(r.rating)+"☆".repeat(5-r.rating)+'</span></div>'
          +'<p>'+esc(r.text)+'</p></div>';
      }).join("")+'</div>'
    +'<form class="diary-form" id="reviewForm"><div class="two">'
    +'<label>Your name (optional)<input type="text" id="reviewName" maxlength="40" placeholder="e.g. Aman" style="min-height:50px;border:1px solid var(--line);border-radius:13px;background:var(--surface2);color:var(--ink);padding:0 14px;font:inherit;font-weight:600;width:100%"></label>'
    +'<label>Your rating<span class="star-row" id="reviewStars" role="group" aria-label="Rate this destination">'
    +[1,2,3,4,5].map(function(n){return '<button type="button" data-rstar="'+n+'" class="'+(n<=reviewRating?"on":"")+'" aria-label="'+n+' stars">★</button>';}).join("")
    +'</span></label></div>'
    +'<label>Your review<textarea id="reviewText" maxlength="400" placeholder="What did you love? What should others know?"></textarea></label>'
    +'<button type="submit" class="add-btn">Add review</button></form>'
    +'<p class="estimate-note">Your review stays for this session.</p>';
}
function toolkitHtml(dest, weather, forecast){
  var work=WORKATION[dest.name]||["Cafés near the centre; confirm Wi-Fi at your stay","4G/5G in most areas"];
  var tomorrow=(forecast&&forecast.length)?forecast[0]:null;
  var tabs=[["today","👕 Today & Crowd"],["gems","💎 Gems & Nearby"],["modes","👨‍👩‍👧 Trip Modes"],
    ["work","💻 Work, Carbon & Road"],["fun","🧗 Adventure & Night"],
    ["essentials","🧭 Essentials & Safety"],["stay","🏨 Stay & Leave"],["plan","⏳ Countdown & Reviews"]];
  var panes={
    today:liveCrowdHtml(dest)+'<h4 class="subhead">👕 Outfit suggestion</h4><div class="food-rows">'
      +'<div class="frow"><b>Today</b><span>'+esc(weather?outfitFor(weather.temp,weather.code):outfitFor(null,null))+'</span></div>'
      +'<div class="frow"><b>Tomorrow</b><span>'+esc(tomorrow?outfitFor(tomorrow.max,tomorrow.code):"Forecast unavailable — carry one extra layer.")+'</span></div></div>'
      +crowdHtml(dest),
    gems:gemsHtml(dest)+nearbyHtml(dest),
    modes:modesHtml(dest),
    work:'<h4 class="subhead">💻 Workation</h4><div class="food-rows">'
      +'<div class="frow"><b>Best areas</b><span>'+esc(work[0])+'</span></div>'
      +'<div class="frow"><b>Internet</b><span>'+esc(work[1])+'. Test speed before a long stay.</span></div></div>'
      +carbonHtml(dest)+roadHtml(dest),
    fun:adventureHtml(dest)+nightlifeHtml(dest)+petGuideHtml(dest),
    essentials:essentialsHtml(dest),
    stay:hotelCompareHtml(dest)+priceAlertHtml(dest)+leaveHtml(dest),
    plan:countdownHtml(dest)+reviewsHtml(dest)
  };
  return '<div class="panel wide-panel"><h3><span class="ic">🧰</span> Trip Toolkit — '+esc(dest.name)+'</h3>'
    +'<div class="toolkit-tabs" role="group" aria-label="Trip toolkit sections">'
    +tabs.map(function(tb){
        return '<button type="button" data-toolkit-tab="'+tb[0]+'" class="'+(toolkitTab===tb[0]?"active":"")+'" aria-pressed="'+(toolkitTab===tb[0])+'">'+tb[1]+'</button>';
      }).join("")+'</div>'
    +tabs.map(function(tb){
        return '<div class="toolkit-pane" data-toolkit-pane="'+tb[0]+'"'+(toolkitTab===tb[0]?"":" hidden")+'>'+panes[tb[0]]+'</div>';
      }).join("")
    +'</div>';
}
function bindToolkit(dest, weather, forecast){
  var section=document.getElementById("toolkitSection");
  if(!section) return;
  function rerender(){
    section.innerHTML=toolkitHtml(dest,weather,forecast);
    bindToolkit(dest,weather,forecast);
  }
  Array.prototype.forEach.call(section.querySelectorAll("[data-toolkit-tab]"),function(b){
    b.addEventListener("click",function(){
      toolkitTab=b.getAttribute("data-toolkit-tab");
      Array.prototype.forEach.call(section.querySelectorAll("[data-toolkit-tab]"),function(x){
        var on=x===b; x.classList.toggle("active",on); x.setAttribute("aria-pressed",on?"true":"false");
      });
      Array.prototype.forEach.call(section.querySelectorAll("[data-toolkit-pane]"),function(pn){
        pn.hidden=pn.getAttribute("data-toolkit-pane")!==toolkitTab;
      });
    });
  });
  Array.prototype.forEach.call(section.querySelectorAll("[data-trip-mode]"),function(b){
    b.addEventListener("click",function(){
      tripMode=b.getAttribute("data-trip-mode");
      var itinBody=document.getElementById("itinBody");
      if(itinBody){
        var itin=itineraryFor(dest);
        itinBody.innerHTML='<div class="itin">'+itin.map(function(dayLines,di){
          return '<div><h4>'+esc(t("day"))+' '+(di+1)+'</h4><ul>'
            +dayLines.map(function(line){
              var parts=line.split(": ");
              return '<li><b>'+esc(parts[0])+'</b><span>'+esc(parts.slice(1).join(": "))+'</span></li>';
            }).join("")+'</ul></div>';
        }).join("")+'</div>';
      }
      rerender();
      showToast(tripMode==="family"?"Family mode on — itinerary set to an easy pace."
        :tripMode==="solo"?"Solo mode on — hostel and safety tips below."
        :tripMode==="couple"?"Couple mode on — romantic spots below.":"Standard mode.");
    });
  });
  Array.prototype.forEach.call(section.querySelectorAll("[data-nearby]"),function(b){
    b.addEventListener("click",function(){ search(b.getAttribute("data-nearby")); });
  });
  ["roadMileage","roadPrice","roadPeople"].forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.addEventListener("change",function(){
      roadInputs.mileage=Math.min(40,Math.max(5,+document.getElementById("roadMileage").value||15));
      roadInputs.price=Math.min(200,Math.max(50,+document.getElementById("roadPrice").value||105));
      roadInputs.people=Math.min(8,Math.max(1,+document.getElementById("roadPeople").value||2));
      rerender();
    });
  });
  var cd=document.getElementById("countdownDate");
  if(cd) cd.addEventListener("change",function(){
    countdownDates[dest.name]=cd.value;
    rerender();
  });
  var stars=document.getElementById("reviewStars");
  if(stars) stars.addEventListener("click",function(e){
    var btn=e.target.closest("[data-rstar]"); if(!btn) return;
    reviewRating=+btn.getAttribute("data-rstar");
    Array.prototype.forEach.call(stars.querySelectorAll("[data-rstar]"),function(x){
      x.classList.toggle("on",+x.getAttribute("data-rstar")<=reviewRating);
    });
  });
  bindEssentials(dest, rerender);
  bindPriceAlerts(dest, rerender);
  var arBtn=document.getElementById("arBtn");
  if(arBtn) arBtn.addEventListener("click",function(){ openArPreview(dest); });
  var form=document.getElementById("reviewForm");
  if(form) form.addEventListener("submit",function(e){
    e.preventDefault();
    var text=document.getElementById("reviewText").value.trim();
    var name=document.getElementById("reviewName").value.trim()||"You";
    if(!text){ showToast("Write your review first."); document.getElementById("reviewText").focus(); return; }
    if(!userReviews[dest.name]) userReviews[dest.name]=[];
    userReviews[dest.name].unshift({id:++reviewSeq,name:name,rating:reviewRating,text:text});
    awardPoints('review:'+dest.name,'Review written',30);
    rerender();
    showToast("Review added for "+dest.name+".");
  });
}


/* ---- Toolkit set 4: status links, hotel compare, offline map, bargaining, scams, essentials, SIM, dress, passes, leave ---- */
var BARGAIN = {
"Indore":["Namkeen and clothes in old-city markets","10–25%","Compare two stalls; bulk namkeen gets better rates."],
"Delhi":["Chandni Chowk and Janpath street goods","30–50%","Start near half the quoted price and stay polite."],
"Mumbai":["Colaba Causeway and Linking Road fashion","20–40%","Fixed-price shops exist too — check before bargaining."],
"Jaipur":["Bazaar textiles, mojari, handicrafts","25–45%","Bundle items for a better total price."],
"Goa":["Beachwear and souvenirs at beach markets","20–40%","Morning shoppers often get calmer prices."],
"Manali":["Woollens and shawls on Mall Road","15–30%","Check wool quality before negotiating price."],
"Varanasi":["Silk and brassware in old-city lanes","15–30%","For silk, verify quality before discussing price."],
"Bengaluru":["Commercial Street fashion and Chickpet textiles","15–30%","Many stores are fixed-price; street stalls bargain."],
"Hyderabad":["Laad Bazaar bangles and pearls","15–30%","Pearls: certificate first, bargaining second."],
"Chennai":["T. Nagar street shopping","10–25%","Big saree stores are mostly fixed-price."],
"Kolkata":["New Market and Gariahat street goods","25–45%","Walk away once — prices often drop."],
"Udaipur":["Paintings, jewellery, textiles in old city","20–40%","Watch quality closely; handmade work costs more."],
"Rishikesh":["Yoga gear, crystals, clothes in Tapovan","20–40%","Compare three shops; prices vary widely."],
"Agra":["Marble inlay, leather, petha shops","20–40%","Avoid touts near the Taj; buy in Sadar Bazaar."],
"Pune":["Tulsi Baug and Laxmi Road street goods","15–35%","Evening crowds make bargaining harder; go early."]
};
var SCAMS = {
"Indore":["Overpriced auto rides near station — agree fare first","Fake 'best namkeen' touts near Sarafa","QR-code payment tricks at busy stalls"],
"Delhi":["'Hotel closed / road blocked' taxi detours","Fake tourist offices near Connaught Place","Overpriced 'government emporium' detours"],
"Mumbai":["Taxi meter refusals near stations","Fake charity and blessing collectors","Overpriced boat rides — check official counters"],
"Jaipur":["Gemstone export scams — never buy to 'resell abroad'","Commission shops guides insist on","Auto detours to 'best' handicraft stores"],
"Goa":["Scooter damage claims — photograph before renting","Fake police fines — ask for ID and receipt","Water-sports price switches — confirm total first"],
"Manali":["Fake snow-activity packages on the highway","Hotel booking touts at bus stand","Overpriced taxi 'union rates' — compare two quotes"],
"Varanasi":["Boat price switches — fix price and duration first","Fake priests demanding large dakshina","Silk shops with commission touts"],
"Bengaluru":["Airport taxi touts — use official counters/apps","Fake PG/hostel advance-payment listings","Meter refusals — use app cabs"],
"Hyderabad":["Pearl quality switches in bazaar lanes","Auto fare haggling near Charminar","Fake biryani 'famous branch' claims"],
"Chennai":["Auto meter refusals — agree fare or use apps","Temple 'special darshan' touts","Overpriced beach horse rides at Marina"],
"Kolkata":["Taxi refusals and long routes — use apps","Fake charity collectors near New Market","Pandal 'VIP entry' sellers during Puja"],
"Udaipur":["Boat ride price confusion — use official counter","Commission shops in old-city lanes","Fake miniature painting 'antiques'"],
"Rishikesh":["Uncertified rafting operators — check licence","Fake yoga course advance payments","Overpriced taxi quotes — compare at stand"],
"Agra":["'Taj closed today' detour to shops","Fake guides at Taj gates — hire licensed only","Marble inlay quality switches"],
"Pune":["Fake rental advance listings","Auto fare disputes — use meter/apps","Overpriced trek packages — check operator reviews"]
};
var DRESS_CODE = {
"Indore":"Temples: cover shoulders and knees; remove footwear.",
"Delhi":"Temples, gurudwaras, mosques: cover head where asked, shoulders and knees covered.",
"Mumbai":"Siddhivinayak and Haji Ali: modest dress; cover head at Haji Ali.",
"Jaipur":"Temples: cover shoulders and knees; carry a scarf.",
"Goa":"Churches: no sleeveless tops or short shorts inside; keep beachwear for beaches.",
"Manali":"Hadimba and hill temples: modest dress, remove footwear, no leather inside some shrines.",
"Varanasi":"Kashi Vishwanath: modest dress; phones and leather items are restricted inside.",
"Bengaluru":"Temples: cover shoulders and knees; some ask men to remove shirts inside sanctum areas.",
"Hyderabad":"Mecca Masjid and Charminar area: modest dress, cover head in mosque.",
"Chennai":"Temples: traditional or modest dress; some temples restrict shorts and sleeveless wear.",
"Kolkata":"Kalighat and Dakshineswar: modest dress; remove footwear.",
"Udaipur":"Jagdish Temple: cover shoulders and knees.",
"Rishikesh":"Ashrams and temples: modest dress covering shoulders and knees; alcohol-free town.",
"Agra":"Taj Mahal and mosques: modest dress; cover head inside the mosque.",
"Pune":"Dagadusheth and hill temples: modest dress, remove footwear."
};
var TRANSPORT_PASS = {
"Indore":"City bus smart card / daily pass approx ₹50–100 (estimate). Autos and app cabs cover most trips.",
"Delhi":"Delhi Metro smart card: 10% fare discount; 1-day tourist card approx ₹200 + deposit (estimate).",
"Mumbai":"Mumbai local train monthly pass from approx ₹150–500 by route; metro smart cards available (estimate).",
"Jaipur":"Jaipur Metro smart card and city bus passes approx ₹50–100/day (estimate).",
"Goa":"Kadamba bus passes for locals; visitors mostly use rented scooters/cars and app taxis.",
"Manali":"No metro. HRTC buses for local routes approx ₹20–60; taxis for sightseeing.",
"Varanasi":"No metro. E-rickshaws and autos; agree fares before rides.",
"Bengaluru":"Namma Metro smart card; BMTC day pass approx ₹70–100 (estimate).",
"Hyderabad":"Hyderabad Metro smart card; TSRTC day pass approx ₹100–150 (estimate).",
"Chennai":"Chennai Metro smart card; MTC bus day pass approx ₹50–100 (estimate).",
"Kolkata":"Metro smart card; tram rides are cheap and scenic; bus passes approx ₹50–100/day (estimate).",
"Udaipur":"No metro. Autos and app cabs; old city is walkable.",
"Rishikesh":"No metro. Shared jeeps/autos between Tapovan, Laxman Jhula, and Haridwar.",
"Agra":"Agra Metro smart card on open routes; autos for Taj and fort trips.",
"Pune":"Pune Metro smart card; PMPML day pass approx ₹50–80 (estimate)."
};
var SIM_INFO = {
"Indore":"Strong 4G/5G. Jio and Airtel work well across the city.",
"Delhi":"Excellent 5G. Jio and Airtel both strong; metro has coverage on most lines.",
"Mumbai":"Excellent 5G. Jio and Airtel strong; local trains can have patchy signal.",
"Jaipur":"Strong 4G/5G in city. Jio and Airtel recommended.",
"Goa":"Good in towns; beach and village signal varies. Jio/Airtel, carry offline maps.",
"Manali":"4G in town; weaker in valleys and snow. Jio/Airtel, BSNL as backup in hills.",
"Varanasi":"Good 4G/5G. Jio and Airtel work well near ghats and Lanka.",
"Bengaluru":"Excellent 5G. Jio and Airtel both strong.",
"Hyderabad":"Excellent 5G. Jio and Airtel both strong.",
"Chennai":"Strong 4G/5G. Jio and Airtel recommended.",
"Kolkata":"Strong 4G/5G. Jio and Airtel both work well.",
"Udaipur":"Good 4G in city; weaker on lake outskirts. Jio/Airtel.",
"Rishikesh":"Good 4G in Tapovan; weaker upstream. Jio/Airtel; download offline maps.",
"Agra":"Strong 4G/5G. Jio and Airtel both fine.",
"Pune":"Excellent 5G. Jio and Airtel both strong."
};
var leaveDates={};
var offlineSaved={};

function essentialsHtml(dest){
  var bargain=BARGAIN[dest.name]||["Souvenirs and street goods","15–30%","Compare two shops before buying."];
  var scams=SCAMS[dest.name]||["Agree auto/taxi fares before rides","Buy tickets only at official counters","Decline unsolicited 'special' offers"];
  return '<h4 class="subhead">🚆 Train &amp; flight status</h4>'
    +'<div class="status-row"><input type="text" id="pnrInput" maxlength="10" inputmode="numeric" placeholder="PNR number (optional)" aria-label="PNR number">'
    +'<a class="add-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://enquiry.indianrail.gov.in/mntes/" target="_blank" rel="noopener">NTES train enquiry →</a>'
    +'<a class="ghost-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="https://www.irctc.co.in/" target="_blank" rel="noopener">IRCTC →</a></div>'
    +'<div class="status-row"><input type="text" id="flightInput" maxlength="12" placeholder="Flight number, e.g. 6E-2134" aria-label="Flight number">'
    +'<button type="button" class="add-btn" id="flightStatusBtn">Check flight status →</button></div>'
    +'<h4 class="subhead">🗺️ Offline map</h4>'
    +'<p class="weather-note">Save '+esc(dest.name)+' for offline use. In Google Maps: profile photo → Offline maps → Select your own map.</p>'
    +'<div class="card-actions" style="margin-top:12px"><button type="button" class="add-btn" id="offlineMapBtn">'
    +(offlineSaved[dest.name]?"✓ Marked (map not downloaded)":"Mark for offline use")+'</button>'
    +'<a class="ghost-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="'+mapsSearchUrl(dest.name)+'" target="_blank" rel="noopener">Open in Google Maps →</a></div>'
    +'<h4 class="subhead">🏧 Essentials near '+esc(dest.name)+'</h4>'
    +'<div class="link-grid">'
    +[["🏧 ATM","ATM near "],["💊 Pharmacy","pharmacy near "],["🚻 Washroom","public washroom near "],["🏥 Hospital","hospital near "]].map(function(x){
        return '<a href="'+mapsSearchUrl(x[1]+dest.name)+'" target="_blank" rel="noopener">'+x[0]+'</a>';
      }).join("")+'</div>'
    +'<div class="food-rows">'
    +'<div class="frow"><b>SIM / internet</b><span>'+esc(SIM_INFO[dest.name]||"Jio and Airtel are generally reliable; download offline maps for outskirts.")+'</span></div>'
    +'<div class="frow"><b>Dress code</b><span>'+esc(DRESS_CODE[dest.name]||"Religious places: cover shoulders and knees; remove footwear.")+'</span></div>'
    +'<div class="frow"><b>Transport pass</b><span>'+esc(TRANSPORT_PASS[dest.name]||"Local bus day passes are usually the cheapest option; confirm at the depot.")+'</span></div>'
    +'<div class="frow"><b>Bargaining</b><span>'+esc(bargain[0])+' — expect '+esc(bargain[1])+' off asking prices. '+esc(bargain[2])+'</span></div>'
    +'</div>'
    +'<h4 class="subhead">⚠️ Scam alerts</h4><ul class="tips">'
    +scams.map(function(sc){return '<li>'+esc(sc)+'.</li>';}).join("")+'</ul>';
}
function hotelCompareHtml(dest){
  var tier=metaFor(dest).tier;
  var info=reachInfo(dest);
  var rows=[
    ["Budget area","Budget",[700,1500],"Clean room, attached bath"],
    ["Main stay area","Comfort",[1800,3500],"AC, breakfast options, best value"],
    ["Premium / heritage","Premium",[4500,9000],"Pool, views, or heritage property"]
  ];
  return '<h4 class="subhead">🏨 Hotel price compare <span class="demo-badge">ESTIMATE</span></h4>'
    +'<p class="weather-note" style="margin-bottom:12px">Suggested area: '+esc(info.stayArea)+'.</p>'
    +'<table class="hotel-table"><thead><tr><th>Area type</th><th>Tier</th><th>Per night</th><th>Expect</th></tr></thead><tbody>'
    +rows.map(function(r){
        return '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td><b>'
          +inr(round100(r[2][0]*tier))+'–'+inr(round100(r[2][1]*tier))+'</b></td><td>'+esc(r[3])+'</td></tr>';
      }).join("")+'</tbody></table>'
    +'<a class="maps-link" href="'+mapsSearchUrl("hotels near "+dest.name)+'" target="_blank" rel="noopener">Compare real hotels near '+esc(dest.name)+' on Google Maps →</a>'
    +'<p class="weather-note">Estimates only — live prices vary by date and demand.</p>';
}
function leaveHtml(dest){
  var v=leaveDates[dest.name]||{start:"",end:""};
  var out="";
  if(v.start&&v.end){
    var a=new Date(v.start+"T00:00:00"), b=new Date(v.end+"T00:00:00");
    if(b<a){ out='<p class="weather-note" style="margin-top:12px">End date is before start date — swap them.</p>'; }
    else{
      var total=Math.round((b-a)/86400000)+1, weekend=0;
      for(var i=0;i<total;i++){ var d=new Date(a.getTime()+i*86400000); if(d.getDay()===0||d.getDay()===6) weekend++; }
      var leave=total-weekend;
      var joinTip="";
      if(a.getDay()===5) joinTip="Starting Friday joins the weekend nicely.";
      else if(b.getDay()===1) joinTip="Ending Monday stretches the weekend.";
      else if(weekend>0) joinTip="Your dates already include "+weekend+" weekend day"+(weekend===1?"":"s")+".";
      out='<p class="countdown-big">'+leave+' leave day'+(leave===1?"":"s")+' needed</p>'
        +'<p class="weather-note">'+total+' trip days total · '+weekend+' weekend days · '+leave+' weekday leave. '
        +esc(joinTip)+' Public holidays are not counted — check your office/college calendar to save more.</p>';
    }
  }
  return '<h4 class="subhead">🗓️ Leave planner</h4>'
    +'<div class="leave-row"><label>Trip start<input type="date" id="leaveStart" value="'+esc(v.start)+'"></label>'
    +'<label>Trip end<input type="date" id="leaveEnd" value="'+esc(v.end)+'"></label></div>'
    +'<div id="leaveOut">'+out+'</div>';
}
function bindEssentials(dest, rerender){
  var flightBtn=document.getElementById("flightStatusBtn");
  if(flightBtn) flightBtn.addEventListener("click",function(){
    var q=document.getElementById("flightInput").value.trim();
    var url="https://www.google.com/search?q="+encodeURIComponent(q?("flight "+q+" status"):"flight status India");
    window.open(url,"_blank","noopener");
  });
  var off=document.getElementById("offlineMapBtn");
  if(off) off.addEventListener("click",function(){
    offlineSaved[dest.name]=!offlineSaved[dest.name];
    off.textContent=offlineSaved[dest.name]?"✓ Marked (map not downloaded)":"Mark for offline use";
    showToast(offlineSaved[dest.name]
      ?"Offline map marked saved. Use Google Maps offline for the real download."
      :"Offline map removed.");
  });
  ["leaveStart","leaveEnd"].forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.addEventListener("change",function(){
      leaveDates[dest.name]={
        start:document.getElementById("leaveStart").value,
        end:document.getElementById("leaveEnd").value
      };
      rerender();
    });
  });
}


/* ---- Set 5: rewards, smart planner, multi-city, bucket list, visa, insurance, voice, AR, live crowd, price alerts ---- */
var rewardPoints=0, rewardEarned={};
function awardPoints(key,label,pts){
  if(rewardEarned[key]) return;
  rewardEarned[key]=true;
  rewardPoints+=pts;
  renderRewards();
  showToast("🏆 +"+pts+" reward points — "+label+". Balance: "+rewardPoints);
}
function renderRewards(){
  var el=document.getElementById("rewardsStrip");
  if(!el) return;
  el.innerHTML='<div><div class="points">'+rewardPoints+' pts</div>'
    +'<p><b>Reward points</b><br>'
    +'Earn points: plan a trip +50 · favourite a place +20 · write a review +30 · mark bucket list +10.</p></div>'
    +'<div style="margin-left:auto;text-align:right"><p style="margin:0 0 10px">500 pts = ₹100 off (sample, not redeemable)</p>'
    +'<button type="button" class="add-btn" id="redeemBtn">Redeem points</button></div>';
  var btn=document.getElementById("redeemBtn");
  if(btn) btn.addEventListener("click",function(){
    if(rewardPoints>=500){ rewardPoints-=500; renderRewards(); showToast("🎉 ₹100 sample voucher applied. Balance: "+rewardPoints+" pts"); }
    else showToast("You need "+(500-rewardPoints)+" more points for a ₹100 sample voucher.");
  });
}

var plannerState={days:3,budget:26000,mood:"Any",trav:1,plan:null};
function plannerPick(){
  var moodCat={"Beach":"Beaches","Mountains":"Mountains","Heritage":"Heritage","Spiritual":"Spiritual"};
  var scored=DESTINATIONS.map(function(d){
    var est=budgetFor(d,plannerState.days,plannerState.trav,"Comfort");
    var budgetEst=budgetFor(d,plannerState.days,plannerState.trav,"Budget");
    var season=seasonInfo(d), score=0;
    if(plannerState.mood==="Any"||d.cats.indexOf(moodCat[plannerState.mood])>-1) score+=40;
    if(est.total<=plannerState.budget) score+=35; else if(budgetEst.total<=plannerState.budget) score+=22;
    if(season&&season.good) score+=20;
    score+=Math.max(0,10-Math.abs(est.total-plannerState.budget)/5000);
    return {d:d,est:est,score:score};
  }).sort(function(a,b){return b.score-a.score;});
  return scored[0];
}
function renderPlanner(){
  var app=document.getElementById("plannerApp");
  if(!app) return;
  var planHtml="";
  if(plannerState.plan){
    var pk=plannerState.plan, d=pk.d;
    var spots=(d.attractions||[]).slice();
    var gems=(GEMS[d.name]||[]).slice();
    var food=FOOD[d.name];
    var days=[];
    for(var i=0;i<plannerState.days;i++){
      var main=spots[i%Math.max(1,spots.length)];
      var gem=gems[i%Math.max(1,gems.length)];
      var lines=[];
      if(i===0) lines.push("Arrive, check in near the centre, easy evening walk.");
      if(main) lines.push("Morning: "+main[0]+" — "+main[1]);
      if(i>0&&gem) lines.push("Afternoon: hidden gem — "+gem[0]+". "+gem[1]+".");
      else lines.push("Afternoon: rest break, local market, café time.");
      if(food) lines.push("Food: veg — "+food.veg.meals[i%3]+" · Non-veg — "+food.nonveg.meals[i%3]+".");
      if(i===plannerState.days-1) lines.push("Evening: souvenirs, pack, early night before travel.");
      days.push('<div class="plan-day"><h4>Day '+(i+1)+' — '+esc(d.name)+'</h4><p>'+lines.map(esc).join("<br>")+'</p></div>');
    }
    planHtml='<div style="margin-top:20px"><h3 style="font-family:Sora,sans-serif;font-size:1.3rem">Your plan: '
      +esc(d.name)+', '+esc(d.state)+'</h3>'
      +'<p class="weather-note" style="margin-top:6px">'+esc(d.desc)+' Best time: '+esc(d.best)+'.</p>'
      +'<div class="breakup"><div class="row"><span>Stay ('+pk.est.rooms+' room'+(pk.est.rooms>1?"s":"")+' × '+plannerState.days+' days)</span><b>'+inr(pk.est.stay)+'</b></div>'
      +'<div class="row"><span>Food ('+plannerState.trav+(plannerState.trav===1?' traveller':' travellers')+')</span><b>'+inr(pk.est.food)+'</b></div>'
      +'<div class="row"><span>Local transport</span><b>'+inr(pk.est.local)+'</b></div>'
      +'<div class="row total"><span>Estimated total · Comfort</span><b>'+inr(pk.est.total)+'</b></div></div>'
      +'<div class="plan-days">'+days.join("")+'</div>'
      +'<div class="card-actions" style="margin-top:16px"><button type="button" class="add-btn" data-planner-go="'+esc(d.name)+'">Open full '+esc(d.name)+' guide →</button></div></div>';
  }
  app.innerHTML=
    '<div class="planner-grid">'
    +'<label>Days <output id="plDaysOut">'+plannerState.days+'</output><input type="range" id="plDays" min="1" max="7" step="1" value="'+plannerState.days+'" aria-label="Trip days"></label>'
    +'<label>Budget <output id="plBudgetOut">'+inr(plannerState.budget)+'</output><input type="range" id="plBudget" min="6000" max="100000" step="2000" value="'+plannerState.budget+'" aria-label="Total budget"></label>'
    +'<label>Mood<select id="plMood" aria-label="Trip mood">'
    +["Any","Beach","Mountains","Heritage","Spiritual"].map(function(m){
        return '<option'+(plannerState.mood===m?" selected":"")+'>'+m+'</option>';}).join("")+'</select></label>'
    +'<label>Travellers<select id="plTrav" aria-label="Number of travellers">'
    +[1,2,3,4,5,6].map(function(n){
        return '<option value="'+n+'"'+(plannerState.trav===n?" selected":"")+'>'+n+(n===1?" traveller":" travellers")+'</option>';}).join("")+'</select></label>'
    +'</div>'
    +'<button type="button" class="add-btn" id="plGenerate" style="width:100%">✨ Generate my plan</button>'
    +planHtml;
  function sync(){
    plannerState.days=+document.getElementById("plDays").value;
    plannerState.budget=+document.getElementById("plBudget").value;
    plannerState.mood=document.getElementById("plMood").value;
    plannerState.trav=+document.getElementById("plTrav").value;
    document.getElementById("plDaysOut").textContent=plannerState.days;
    document.getElementById("plBudgetOut").textContent=inr(plannerState.budget);
  }
  ["plDays","plBudget","plMood","plTrav"].forEach(function(id){
    document.getElementById(id).addEventListener("input",sync);
    document.getElementById(id).addEventListener("change",sync);
  });
  document.getElementById("plGenerate").addEventListener("click",function(){
    sync();
    plannerState.plan=plannerPick();
    awardPoints("plan:"+plannerState.plan.d.name+":"+plannerState.days,"Trip planned",50);
    renderPlanner();
    var appEl=document.getElementById("plannerApp");
    if(appEl) appEl.scrollIntoView({behavior:"smooth",block:"start"});
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-planner-go]"),function(b){
    b.addEventListener("click",function(){ search(b.getAttribute("data-planner-go")); });
  });
}

var multiCity={list:[],daysPerCity:2,trav:1};
function renderMultiCity(){
  var app=document.getElementById("multiCityApp");
  if(!app) return;
  var list=multiCity.list.map(function(name){
    return DESTINATIONS.filter(function(d){return d.name===name;})[0];
  }).filter(Boolean);
  var totalKm=0, legs=[];
  for(var i=1;i<list.length;i++){
    var km=distanceBetween(list[i-1],list[i]);
    totalKm+=km; legs.push(list[i-1].name+" → "+list[i].name+": ~"+km.toLocaleString("en-IN")+" km");
  }
  var totalDays=list.length*multiCity.daysPerCity;
  var stayFood=list.reduce(function(sum,d){
    return sum+budgetFor(d,multiCity.daysPerCity,multiCity.trav,"Comfort").total;
  },0);
  var travelCost=round100(totalKm*4);
  app.innerHTML='<h3 style="font-family:Sora,sans-serif;font-size:1.15rem">🗺️ Multi-City Trip Builder</h3>'
    +'<p class="weather-note" style="margin:6px 0 14px">Add up to 4 destinations in route order.</p>'
    +'<div class="status-row"><select id="mcSelect" aria-label="Destination to add" style="flex:1;min-width:180px;min-height:50px;border:1px solid var(--line);border-radius:13px;background:var(--surface2);color:var(--ink);padding:0 12px;font:inherit;font-weight:700">'
    +DESTINATIONS.map(function(d){return '<option>'+esc(d.name)+'</option>';}).join("")+'</select>'
    +'<button type="button" class="add-btn" id="mcAdd">Add city</button>'
    +'<label style="font-weight:800;display:flex;gap:8px;align-items:center">Days per city '
    +'<select id="mcDays" aria-label="Days per city" style="min-height:50px;border:1px solid var(--line);border-radius:13px;background:var(--surface2);color:var(--ink);padding:0 10px;font:inherit;font-weight:700">'
    +[1,2,3,4].map(function(n){return '<option value="'+n+'"'+(multiCity.daysPerCity===n?" selected":"")+'>'+n+'</option>';}).join("")
    +'</select></label>'
    +'<label style="font-weight:800;display:flex;gap:8px;align-items:center">Travellers '
    +'<select id="mcTrav" aria-label="Number of travellers" style="min-height:50px;border:1px solid var(--line);border-radius:13px;background:var(--surface2);color:var(--ink);padding:0 10px;font:inherit;font-weight:700">'
    +[1,2,3,4,5,6].map(function(n){return '<option value="'+n+'"'+(multiCity.trav===n?" selected":"")+'>'+n+(n===1?" traveller":" travellers")+'</option>';}).join("")
    +'</select></label></div>'
    +(list.length
      ?'<div class="route-list">'+list.map(function(d,i){
          return (i>0?'<span class="route-arrow">→</span>':"")
            +'<span class="route-chip">'+(i+1)+'. '+esc(d.name)
            +'<button type="button" data-mc-remove="'+esc(d.name)+'" aria-label="Remove '+esc(d.name)+'">✕</button></span>';
        }).join("")+'</div>'
        +'<div class="food-rows">'
        +'<div class="frow"><b>Route</b><span>'+(legs.length?esc(legs.join(" · ")):"Add one more city to see route distance.")+'</span></div>'
        +'<div class="frow"><b>Total</b><span>~'+totalKm.toLocaleString("en-IN")+' km · '+totalDays+' days · Stay+food ~'+inr(stayFood)
        +' · Travel ~'+inr(travelCost)+' · <b>Grand estimate '+inr(stayFood+travelCost)+'</b> ('+multiCity.trav+(multiCity.trav===1?' traveller':' travellers')+', comfort)</span></div></div>'
        +'<div class="card-actions" style="margin-top:14px">'
        +list.map(function(d){return '<button type="button" class="ghost-btn" data-mc-go="'+esc(d.name)+'">Explore '+esc(d.name)+'</button>';}).join("")
        +'</div>'
      :'<p class="pack-empty">No cities yet. Add your first destination above.</p>');
  document.getElementById("mcAdd").addEventListener("click",function(){
    var name=document.getElementById("mcSelect").value;
    if(multiCity.list.indexOf(name)>-1){ showToast(name+" is already in your route."); return; }
    if(multiCity.list.length>=4){ showToast("Maximum 4 cities in one trip."); return; }
    multiCity.list.push(name);
    if(multiCity.list.length>=2) awardPoints("multicity","Multi-city trip built",40);
    renderMultiCity();
  });
  document.getElementById("mcDays").addEventListener("change",function(e){
    multiCity.daysPerCity=+e.target.value; renderMultiCity();
  });
  document.getElementById("mcTrav").addEventListener("change",function(e){
    multiCity.trav=+e.target.value; renderMultiCity();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-mc-remove]"),function(b){
    b.addEventListener("click",function(){
      multiCity.list=multiCity.list.filter(function(n){return n!==b.getAttribute("data-mc-remove");});
      renderMultiCity();
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-mc-go]"),function(b){
    b.addEventListener("click",function(){ search(b.getAttribute("data-mc-go")); });
  });
}

var bucketVisited={}, bucketLimit=20;
function renderBucket(){
  var app=document.getElementById("bucketApp");
  if(!app) return;
  var done=DESTINATIONS.filter(function(d){return bucketVisited[d.name];}).length;
  var pct=Math.round(done/DESTINATIONS.length*100);
  app.innerHTML='<p class="pack-progress">'+done+' / '+DESTINATIONS.length+' visited · '+pct+'%'
    +(pct===100?" — India explorer complete! 🎉":"")+'</p>'
    +'<div class="pack-bar" aria-hidden="true"><span style="width:'+pct+'%"></span></div>'
    +'<div class="bucket-grid">'+DESTINATIONS.slice(0,bucketLimit).map(function(d){
        var v=!!bucketVisited[d.name];
        return '<button type="button" class="bucket-tile'+(v?" visited":"")+'" data-bucket="'+esc(d.name)+'" aria-pressed="'+v+'" aria-label="Mark '+esc(d.name)+' as '+(v?"not visited":"visited")+'">'
          +'<img src="'+d.img+'" alt="'+esc(d.name)+'" loading="lazy"><span class="bt"><b>'+esc(d.name)+'</b>'
          +'<span>'+esc(d.state)+'</span><br><span class="'+(v?"tick":"")+'">'+(v?"✓ Visited":"Tap if visited")+'</span></span></button>';
      }).join("")+'</div>'
    +(bucketLimit<DESTINATIONS.length
      ?'<div class="show-more-row"><button type="button" class="action-btn" id="bucketMore">Show more places ('+Math.min(bucketLimit,DESTINATIONS.length)+' of '+DESTINATIONS.length+') ↓</button></div>'
      :"")
    +'<p class="estimate-note">Your bucket list stays for this session.</p>';
  var bucketMore=document.getElementById("bucketMore");
  if(bucketMore) bucketMore.addEventListener("click",function(){
    bucketLimit+=25; renderBucket();
    var b=document.getElementById("bucketMore"); if(b) b.focus();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-bucket]"),function(b){
    b.addEventListener("click",function(){
      var name=b.getAttribute("data-bucket");
      if(bucketVisited[name]) delete bucketVisited[name];
      else { bucketVisited[name]=true; awardPoints("bucket:"+name,"Bucket list updated",10); }
      renderBucket();
    });
  });
}

function renderVisaInsurance(){
  var visa=document.getElementById("visaApp");
  if(visa){
    var rows=[
      ["Nepal & Bhutan","No visa for Indians","Carry passport or voter ID; permits for some areas"],
      ["Thailand","Visa-free entry (scheme-based)","Verify current exemption period before booking"],
      ["Malaysia","Visa-free entry (scheme-based)","Digital arrival card usually required"],
      ["Sri Lanka","Free ETA / visa-free scheme","Apply online before travel"],
      ["Maldives","Free visa on arrival","Confirmed stay and return ticket needed"],
      ["UAE (Dubai)","E-visa / visa on arrival for some","Check eligibility by passport and US/UK/EU visa"],
      ["Singapore","E-visa required","Apply through authorised agents"],
      ["Vietnam","E-visa required","Apply on the official immigration portal"],
      ["Indonesia (Bali)","Visa on arrival / e-VOA","Pay online or at airport; check current fee"]
    ];
    visa.innerHTML='<h3 style="font-family:Sora,sans-serif;font-size:1.15rem">🛂 Visa &amp; Passport Guide</h3>'
      +'<p class="weather-note" style="margin:6px 0 12px">General guide for Indian passport holders. Keep passport validity of 6+ months.</p>'
      +'<table class="hotel-table"><thead><tr><th>Country</th><th>Entry</th><th>Note</th></tr></thead><tbody>'
      +rows.map(function(r){return '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>';}).join("")
      +'</tbody></table>'
      +'<p class="food-note">Visa rules change often. Verify on the official embassy or immigration website before booking.</p>';
  }
  var ins=document.getElementById("insuranceApp");
  if(ins){
    var plans=[
      ["Basic","₹5 lakh","—","—","~₹60/day"],
      ["Standard","₹15 lakh","Up to ₹50,000","Up to ₹25,000","~₹110/day"],
      ["Premium","₹50 lakh","Up to ₹2 lakh","Up to ₹75,000","~₹190/day"]
    ];
    ins.innerHTML='<h3 style="font-family:Sora,sans-serif;font-size:1.15rem">🛡️ Travel Insurance</h3>'
      +'<p class="weather-note" style="margin:6px 0 12px">Compare plan tiers side by side. Buy from a licensed insurer.</p>'
      +'<table class="hotel-table"><thead><tr><th>Plan</th><th>Medical</th><th>Cancellation</th><th>Baggage</th><th>Premium<span class="estimate-badge">Estimate</span></th></tr></thead><tbody>'
      +plans.map(function(r){
          return '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td><td><b>'+esc(r[4])+'</b></td></tr>';
        }).join("")+'</tbody></table>'
      +'<p class="food-note">Indicative prices. Check insurer for exact quote. Check policy wording, exclusions, and adventure-activity cover before buying.</p>';
  }
}

function bindVoiceSearch(){
  var btn=document.getElementById("voiceBtn");
  if(!btn) return;
  var Rec=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Rec){
    btn.disabled=true;
    btn.title="Voice search is not supported in this browser";
    btn.setAttribute("aria-label","Voice search not supported in this browser");
    return;
  }
  btn.addEventListener("click",function(){
    var rec=new Rec();
    rec.lang="en-IN"; rec.interimResults=false; rec.maxAlternatives=1;
    btn.classList.add("listening"); btn.textContent="🔴";
    showToast("Listening… say a destination, like “Goa”.");
    rec.onresult=function(e){
      var text=e.results[0][0].transcript.trim();
      input.value=text;
      showToast("Heard: “"+text+"”");
      search(text);
    };
    rec.onerror=function(){ showToast("Voice search did not catch that. Please type instead."); };
    rec.onend=function(){ btn.classList.remove("listening"); btn.textContent="🎙️"; };
    try{ rec.start(); }catch(err){ btn.classList.remove("listening"); btn.textContent="🎙️"; }
  });
}

function openArPreview(dest){
  var overlay=document.getElementById("arOverlay");
  var pan=document.getElementById("arPan");
  var title=document.getElementById("arTitle");
  if(!overlay||!pan) return;
  title.textContent="AR Preview — "+dest.name;
  pan.innerHTML=dest.img
    ?'<img src="'+dest.img+'" alt="Panorama-style preview of '+esc(dest.name)+'">'
    :'<div style="height:320px;background:linear-gradient(135deg,#9a3412,#ea580c 55%,#f59e0b);display:grid;place-items:center;color:#fff;font-family:Sora,sans-serif;font-size:1.6rem;font-weight:800">'+esc(dest.name)+'</div>';
  overlay.classList.add("open");
  pan.scrollLeft=pan.scrollWidth/4;
  var close=document.getElementById("arClose");
  if(close) close.focus();
}
function bindArModal(){
  var overlay=document.getElementById("arOverlay");
  var close=document.getElementById("arClose");
  if(!overlay) return;
  function hide(){ overlay.classList.remove("open"); }
  if(close) close.addEventListener("click",hide);
  overlay.addEventListener("click",function(e){ if(e.target===overlay) hide(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") hide(); });
  var pan=document.getElementById("arPan");
  if(pan){
    var down=false,startX=0,startScroll=0;
    pan.addEventListener("pointerdown",function(e){down=true;startX=e.clientX;startScroll=pan.scrollLeft;});
    pan.addEventListener("pointermove",function(e){ if(down) pan.scrollLeft=startScroll-(e.clientX-startX); });
    ["pointerup","pointerleave","pointercancel"].forEach(function(ev){
      pan.addEventListener(ev,function(){down=false;});
    });
  }
}

function liveCrowdHtml(dest){
  var now=new Date(), hour=now.getHours(), day=now.getDay();
  var weekend=(day===0||day===6);
  var base=CROWD_WEEKEND[dest.name]||3;
  var level=base;
  if(weekend) level=Math.min(5,level+1);
  if(hour>=10&&hour<=13||hour>=17&&hour<=20) level=Math.min(5,level+1);
  if(hour<8||hour>=22) level=Math.max(1,level-2);
  var label=["","Quiet","Calm","Moderate","Busy","Very busy"][level];
  var time=now.toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"});
  return '<div class="live-crowd"><span class="live-dot"></span><span><b>Live crowd: '+label+'</b> '
    +'<span class="demo-badge">ESTIMATE</span><br>'
    +'<span class="weather-note">Estimated for '+esc(dest.name)+' at '+esc(time)+(weekend?" on a weekend":" on a weekday")
    +'. Famous spots peak 10 AM–1 PM and 5–8 PM.</span></span>'
    +'<span style="margin-left:auto">'+meterHtml(level,"Live crowd")+'</span></div>';
}

var priceAlerts=[];
function priceAlertHtml(dest){
  var tier=metaFor(dest).tier;
  var current=round100(2600*tier);
  var mine=priceAlerts.filter(function(a){return a.dest===dest.name;});
  return '<h4 class="subhead">🔔 Price drop alert</h4>'
    +'<p class="weather-note">Comfort stays in '+esc(dest.name)+' are around <b>'+inr(current)+'/night</b> (estimate). Set a target and we will list it here.</p>'
    +'<div class="status-row"><input type="number" id="alertPrice" min="300" step="100" placeholder="Target price per night (₹)" aria-label="Target hotel price per night">'
    +'<button type="button" class="add-btn" id="alertSetBtn">Set alert</button></div>'
    +(mine.length?mine.map(function(a){
        return '<div class="alert-row"><span>🔔 <b>'+esc(a.dest)+'</b> — alert below <b>'+inr(a.target)+'/night</b>'
          +(a.target>=current?' · <span style="color:#16a34a;font-weight:800">Already at your target</span>':'')
          +'</span><button type="button" class="del" data-alert-delete="'+a.id+'">Delete</button></div>';
      }).join(""):'<p class="weather-note">No alerts for '+esc(dest.name)+' yet.</p>')
    +'<p class="estimate-note">Alerts stay for this session. No email or notification is sent.</p>';
}
function bindPriceAlerts(dest, rerender){
  var btn=document.getElementById("alertSetBtn");
  if(btn) btn.addEventListener("click",function(){
    var val=+document.getElementById("alertPrice").value;
    if(!val||val<300){ showToast("Enter a target price of at least ₹300."); return; }
    priceAlerts.push({id:Date.now()+Math.random(),dest:dest.name,target:val});
    awardPoints("alert:"+dest.name,"Price alert set",10);
    rerender();
    showToast("Price alert set for "+dest.name+" below "+inr(val)+"/night.");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-alert-delete]"),function(b){
    b.addEventListener("click",function(){
      var id=b.getAttribute("data-alert-delete");
      priceAlerts=priceAlerts.filter(function(a){return String(a.id)!==id;});
      rerender();
    });
  });
}

/* ---- Surprise Me + Festival Calendar (homepage) ---- */
var surpriseState={budget:20000,days:3,mood:"Any",trav:1};
function surpriseTravLabel(){
  return surpriseState.trav+(surpriseState.trav===1?" traveller":" travellers");
}
function surprisePicks(){
  var moodCat={"Beach":"Beaches","Mountains":"Mountains","Heritage":"Heritage"};
  var scored=DESTINATIONS.map(function(d){
    var est=budgetFor(d,surpriseState.days,surpriseState.trav,"Comfort").total;
    var budgetEst=budgetFor(d,surpriseState.days,surpriseState.trav,"Budget").total;
    var season=seasonInfo(d);
    var score=0;
    if(surpriseState.mood==="Any"||d.cats.indexOf(moodCat[surpriseState.mood])>-1) score+=40;
    if(est<=surpriseState.budget) score+=35; else if(budgetEst<=surpriseState.budget) score+=22;
    if(season&&season.good) score+=20;
    score+=Math.max(0,10-Math.abs(est-surpriseState.budget)/4000);
    var reason=(surpriseState.mood!=="Any"&&d.cats.indexOf(moodCat[surpriseState.mood])>-1
        ?surpriseState.mood+" mood, ":"")
      +(season&&season.good?"in season right now, ":"best "+d.best.toLowerCase()+", ")
      +(est<=surpriseState.budget?"fits your budget in comfort style.":"fits on a budget style.");
    return {d:d,est:est,score:score,reason:reason.charAt(0).toUpperCase()+reason.slice(1)};
  }).sort(function(a,b){return b.score-a.score;});
  return scored.slice(0,3);
}
function renderSurprise(){
  var app=document.getElementById("surpriseApp");
  if(!app) return;
  var picks=surprisePicks();
  var budgetMax=surpriseState.trav>=4?160000:80000;
  app.innerHTML=
    '<div class="surprise-controls">'
    +'<div><label for="surpriseBudget"><span>Total budget ('+surpriseTravLabel()+')</span><output id="surpriseBudgetOut">'+inr(surpriseState.budget)+'</output></label>'
    +'<input type="range" id="surpriseBudget" min="4000" max="'+budgetMax+'" step="2000" value="'+surpriseState.budget+'" aria-label="Total budget for '+surpriseTravLabel()+'"></div>'
    +'<div><label for="surpriseDays"><span>Trip days</span><output id="surpriseDaysOut">'+surpriseState.days+'</output></label>'
    +'<input type="range" id="surpriseDays" min="1" max="7" step="1" value="'+surpriseState.days+'" aria-label="Trip days"></div>'
    +'<div><label id="surpriseTravLabel"><span>Travellers</span><output>'+surpriseTravLabel()+'</output></label>'
    +'<div class="seg" role="group" aria-labelledby="surpriseTravLabel">'
    +[1,2,3,4].map(function(n){
        var active=n===4?surpriseState.trav>=4:surpriseState.trav===n;
        return '<button type="button" data-surprise-trav="'+n+'" class="'+(active?"active":"")+'" aria-pressed="'+active+'" aria-label="'+(n===4?"4 or more travellers":n+(n===1?" traveller":" travellers"))+'">'+(n===4?"4+":n)+'</button>';
      }).join("")+'</div>'
    +(surpriseState.trav>=4
      ?'<div class="trav-stepper"><button type="button" id="surpriseTravMinus" aria-label="One traveller less"'+(surpriseState.trav<=4?" disabled":"")+'>−</button><b aria-live="polite">'+surpriseState.trav+'</b><button type="button" id="surpriseTravPlus" aria-label="One traveller more"'+(surpriseState.trav>=10?" disabled":"")+'>+</button><span>travellers</span></div>'
      :"")
    +'</div>'
    +'</div>'
    +'<div class="filters" style="margin-bottom:20px" role="group" aria-label="Trip mood">'
    +["Any","Beach","Mountains","Heritage"].map(function(m){
        return '<button type="button" data-surprise-mood="'+m+'" class="'+(surpriseState.mood===m?"active":"")+'" aria-pressed="'+(surpriseState.mood===m)+'">'
          +({"Any":"✨ Any mood","Beach":"🏖 Beach","Mountains":"🏔 Mountains","Heritage":"🏛 Heritage"})[m]+'</button>';
      }).join("")+'</div>'
    +'<div class="surprise-grid">'+picks.map(function(pk){
        return '<article class="surprise-card"><img src="'+pk.d.img+'" alt="'+esc(pk.d.name)+'">'
          +'<div class="sb"><h3>'+esc(pk.d.name)+', '+esc(pk.d.state)+'</h3>'
          +'<p class="reason">'+esc(pk.reason)+'</p>'
          +'<span class="cost">~'+inr(pk.est)+'</span> <span class="weather-note">for '+surpriseState.days+(surpriseState.days===1?' day':' days')+', '+surpriseTravLabel()+', comfort estimate</span>'
          +'<button type="button" class="add-btn" data-surprise-go="'+esc(pk.d.name)+'">Explore '+esc(pk.d.name)+' →</button>'
          +'</div></article>';
      }).join("")+'</div>';
  document.getElementById("surpriseBudget").addEventListener("input",function(e){
    surpriseState.budget=+e.target.value; renderSurprise();
    var el=document.getElementById("surpriseBudget"); if(el) el.focus();
  });
  document.getElementById("surpriseDays").addEventListener("input",function(e){
    surpriseState.days=+e.target.value; renderSurprise();
    var el=document.getElementById("surpriseDays"); if(el) el.focus();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-surprise-trav]"),function(b){
    b.addEventListener("click",function(){
      surpriseState.trav=+b.getAttribute("data-surprise-trav");
      renderSurprise();
      var el=app.querySelector('[data-surprise-trav="'+surpriseState.trav+'"]');
      if(el) el.focus();
    });
  });
  var travMinus=document.getElementById("surpriseTravMinus");
  if(travMinus) travMinus.addEventListener("click",function(){
    surpriseState.trav=Math.max(4,surpriseState.trav-1); renderSurprise();
    var el=document.getElementById("surpriseTravMinus"); if(el&&!el.disabled) el.focus();
  });
  var travPlus=document.getElementById("surpriseTravPlus");
  if(travPlus) travPlus.addEventListener("click",function(){
    surpriseState.trav=Math.min(10,surpriseState.trav+1); renderSurprise();
    var el=document.getElementById("surpriseTravPlus"); if(el&&!el.disabled) el.focus();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-surprise-mood]"),function(b){
    b.addEventListener("click",function(){ surpriseState.mood=b.getAttribute("data-surprise-mood"); renderSurprise(); });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-surprise-go]"),function(b){
    b.addEventListener("click",function(){ search(b.getAttribute("data-surprise-go")); });
  });
}
function renderFestivalCalendar(){
  var app=document.getElementById("festivalApp");
  if(!app) return;
  var monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var now=new Date().getMonth()+1;
  var byMonth={};
  Object.keys(EVENTS).forEach(function(city){
    EVENTS[city].forEach(function(e){
      if(e[2]>=1&&e[2]<=12){
        if(!byMonth[e[2]]) byMonth[e[2]]=[];
        byMonth[e[2]].push({city:city,name:e[0],when:e[3]});
      }
    });
  });
  app.innerHTML='<div class="festival-grid">'+monthNames.map(function(mn,i){
    var m=i+1, list=byMonth[m]||[];
    return '<div class="festival-month'+(m===now?" now":"")+'"><h3>'+mn+(m===now?' <span>This month</span>':"")+'</h3>'
      +(list.length?list.slice(0,8).map(function(e){
          return '<button type="button" data-festival-city="'+esc(e.city)+'">'+esc(e.name)
            +'<small>'+esc(e.city)+' · '+esc(e.when)+'</small></button>';
        }).join("")
        +(list.length>8?'<p class="weather-note" style="padding:7px 8px">+'+(list.length-8)+' more — open a destination page for its events.</p>':"")
        :'<p class="weather-note">No major festivals listed.</p>')
      +'</div>';
  }).join("")+'</div>';
  Array.prototype.forEach.call(app.querySelectorAll("[data-festival-city]"),function(b){
    b.addEventListener("click",function(){ search(b.getAttribute("data-festival-city")); });
  });
}

/* Result rendering */
function renderResult(dest, weather, forecast){
  var rec = recommendation(dest, weather);
  var bbox = (dest.lon-0.09)+","+(dest.lat-0.055)+","+(dest.lon+0.09)+","+(dest.lat+0.055);
  var mapUrl = "https://www.openstreetmap.org/export/embed.html?bbox="+bbox+"&layer=mapnik&marker="+dest.lat+","+dest.lon;
  var osmLink = "https://www.openstreetmap.org/?mlat="+dest.lat+"&mlon="+dest.lon+"#map=12/"+dest.lat+"/"+dest.lon;

  var weatherHtml;
  if(weather){
    weatherHtml =
      '<div class="weather-main"><div style="font-size:3.2rem;line-height:1">'+WICON(weather.code)+'</div>'
      +'<div class="temp">'+Math.round(weather.temp)+'°C</div>'
      +'<div><div class="cond">'+esc(weather.desc||WMO[weather.code]||"—")+'</div>'
      +'<div class="feels">Feels like '+Math.round(weather.feels)+'°C · <span class="live-dot"></span>Live now</div></div></div>'
      +'<div class="wstats">'
      +'<div class="wstat"><b>'+Math.round(weather.humidity)+'%</b><span>Humidity</span></div>'
      +'<div class="wstat"><b>'+Math.round(weather.wind)+' km/h</b><span>Wind</span></div>'
      +'<div class="wstat"><b>'+Math.round(weather.feels)+'°C</b><span>Feels Like</span></div></div>';
    if(forecast && forecast.length){
      weatherHtml += '<div class="forecast">'+forecast.map(function(f){
        return '<div class="fday"><div class="d">'+esc(f.day)+'</div><div style="font-size:1.5rem">'+WICON(f.code)+'</div>'
          +'<div class="c">'+esc(WMO[f.code]||"")+'</div>'
          +'<div class="t">'+Math.round(f.max)+'° <span>/ '+Math.round(f.min)+'°</span></div>'
          +(f.rain!=null?'<div class="rain">💧 '+Math.round(f.rain)+'% rain</div>':'')+'</div>';
      }).join("")+'</div>';
    }
  } else {
    weatherHtml = '<p class="weather-note">🌐 Live weather unavailable. Everything else is below.</p>';
  }

  var attrHtml = (dest.attractions&&dest.attractions.length)
    ? '<ol class="attr">'+dest.attractions.map(function(a,i){
        return '<li><span class="n">'+(i+1)+'</span><span><b>'+esc(a[0])+'</b><span>'+esc(a[1])+'</span></span></li>';
      }).join("")+'</ol>'
    : '<p class="weather-note">Live lookup result — weather and map are real. Zoom in on the map for landmarks.</p>';

  var tipsHtml = (dest.tips&&dest.tips.length)
    ? '<ul class="tips">'+dest.tips.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul>'
    : '<ul class="tips"><li>Check the 3-day forecast above before fixing your dates.</li><li>Download offline maps for the area before you travel.</li><li>Carry some cash — smaller towns may not accept cards everywhere.</li></ul>';

  /* --- extra feature panels --- */
  lastResult = {dest:dest, weather:weather, forecast:forecast};
  var km = distanceFromOrigin(dest);
  var season = seasonInfo(dest);
  var monthShort = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var seasonHtml = "";
  if(season){
    seasonHtml = '<div class="season-strip" aria-label="Best months highlighted">'
      + monthShort.map(function(m,i){
          var cls = (season.months.indexOf(i+1)>-1 ? "best" : "") + (season.now===i+1 ? " now" : "");
          return '<span class="'+cls.trim()+'" title="'+m+(season.now===i+1?' (this month)':'')+'">'+m.charAt(0)+'</span>';
        }).join("")
      + '</div><p class="season-verdict '+(season.good?'good':'off')+'">'
      + (season.good ? '✓ ' : '◐ ') + esc(season.good ? t("goodNow") : t("offNow"))
      + ' · ' + esc(dest.best) + '</p>';
  }
  var itin = itineraryFor(dest);
  var itinHtml = '<div class="itin">' + itin.map(function(dayLines,di){
      return '<div><h4>'+esc(t("day"))+' '+(di+1)+'</h4><ul>'
        + dayLines.map(function(line){
            var parts = line.split(": ");
            return '<li><b>'+esc(parts[0])+'</b><span>'+esc(parts.slice(1).join(": "))+'</span></li>';
          }).join("")
        + '</ul></div>';
    }).join("") + '</div>';
  var packHtml = packingHtml(dest, weather);
  var budgetHtml =
      '<div class="budget-controls">'
    + '<div class="budget-row"><label for="budgetDays"><span>'+esc(t("days"))+'</span><output id="budgetDaysOut">'+budgetState.days+'</output></label>'
    + '<input type="range" id="budgetDays" min="1" max="10" step="1" value="'+budgetState.days+'" aria-label="Trip days"></div>'
    + '<div class="budget-row"><label><span>'+esc(t("travellers"))+'</span></label>'
    + '<div class="stepper"><button type="button" id="travMinus" aria-label="One traveller less">−</button><b id="travOut">'+budgetState.trav+'</b><button type="button" id="travPlus" aria-label="One traveller more">+</button></div></div>'
    + '<div class="budget-row"><label><span>'+esc(t("travelStyle"))+'</span></label><div class="seg" id="styleSeg">'
    + ["Budget","Comfort","Premium"].map(function(st){
        return '<button type="button" data-style="'+st+'" class="'+(budgetState.style===st?'active':'')+'" aria-pressed="'+(budgetState.style===st)+'">'+st+'</button>';
      }).join("")
    + '</div></div></div>'
    + '<div class="breakup" id="budgetOut" aria-live="polite"></div>'
    + '<p class="estimate-note">ℹ️ '+esc(t("estimateNote"))+'</p>';
  var favNow = !!favourites[dest.name];
  var mapTitle = lang==="hi" ? esc(dest.name)+" "+esc(t("mapOf")) : esc(t("mapOf"))+" "+esc(dest.name);

  resultEl.innerHTML =
    '<div class="sec-head"><div><h2>Exploring <em>'+esc(dest.name)+'</em></h2></div>'
    +'<div class="result-actions">'
    +'<button type="button" class="action-btn'+(favNow?' faved':'')+'" id="resultFavBtn" aria-pressed="'+favNow+'">'+(favNow?'♥ ':'♡ ')+esc(t("favourite"))+'</button>'
    +'<button type="button" class="action-btn" id="arBtn">📷 AR Preview</button>'
    +'<button type="button" class="action-btn primary" id="copySummaryBtn">⧉ '+esc(t("copySummary"))+'</button>'
    +'<span class="copy-feedback" id="copyFeedback" aria-live="polite"></span>'
    +'</div></div>'
    +'<div class="result-hero">'
    +(dest.img?'<img class="bg" src="'+dest.img+'" alt="'+esc(dest.name)+', '+esc(dest.state)+'">':'<div class="grad"></div>')
    +'<div class="txt"><div class="state">'+esc(dest.state)+(dest.tag?' · '+esc(dest.tag):'')+'</div>'
    +'<h2>'+esc(dest.name)+'</h2><p>'+esc(dest.desc)+'</p></div></div>'
    +weatherAlert(weather, forecast)
    +'<div class="result-grid">'
    +'<div style="display:grid;gap:22px;align-content:start">'
    +'<div class="panel"><h3><span class="ic">🌦️</span> '+t("liveWeather")+'</h3>'+weatherHtml+'</div>'
    +'<div class="panel rec"><h3><span class="ic">🧭</span> '+esc(t("smartRec"))+'</h3>'
    +'<span class="verdict">'+esc(rec.verdict)+'</span><p>'+esc(rec.text)+'</p></div>'
    +'<div class="panel"><h3><span class="ic">💰</span> '+esc(t("budgetTitle"))+'</h3>'+budgetHtml+'</div>'
    +'<div class="panel"><h3><span class="ic">🎒</span> '+esc(t("packingTitle"))+'</h3>'+packHtml+'</div>'
    +'<div class="panel"><h3><span class="ic">🗺️</span> '+mapTitle+'</h3>'
    +'<iframe class="map-frame" title="Map of '+esc(dest.name)+'" src="'+mapUrl+'" loading="lazy"></iframe>'
    +'<div class="coords">📍 '+dest.lat.toFixed(4)+'° N, '+dest.lon.toFixed(4)+'° E</div>'
    +'<a class="map-link" href="'+osmLink+'" target="_blank" rel="noopener">Open full map &amp; directions →</a></div>'
    +'</div>'
    +'<div style="display:grid;gap:22px;align-content:start">'
    +'<div class="panel"><h3><span class="ic">⭐</span> '+esc(t("topAttr"))+'</h3>'+attrHtml+'</div>'
    +'<div class="panel"><h3><span class="ic">📅</span> '+esc(t("planTrip"))+'</h3><div class="facts">'
    +'<div class="fact"><span class="ic">🗓️</span><span><b>'+esc(t("bestTime"))+': '+esc(dest.best)+'</b><span>'+esc(dest.bestNote)+'</span></span></div>'
    +'<div class="fact"><span class="ic">🧭</span><span id="distanceFact"><b>'+esc(t("distanceFrom"))+': '+(km==null?'not set yet':km===0?esc(t("youAreHome")):esc(t("approxKm"))+' '+km.toLocaleString("en-IN")+' km from '+esc(originPlace.name))+'</b><span>'+esc(transportSuggestion(dest,km))+'</span></span></div>'
    +'<div class="fact"><span class="ic">📍</span><span><b>'+esc(dest.name)+', '+esc(dest.state)+'</b><span>'+dest.lat.toFixed(3)+'° N, '+dest.lon.toFixed(3)+'° E</span></span></div>'
    +'</div>'+seasonHtml+'</div>'
    +'<div class="panel"><h3><span class="ic">🗓️</span> '+esc(t("itinTitle"))+(tripMode==="family"?' · Family pace':'')+'</h3><div id="itinBody">'+itinHtml+'</div></div>'
    +'<div class="panel"><h3><span class="ic">💡</span> '+esc(t("travelTips"))+'</h3>'+tipsHtml+'</div>'
    +'</div></div>'
    +'<div class="duo-grid">'+safetyHtml(dest)+languageHtml(dest)+'</div>'
    +'<div id="reachSection">'+reachHtml(dest)+'</div>'
    +foodHtml(dest)
    +'<div class="duo-grid">'+photoHtml(dest, weather)+shoppingHtml(dest)+'</div>'
    +'<div id="toolkitSection">'+toolkitHtml(dest, weather, forecast)+'</div>'
    +'<div id="eventsSection">'+eventsHtml(dest)+'</div>'
    +'<div id="groupSection">'+groupHtml(dest)+'</div>'
    +'<div class="duo-grid">'+offlineCardHtml(dest)+diaryHtml(dest)+'</div>'
    +buddyCtaHtml(dest);
  resultEl.classList.add("show");
  bindResultExtras(dest, weather, rec, km, season, itin, forecast);
}

function updateBudgetPanel(dest){
  var out=document.getElementById("budgetOut");
  if(!out) return;
  var b=budgetFor(dest, budgetState.days, budgetState.trav, budgetState.style);
  document.getElementById("budgetDaysOut").textContent=budgetState.days;
  document.getElementById("travOut").textContent=budgetState.trav;
  out.innerHTML =
      '<div class="row"><span>🏨 '+esc(t("stay"))+' ('+b.rooms+' room'+(b.rooms>1?'s':'')+' × '+budgetState.days+' days)</span><b>'+inr(b.stay)+'</b></div>'
    + '<div class="row"><span>🍽️ '+esc(t("food"))+' ('+budgetState.trav+' × '+budgetState.days+' days)</span><b>'+inr(b.food)+'</b></div>'
    + '<div class="row"><span>🛺 '+esc(t("localTransport"))+'</span><b>'+inr(b.local)+'</b></div>'
    + '<div class="row total"><span>'+esc(t("totalEstimate"))+' · '+esc(budgetState.style)+'</span><b>'+inr(b.total)+'</b></div>';
}

function bindResultExtras(dest, weather, rec, km, season, itin, forecast){
  bindReach(dest);
  bindEvents(dest);
  bindGroup(dest);
  bindBuddyCta(dest);
  updateBudgetPanel(dest);
  var daysEl=document.getElementById("budgetDays");
  if(daysEl) daysEl.addEventListener("input",function(){
    budgetState.days=+daysEl.value; updateBudgetPanel(dest);
  });
  var minus=document.getElementById("travMinus"), plus=document.getElementById("travPlus");
  if(minus) minus.addEventListener("click",function(){
    budgetState.trav=Math.max(1,budgetState.trav-1); updateBudgetPanel(dest);
  });
  if(plus) plus.addEventListener("click",function(){
    budgetState.trav=Math.min(8,budgetState.trav+1); updateBudgetPanel(dest);
  });
  var seg=document.getElementById("styleSeg");
  if(seg) seg.addEventListener("click",function(e){
    var btn=e.target.closest("button[data-style]"); if(!btn) return;
    budgetState.style=btn.getAttribute("data-style");
    Array.prototype.forEach.call(seg.querySelectorAll("button"),function(x){
      var on=x===btn; x.classList.toggle("active",on); x.setAttribute("aria-pressed",on?"true":"false");
    });
    updateBudgetPanel(dest);
  });

  bindPacking(dest);
  bindFood();
  bindSafetyExtras(dest, weather, forecast);
  bindToolkit(dest, weather, forecast);

  var favBtn=document.getElementById("resultFavBtn");
  if(favBtn) favBtn.addEventListener("click",function(){
    if(favourites[dest.name]) delete favourites[dest.name]; else { favourites[dest.name]=true; awardPoints('fav:'+dest.name,'Favourite added',20); }
    syncResultFavBtn(); renderCards(currentCat);
  });

  var copyBtn=document.getElementById("copySummaryBtn");
  if(copyBtn) copyBtn.addEventListener("click",function(){
    var b=budgetFor(dest, budgetState.days, budgetState.trav, budgetState.style);
    var lines=[
      "🧭 Travel Explorer — "+dest.name+", "+dest.state,
      dest.desc,
      weather ? ("🌦️ Weather now: "+Math.round(weather.temp)+"°C, "+(weather.desc||WMO[weather.code]||"")+" (feels "+Math.round(weather.feels)+"°C)") : "🌦️ Weather: live data unavailable right now",
      "🧭 Smart tip: "+rec.verdict+" — "+rec.text,
      "📅 Best time: "+dest.best+(season ? (season.good ? " (good season right now)" : " (off-season right now)") : ""),
      km==null ? "📍 Starting city not set — add it in the app to see distance and route times."
        : "📍 From "+originPlace.name+": "+(km===0 ? "same city" : "~"+km.toLocaleString("en-IN")+" km")+" · "+transportSuggestion(dest,km),
      "💰 Budget estimate ("+budgetState.days+" days, "+budgetState.trav+(budgetState.trav===1?" traveller, ":" travellers, ")+budgetState.style+"): "+inr(b.total)
        +" [Stay "+inr(b.stay)+" + Food "+inr(b.food)+" + Local "+inr(b.local)+"] — rough estimate, travel to destination not included",
      "🗓️ 2-day plan:",
      "  Day 1: "+itin[0].join(" | "),
      "  Day 2: "+itin[1].join(" | ")
    ];
    if(dest.attractions&&dest.attractions.length){
      lines.push("⭐ Top places: "+dest.attractions.map(function(a){return a[0]}).join(", "));
    }
    var text=lines.join("\n");
    var feedback=document.getElementById("copyFeedback");
    function done(ok){ if(feedback) feedback.textContent=ok?t("copied"):t("copyFail"); }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){done(true)}).catch(function(){fallbackCopy(text,done)});
    } else { fallbackCopy(text,done); }
  });
}
function fallbackCopy(text,done){
  try{
    var ta=document.createElement("textarea");
    ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    var ok=document.execCommand("copy");
    document.body.removeChild(ta); done(!!ok);
  }catch(e){ done(false); }
}

function showLoading(name){
  statusArea.innerHTML='<div class="loading"><div class="spinner" role="status" aria-label="Loading"></div>'
    +'<h3>Exploring '+esc(name)+'…</h3><p>Fetching live weather and map…</p></div>';
  statusArea.classList.add("show");
}
function showError(q){
  var near = DESTINATIONS.filter(function(d){
    return d.name.toLowerCase().indexOf(q.trim().toLowerCase().charAt(0))===0;
  }).slice(0,4);
  if(near.length<4){
    DESTINATIONS.forEach(function(d){ if(near.length<4 && near.indexOf(d)<0) near.push(d); });
  }
  statusArea.innerHTML='<div class="error-box"><div class="big">🧭</div>'
    +'<h3>We couldn’t find “'+esc(q)+'”</h3>'
    +'<p>Check the spelling, or try one of these:</p>'
    +'<div class="sug">'+near.map(function(d){return '<button type="button" data-name="'+esc(d.name)+'">'+esc(d.name)+'</button>'}).join("")+'</div></div>';
  statusArea.classList.add("show");
  Array.prototype.forEach.call(statusArea.querySelectorAll("button"),function(b){
    b.addEventListener("click",function(){search(b.getAttribute("data-name"))});
  });
  statusArea.scrollIntoView({behavior:"smooth",block:"center"});
}

function search(raw){
  var q=(raw||"").trim();
  if(!q){ input.focus(); showSugs(""); return; }
  input.value=q; hideSugs();
  exploreBtn.disabled=true; document.getElementById("exploreLabel").textContent=t("exploring");
  resultEl.classList.remove("show"); resultEl.innerHTML="";
  showLoading(q);

  var built=findBuiltIn(q);
  var destPromise;
  if(built){
    destPromise=Promise.resolve(built);
  } else {
    destPromise=fetchJSON("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(q)+"&count=10&language=en&format=json")
      .then(function(j){
        var results=j.results||[];
        var r=results.filter(function(x){return x.country_code==="IN";})[0]||results[0];
        if(!r) return null;
        var local=findBuiltIn(r.name);
        if(local) return local;
        return {
          name:r.name,
          state:[r.admin1,r.country].filter(Boolean).join(", ")||"India",
          lat:r.latitude, lon:r.longitude, cats:["Heritage"], img:"images/img-18.png", tag:"Live Lookup",
          desc:r.name+(r.admin1?", "+r.admin1:"")+" — live result with real-time weather, map, budget, food and events for your visit.",
          best:"Check the forecast", bestNote:"Use the live 3-day forecast to pick your dates.",
          attractions:[
            ["Main market & old town","Start here for local food, shops and the town's character."],
            ["Best-known landmark","Check the map below and ask locals for the classic sight."],
            ["Local viewpoint / riverfront","Sunset spot — ask at your hotel for the local favourite."]
          ],
          tips:["Check the 3-day forecast above before fixing your dates.",
                "Download offline maps for the area before you travel.",
                "Carry some cash — smaller towns may not accept cards everywhere."]
        };
      })
      .catch(function(){ return null; });
  }

  destPromise.then(function(dest){
    if(!dest){
      statusArea.classList.remove("show");
      exploreBtn.disabled=false; document.getElementById("exploreLabel").textContent=t("explore");
      showError(q); return;
    }
    var wUrl="https://api.open-meteo.com/v1/forecast?latitude="+dest.lat+"&longitude="+dest.lon
      +"&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
      +"&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset"
      +"&forecast_days=4&timezone=auto";
    fetchJSON(wUrl).then(function(j){
      var c=j.current||{};
      var weather={temp:c.temperature_2m,feels:c.apparent_temperature,humidity:c.relative_humidity_2m,wind:c.wind_speed_10m,code:c.weather_code,
        sunrise:j.daily&&j.daily.sunrise?String(j.daily.sunrise[0]).slice(11,16):null,
        sunset:j.daily&&j.daily.sunset?String(j.daily.sunset[0]).slice(11,16):null};
      var forecast=[];
      if(j.daily&&j.daily.time){
        for(var i=1;i<Math.min(4,j.daily.time.length);i++){
          var d=new Date(j.daily.time[i]+"T00:00:00");
          forecast.push({
            day:d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"}),
            code:j.daily.weather_code[i], max:j.daily.temperature_2m_max[i],
            min:j.daily.temperature_2m_min[i],
            rain:j.daily.precipitation_probability_max?j.daily.precipitation_probability_max[i]:null
          });
        }
      }
      finish(dest,weather,forecast);
    }).catch(function(){
      /* Fallback provider: wttr.in (also free, no key) */
      fetchJSON("https://wttr.in/"+dest.lat+","+dest.lon+"?format=j1",10000).then(function(j){
        var c=(j.current_condition||[])[0];
        if(!c) throw new Error("no data");
        var weather={temp:+c.temp_C,feels:+c.FeelsLikeC,humidity:+c.humidity,
          wind:+c.windspeedKmph,code:wttrToWmo(+c.weatherCode),
          desc:c.weatherDesc&&c.weatherDesc[0]?c.weatherDesc[0].value:null,
          sunrise:(j.weather&&j.weather[0]&&j.weather[0].astronomy&&j.weather[0].astronomy[0])?j.weather[0].astronomy[0].sunrise:null,
          sunset:(j.weather&&j.weather[0]&&j.weather[0].astronomy&&j.weather[0].astronomy[0])?j.weather[0].astronomy[0].sunset:null};
        var forecast=(j.weather||[]).slice(1,4).map(function(day){
          var d=new Date(day.date+"T00:00:00");
          var mid=(day.hourly||[])[4]||{};
          var rain=Math.max.apply(null,(day.hourly||[]).map(function(h){return +h.chanceofrain||0}).concat([0]));
          return {day:d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"}),
            code:wttrToWmo(+mid.weatherCode),max:+day.maxtempC,min:+day.mintempC,rain:rain};
        });
        finish(dest,weather,forecast);
      }).catch(function(){ finish(dest,null,null); });
    });
  });

  function finish(dest,weather,forecast){
    statusArea.classList.remove("show"); statusArea.innerHTML="";
    exploreBtn.disabled=false; document.getElementById("exploreLabel").textContent=t("explore");
    renderResult(dest,weather,forecast);
    addRecent(dest);
    resultEl.scrollIntoView({behavior:"smooth",block:"start"});
  }
}

/* ---- Compare two destinations ---- */
var compareA=document.getElementById("compareA");
var compareB=document.getElementById("compareB");
var compareGrid=document.getElementById("compareGrid");
[compareA,compareB].forEach(function(sel){
  sel.innerHTML=DESTINATIONS.map(function(d){
    return '<option value="'+esc(d.name)+'">'+esc(d.name)+', '+esc(d.state)+'</option>';
  }).join("");
});
compareA.value="Goa"; compareB.value="Manali";
var compareTravEl=document.getElementById("compareTrav");
var compareTrav=compareTravEl?+compareTravEl.value:1;

function compareCard(dest){
  var w=compareWeather[dest.name];
  var weatherText;
  if(w===undefined||w==="loading") weatherText=t("loadingWeather");
  else if(w===null) weatherText=t("weatherNA");
  else weatherText=WICON(w.code)+" "+Math.round(w.temp)+"°C · "+(WMO[w.code]||"");
  var season=seasonInfo(dest);
  var b=budgetFor(dest,3,compareTrav,"Comfort");
  var km=distanceFromOrigin(dest);
  return '<article class="compare-card">'
    +'<img src="'+dest.img+'" alt="'+esc(dest.name)+', '+esc(dest.state)+'" loading="lazy">'
    +'<div class="compare-body"><h3>'+esc(dest.name)+'</h3><div class="state">'+esc(dest.state)+' · '+esc(dest.tag)+'</div>'
    +'<div class="compare-rows">'
    +'<div class="row"><span>🌦️ '+esc(t("weatherNow"))+'</span><b>'+esc(weatherText)+'</b></div>'
    +'<div class="row"><span>📅 '+esc(t("bestTime"))+'</span><b>'+esc(dest.best)+'</b></div>'
    +'<div class="row"><span>🗓️ '+esc(t("seasonNow"))+'</span><b>'+esc(season&&season.good?t("goodSeason"):t("offSeason"))+'</b></div>'
    +'<div class="row"><span>🏷️ '+esc(t("category"))+'</span><b>'+esc(dest.cats.join(" · "))+'</b></div>'
    +'<div class="row"><span>💰 Budget (3 days, '+compareTrav+(compareTrav===1?' traveller':' travellers')+', Comfort)</span><b>'+inr(b.total)+'*</b></div>'
    +'<div class="row"><span>📍 '+esc(t("distanceFrom"))+'</span><b>'+(km==null?'Set starting city':km===0?esc(t("youAreHome")):esc(t("approxKm"))+' '+km.toLocaleString("en-IN")+' km from '+esc(originPlace.name))+'</b></div>'
    +'<div class="row"><span>🚆 Transport</span><b>'+esc(transportSuggestion(dest,km))+'</b></div>'
    +'</div>'
    +'<button type="button" class="explore-link" data-explore="'+esc(dest.name)+'">'+esc(t("explore"))+' '+esc(dest.name)+' →</button>'
    +'</div></article>';
}
function renderCompare(){
  var a=findBuiltIn(compareA.value), b=findBuiltIn(compareB.value);
  if(!a||!b) return;
  compareGrid.innerHTML=compareCard(a)+compareCard(b)
    +'<p class="estimate-note" style="grid-column:1/-1">* '+esc(t("estimateNote"))+'</p>';
  Array.prototype.forEach.call(compareGrid.querySelectorAll("[data-explore]"),function(btn){
    btn.addEventListener("click",function(){ search(btn.getAttribute("data-explore")); });
  });
  [a,b].forEach(function(dest){
    if(compareWeather[dest.name]!==undefined) return;
    compareWeather[dest.name]="loading";
    fetchJSON("https://api.open-meteo.com/v1/forecast?latitude="+dest.lat+"&longitude="+dest.lon
      +"&current=temperature_2m,weather_code&timezone=auto")
      .then(function(j){
        compareWeather[dest.name]={temp:j.current.temperature_2m,code:j.current.weather_code};
        renderCompare();
      })
      .catch(function(){
        compareWeather[dest.name]=null;
        renderCompare();
      });
  });
}
compareA.addEventListener("change",renderCompare);
compareB.addEventListener("change",renderCompare);
if(compareTravEl) compareTravEl.addEventListener("change",function(){
  compareTrav=+compareTravEl.value; renderCompare();
});
renderCompare();
renderOriginBar();

/* ---- Login / Sign Up (front-end demo, in-session only) ---- */
var authMode = "login";
var demoUser = null;      /* {name,email} for this session only */
var demoAccount = null;   /* demo credentials kept only in page memory, never sent anywhere */
var remembered = null;    /* {name,email} if "remember me" was ticked, this session only */
var dataKey = "guest";
var userData = {};        /* per-user favourites + recent, in-session only */
var toastTimer = null;

function showToast(msg){
  var el=document.getElementById("toast");
  el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ el.classList.remove("show"); }, 3400);
}
function initialsOf(name){
  var parts=String(name||"T").trim().split(/\s+/);
  var out=(parts[0]?parts[0].charAt(0):"T")+(parts.length>1?parts[parts.length-1].charAt(0):"");
  return out.toUpperCase();
}
function updateAuthUI(){
  var btn=document.getElementById("authNavBtn");
  var chip=document.getElementById("userChip");
  if(!btn||!chip) return;
  btn.textContent=t("login");
  document.getElementById("logoutBtn").textContent=t("logout");
  if(demoUser){
    btn.style.display="none";
    chip.classList.add("show");
    document.getElementById("userAvatar").textContent=initialsOf(demoUser.name);
    document.getElementById("userName").textContent=demoUser.name.split(/\s+/)[0];
    chip.title=demoUser.name+" · "+demoUser.email;
  } else {
    btn.style.display="";
    chip.classList.remove("show");
    chip.title="";
  }
}
function saveUserData(){
  userData[dataKey]={favourites:Object.assign({},favourites), recent:recent.slice()};
}
function switchUserData(newKey, mergeCurrent){
  saveUserData();
  var prev=userData[dataKey];
  dataKey=newKey;
  var saved=userData[dataKey];
  if(saved){
    favourites=Object.assign({},saved.favourites);
    recent=saved.recent.slice();
    if(mergeCurrent && prev){
      Object.keys(prev.favourites).forEach(function(k){ favourites[k]=true; });
      prev.recent.forEach(function(r){
        if(!recent.some(function(x){return x.name===r.name})) recent.push(r);
      });
      recent=recent.slice(0,8);
    }
  } else if(mergeCurrent && prev){
    favourites=Object.assign({},prev.favourites);
    recent=prev.recent.slice();
  } else {
    favourites={}; recent=[];
  }
  renderCards(currentCat);
  renderRecent();
  syncResultFavBtn();
}
function setAuthMode(mode){
  authMode=mode==="signup"?"signup":"login";
  var isSignup=authMode==="signup";
  document.getElementById("tabLogin").classList.toggle("active",!isSignup);
  document.getElementById("tabSignup").classList.toggle("active",isSignup);
  document.getElementById("tabLogin").setAttribute("aria-pressed",!isSignup?"true":"false");
  document.getElementById("tabSignup").setAttribute("aria-pressed",isSignup?"true":"false");
  document.getElementById("tabLogin").textContent=t("login");
  document.getElementById("tabSignup").textContent=t("signup");
  document.getElementById("nameWrap").hidden=!isSignup;
  document.getElementById("authTitle").textContent=isSignup?t("createAccount"):t("welcomeBack");
  document.getElementById("authSubtitle").textContent=isSignup?t("signupSub"):t("loginSub");
  document.getElementById("authSubmit").textContent=isSignup?t("createDemo"):t("login");
  document.getElementById("authNameLabel").textContent=t("yourName");
  document.getElementById("authEmailLabel").textContent=t("email");
  document.getElementById("authPasswordLabel").textContent=t("password");
  document.getElementById("rememberLabel").textContent=t("remember");
  document.getElementById("guestBtn").textContent=t("continueGuest");
  document.getElementById("authOr").textContent=t("orWord");
  document.querySelector(".demo-note").textContent=t("demoNote");
  document.getElementById("authSmall").textContent=t("authSmall");
  var pw=document.getElementById("authPassword");
  pw.setAttribute("autocomplete", isSignup?"new-password":"current-password");
  document.getElementById("pwToggle").textContent = pw.type==="password" ? t("show") : t("hide");
  hideAuthError();
}
function showAuthError(msg){
  var el=document.getElementById("authError");
  el.textContent=msg; el.classList.add("show");
}
function hideAuthError(){
  var el=document.getElementById("authError");
  if(el){ el.textContent=""; el.classList.remove("show"); }
}
function openAuth(mode){
  setAuthMode(mode||"login");
  if(remembered){
    document.getElementById("authEmail").value=remembered.email||"";
    document.getElementById("authName").value=remembered.name||"";
    document.getElementById("authRemember").checked=true;
  }
  document.getElementById("authPassword").value="";
  document.getElementById("authOverlay").classList.add("open");
  navLinks.classList.remove("open");
  setTimeout(function(){
    var target = authMode==="signup" ? document.getElementById("authName") : document.getElementById("authEmail");
    target.focus();
  },60);
}
function closeAuth(){
  document.getElementById("authOverlay").classList.remove("open");
  document.getElementById("authPassword").value="";
}
document.getElementById("authNavBtn").addEventListener("click",function(){ openAuth("login"); });
document.getElementById("authClose").addEventListener("click",closeAuth);
document.getElementById("authOverlay").addEventListener("click",function(e){
  if(e.target===this) closeAuth();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape" && document.getElementById("authOverlay").classList.contains("open")) closeAuth();
});
document.getElementById("tabLogin").addEventListener("click",function(){ setAuthMode("login"); });
document.getElementById("tabSignup").addEventListener("click",function(){ setAuthMode("signup"); });
document.getElementById("pwToggle").addEventListener("click",function(){
  var pw=document.getElementById("authPassword");
  pw.type = pw.type==="password" ? "text" : "password";
  this.textContent = pw.type==="password" ? t("show") : t("hide");
  this.setAttribute("aria-label", pw.type==="password" ? "Show password" : "Hide password");
  pw.focus();
});
document.getElementById("guestBtn").addEventListener("click",function(){
  closeAuth();
  showToast("🧭 "+t("guestToast"));
});
document.getElementById("authForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("authName").value.trim();
  var email=document.getElementById("authEmail").value.trim().toLowerCase();
  var password=document.getElementById("authPassword").value;
  var remember=document.getElementById("authRemember").checked;
  if(authMode==="signup" && name.length<2){ showAuthError(t("errName")); document.getElementById("authName").focus(); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ showAuthError(t("errEmail")); document.getElementById("authEmail").focus(); return; }
  if(password.length<6){ showAuthError(t("errPassword")); document.getElementById("authPassword").focus(); return; }
  if(authMode==="login" && demoAccount && demoAccount.email===email && demoAccount.password!==password){
    showAuthError(t("errMismatch")); document.getElementById("authPassword").focus(); return;
  }
  if(authMode==="signup"){
    demoAccount={name:name, email:email, password:password};
  } else if(!demoAccount || demoAccount.email!==email){
    var guess=name || email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,function(c){return c.toUpperCase()});
    demoAccount={name:guess, email:email, password:password};
  }
  demoUser={name:demoAccount.name, email:email};
  remembered = remember ? {name:demoUser.name, email:email} : null;
  switchUserData(email, true);
  updateAuthUI();
  closeAuth();
  showToast("👋 "+t("welcomeToast")+", "+demoUser.name.split(/\s+/)[0]+"!");
});
document.getElementById("logoutBtn").addEventListener("click",function(){
  demoUser=null;
  if(!document.getElementById("authRemember").checked) remembered=null;
  switchUserData("guest", false);
  updateAuthUI();
  showToast("👋 "+t("logoutToast"));
});
updateAuthUI();
setAuthMode("login");

/* ---- Group Trip (demo, in-session only) ---- */
var companions = [];
var expenses = [];
var chatMsgs = [];
var taxiState = {km:12, vehicle:"Sedan", pickup:"", drop:""};
var TAXI_RATES = {
  "Hatchback":{base:80, perKm:14, seats:"4 seats"},
  "Sedan":{base:100, perKm:17, seats:"4 seats, more boot space"},
  "SUV":{base:150, perKm:22, seats:"6 seats"},
  "Innova":{base:200, perKm:28, seats:"6–7 seats, best for groups + luggage"}
};
function groupMembers(){ return ["You"].concat(companions); }
function taxiFare(dest){
  var r=TAXI_RATES[taxiState.vehicle]||TAXI_RATES.Sedan;
  var total=Math.round((r.base + r.perKm*taxiState.km)*metaFor(dest).tier/10)*10;
  var size=groupMembers().length;
  return {total:total, perPerson:Math.round(total/size), size:size};
}
function settlement(){
  var balance={};
  function add(name,amt){ balance[name]=(balance[name]||0)+amt; }
  expenses.forEach(function(e){
    add(e.paidBy, e.amount);
    var share=e.amount/e.split.length;
    e.split.forEach(function(m){ add(m,-share); });
  });
  var debtors=[], creditors=[];
  Object.keys(balance).forEach(function(name){
    var v=Math.round(balance[name]);
    if(v<-1) debtors.push({name:name, amt:-v});
    else if(v>1) creditors.push({name:name, amt:v});
  });
  debtors.sort(function(a,b){return b.amt-a.amt});
  creditors.sort(function(a,b){return b.amt-a.amt});
  var lines=[], i=0, j=0;
  while(i<debtors.length && j<creditors.length){
    var pay=Math.min(debtors[i].amt, creditors[j].amt);
    if(pay>1) lines.push({from:debtors[i].name, to:creditors[j].name, amt:pay});
    debtors[i].amt-=pay; creditors[j].amt-=pay;
    if(debtors[i].amt<=1) i++;
    if(creditors[j].amt<=1) j++;
  }
  return lines;
}
function groupHtml(dest){
  var info=reachInfo(dest);
  var members=groupMembers();
  var pickupOpts=[info.centre, info.station.split("—")[0].trim(), info.airport.split(",")[0].trim(), info.stayArea.split("/")[0].trim()];
  var dropOpts=[(dest.attractions&&dest.attractions[0]?dest.attractions[0][0]:dest.name+" centre"), info.centre, info.stayArea.split("/")[0].trim(), info.station.split("—")[0].trim()];
  if(pickupOpts.indexOf(taxiState.pickup)<0) taxiState.pickup=pickupOpts[0];
  if(dropOpts.indexOf(taxiState.drop)<0) taxiState.drop=dropOpts[0];
  var fare=taxiFare(dest);
  var totalExpenses=expenses.reduce(function(a,e){return a+e.amount},0);
  var settle=settlement();
  var dirsUrl="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(taxiState.pickup+", "+dest.name)
    +"&destination="+encodeURIComponent(taxiState.drop+", "+dest.name)+"&travelmode=driving";
  return '<div class="panel wide-panel"><h3><span class="ic">👥</span> '+esc(t("groupTitle"))+' — '+esc(dest.name)+'</h3>'
    +'<p class="demo-note">Session only · No booking, payment or message is sent.</p>'

    +'<h4 class="subhead" style="margin-top:4px">🧑‍🤝‍🧑 Travel companions ('+members.length+' in group)</h4>'
    +'<div class="group-form"><input type="text" id="companionName" placeholder="Companion name, e.g. Avni" aria-label="Companion name" maxlength="30">'
    +'<button type="button" class="add-btn" id="addCompanion">+ Add companion</button></div>'
    +'<div class="member-chips">'
    +members.map(function(m,i){
        return '<span class="member-chip"><span class="avatar">'+esc(initialsOf(m==="You"?(demoUser?demoUser.name:"You"):m))+'</span>'+esc(m)
          +(i>0?'<button type="button" data-remove-member="'+esc(m)+'" aria-label="Remove '+esc(m)+'">✕</button>':'')
          +'</span>';
      }).join("")
    +'</div>'
    +(companions.length===0?'<p class="weather-note">Taxi fare and expenses split automatically.</p>':'')

    +'<h4 class="subhead">🚖 Combined taxi estimator (estimate only)</h4>'
    +'<div class="taxi-grid">'
    +'<label>Pickup<select id="taxiPickup">'+pickupOpts.map(function(o){return '<option'+(o===taxiState.pickup?' selected':'')+'>'+esc(o)+'</option>'}).join("")+'</select></label>'
    +'<label>Drop<select id="taxiDrop">'+dropOpts.map(function(o){return '<option'+(o===taxiState.drop?' selected':'')+'>'+esc(o)+'</option>'}).join("")+'</select></label>'
    +'<label>Vehicle<select id="taxiVehicle">'+Object.keys(TAXI_RATES).map(function(v){
        return '<option value="'+v+'"'+(v===taxiState.vehicle?' selected':'')+'>'+v+' · '+TAXI_RATES[v].seats+'</option>'}).join("")+'</select></label>'
    +'<label>Approx. distance: <output id="taxiKmOut">'+taxiState.km+' km</output>'
    +'<input type="range" id="taxiKm" min="2" max="80" step="1" value="'+taxiState.km+'" aria-label="Taxi distance in kilometres"></label>'
    +'</div>'
    +'<div class="breakup"><div class="row"><span>🚖 '+esc(taxiState.vehicle)+' · '+taxiState.km+' km · '+esc(taxiState.pickup)+' → '+esc(taxiState.drop)+'</span><b>'+inr(fare.total)+'</b></div>'
    +'<div class="row total"><span>Per person split ('+fare.size+' people)</span><b>'+inr(fare.perPerson)+' / person</b></div></div>'
    +'<p class="estimate-note">Estimate only · Tolls/surge extra · Book via Ola, Uber or Rapido.</p>'
    +'<a class="maps-link" href="'+dirsUrl+'" target="_blank" rel="noopener">🗺️ Check live route on Google Maps →</a>'

    +'<h4 class="subhead">🧾 Expense splitter</h4>'
    +'<div class="group-form">'
    +'<select id="expCategory" aria-label="Expense category"><option>Hotel</option><option>Food</option><option>Taxi</option><option>Tickets</option><option>Other</option></select>'
    +'<input type="text" id="expDesc" placeholder="What was it for? e.g. Hotel 2 nights" aria-label="Expense description" maxlength="60">'
    +'<input type="number" id="expAmount" placeholder="₹ Amount" aria-label="Expense amount in rupees" min="1" max="1000000">'
    +'<select id="expPaidBy" aria-label="Paid by">'+members.map(function(m){return '<option>'+esc(m)+'</option>'}).join("")+'</select>'
    +'</div>'
    +'<div class="split-checks" aria-label="Split among"><span style="font-weight:800;align-self:center">Split among:</span>'
    +members.map(function(m){
        return '<label><input type="checkbox" data-split-member="'+esc(m)+'" checked aria-label="Split with '+esc(m)+'"> '+esc(m)+'</label>';
      }).join("")
    +'</div>'
    +'<button type="button" class="add-btn" id="addExpense">+ Add expense</button>'
    +'<div id="expenseList" style="margin-top:14px">'
    +(expenses.length===0
      ? '<p class="weather-note">No expenses yet.</p>'
      : expenses.map(function(e,idx){
          return '<div class="expense-row"><span><b>'+esc(e.category)+' — '+esc(e.desc)+'</b>'
            +'<small>Paid by '+esc(e.paidBy)+' · split: '+esc(e.split.join(", "))+'</small></span>'
            +'<span class="amt">'+inr(e.amount)+'</span>'
            +'<button type="button" class="del" data-del-expense="'+idx+'" aria-label="Delete expense '+esc(e.desc)+'">Delete</button></div>';
        }).join("")
        +'<div class="breakup"><div class="row total"><span>Total group expenses</span><b>'+inr(totalExpenses)+'</b></div></div>'
        +(settle.length
          ? settle.map(function(l){
              return '<div class="settle-row"><span>'+esc(l.from)+' pays '+esc(l.to)+'</span><span>'+inr(l.amt)+'</span></div>';
            }).join("")
          : '<div class="settle-row"><span>✅ All settled — nobody owes anything</span></div>'))
    +'</div>'

    +'<h4 class="subhead">💬 Group chat</h4>'
    +'<p class="weather-note" style="margin-bottom:12px">Session only · Messages are not delivered.</p>'
    +'<div class="chat-box" id="chatBox">'
    +(chatMsgs.length===0
      ? '<p class="chat-empty">No messages yet.</p>'
      : chatMsgs.map(function(m){
          return '<div class="chat-msg mine"><b>'+esc(m.from)+'</b><span>'+esc(m.text)+'</span></div>';
        }).join(""))
    +'</div>'
    +'<div class="quick-msgs">'
    +["🚉 Reached station","🏃 On my way","📍 Share live location","🍽️ Had lunch?","🚖 Booking a taxi"].map(function(q){
        return '<button type="button" data-quick="'+esc(q)+'">'+esc(q)+'</button>';
      }).join("")
    +'</div>'
    +'<div class="group-form"><input type="text" id="chatInput" placeholder="Type a message…" aria-label="Chat message" maxlength="300">'
    +'<button type="button" class="add-btn" id="sendChat">Send</button></div>'

    +'<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">'
    +'<button type="button" class="action-btn primary" id="copyGroupBtn">⧉ Copy group trip summary (with split)</button>'
    +'<span class="copy-feedback" id="groupCopyFeedback" aria-live="polite"></span></div>'
    +'</div>';
}
function refreshGroup(dest){
  var wrap=document.getElementById("groupSection");
  if(wrap){ wrap.innerHTML=groupHtml(dest); bindGroup(dest);
    var box=document.getElementById("chatBox");
    if(box) box.scrollTop=box.scrollHeight;
  }
}
function bindGroup(dest){
  var addBtn=document.getElementById("addCompanion");
  if(!addBtn) return;
  function addCompanion(){
    var inp=document.getElementById("companionName");
    var name=inp.value.trim().slice(0,30);
    if(name.length<2){ inp.focus(); showToast("Enter the companion's name (at least 2 characters)"); return; }
    if(groupMembers().some(function(m){return m.toLowerCase()===name.toLowerCase()})){
      showToast(name+" is already in the group"); return;
    }
    companions.push(name);
    refreshGroup(dest);
    showToast("👥 "+name+" joined the group — now "+groupMembers().length+" people");
  }
  addBtn.addEventListener("click",addCompanion);
  document.getElementById("companionName").addEventListener("keydown",function(e){
    if(e.key==="Enter"){ e.preventDefault(); addCompanion(); }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-remove-member]"),function(b){
    b.addEventListener("click",function(){
      var name=b.getAttribute("data-remove-member");
      companions=companions.filter(function(c){return c!==name});
      refreshGroup(dest);
    });
  });
  document.getElementById("taxiPickup").addEventListener("change",function(){ taxiState.pickup=this.value; refreshGroup(dest); });
  document.getElementById("taxiDrop").addEventListener("change",function(){ taxiState.drop=this.value; refreshGroup(dest); });
  document.getElementById("taxiVehicle").addEventListener("change",function(){ taxiState.vehicle=this.value; refreshGroup(dest); });
  document.getElementById("taxiKm").addEventListener("input",function(){
    taxiState.km=+this.value;
    document.getElementById("taxiKmOut").textContent=taxiState.km+" km";
  });
  document.getElementById("taxiKm").addEventListener("change",function(){ refreshGroup(dest); });

  document.getElementById("addExpense").addEventListener("click",function(){
    var desc=document.getElementById("expDesc").value.trim();
    var amount=Math.round(+document.getElementById("expAmount").value);
    var category=document.getElementById("expCategory").value;
    var paidBy=document.getElementById("expPaidBy").value;
    var split=[];
    Array.prototype.forEach.call(document.querySelectorAll("[data-split-member]"),function(c){
      if(c.checked) split.push(c.getAttribute("data-split-member"));
    });
    if(!desc){ showToast("Describe what the expense was for"); document.getElementById("expDesc").focus(); return; }
    if(!amount||amount<=0){ showToast("Enter a valid amount in ₹"); document.getElementById("expAmount").focus(); return; }
    if(split.length===0){ showToast("Select at least one person to split with"); return; }
    expenses.push({category:category, desc:desc.slice(0,60), amount:amount, paidBy:paidBy, split:split});
    refreshGroup(dest);
    showToast("🧾 Expense added: "+desc+" "+inr(amount));
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-del-expense]"),function(b){
    b.addEventListener("click",function(){
      expenses.splice(+b.getAttribute("data-del-expense"),1);
      refreshGroup(dest);
    });
  });

  function sendChat(text){
    var msg=(text||"").trim().slice(0,300);
    if(!msg) return;
    if(msg.indexOf("Share live location")>-1){
      msg="📍 Sharing live location (no real location is shared)";
    }
    chatMsgs.push({from:demoUser?demoUser.name.split(/\s+/)[0]:"You", text:msg});
    refreshGroup(dest);
  }
  document.getElementById("sendChat").addEventListener("click",function(){
    sendChat(document.getElementById("chatInput").value);
  });
  document.getElementById("chatInput").addEventListener("keydown",function(e){
    if(e.key==="Enter"){ e.preventDefault(); sendChat(this.value); }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-quick]"),function(b){
    b.addEventListener("click",function(){ sendChat(b.getAttribute("data-quick")); });
  });

  document.getElementById("copyGroupBtn").addEventListener("click",function(){
    var fare=taxiFare(dest);
    var total=expenses.reduce(function(a,e){return a+e.amount},0);
    var settle=settlement();
    var lines=[
      "👥 Group Trip — "+dest.name+", "+dest.state,
      "Group ("+groupMembers().length+" people): "+groupMembers().join(", "),
      "🚖 Taxi estimate: "+taxiState.vehicle+", "+taxiState.km+" km, "+taxiState.pickup+" → "+taxiState.drop
        +" = "+inr(fare.total)+" total, "+inr(fare.perPerson)+" per person (estimate only, not a booking)"
    ];
    if(expenses.length){
      lines.push("🧾 Expenses (total "+inr(total)+"):");
      expenses.forEach(function(e){
        lines.push("  • "+e.category+" — "+e.desc+": "+inr(e.amount)+" (paid by "+e.paidBy+", split: "+e.split.join(", ")+")");
      });
      lines.push(settle.length ? "💸 Settlement:" : "✅ All settled");
      settle.forEach(function(l){ lines.push("  • "+l.from+" pays "+l.to+" "+inr(l.amt)); });
    } else {
      lines.push("🧾 No expenses added yet.");
    }
    lines.push("— Travel Explorer (group planner, estimates only)");
    var feedback=document.getElementById("groupCopyFeedback");
    function done(ok){ if(feedback) feedback.textContent=ok?t("copied"):t("copyFail"); }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(lines.join("\n")).then(function(){done(true)}).catch(function(){fallbackCopy(lines.join("\n"),done)});
    } else { fallbackCopy(lines.join("\n"),done); }
  });
}

/* ---- Events & Festivals (typical annual timing, verify exact dates) ---- */
var eventFilter = "All";
var EVENTS = {
"Indore":[
 ["Rang Panchami Ger","Rajwada & old city streets",3,"March (Holi week)","Festival","Free to watch","Huge colour procession with water cannons — Indore's most famous celebration."],
 ["Malwa Utsav","Lal Bagh Palace grounds",5,"Usually May","Culture","Entry varies","Folk dance, music, crafts and food from across the Malwa region."],
 ["Ahilya Utsav","Rajwada / Maheshwar (day trip)",5,"May–June","Culture","Mostly free","Celebrations honouring Ahilya Bai Holkar, Indore's beloved queen."],
 ["Sarafa Night Market","Sarafa Bazaar",0,"Every night, year-round","Food","Pay for what you eat","The jewellery market turns into a street-food festival after 9 PM."]],
"Delhi":[
 ["Republic Day Parade","Kartavya Path",1,"26 January","Culture","Free on TV; stands ticketed","India's grandest parade — book stand passes well in advance if attending."],
 ["India Art Fair","NSIC Grounds, Okhla",2,"Usually February","Culture","Paid tickets","South Asia's biggest art fair with galleries from around the world."],
 ["Qutub Festival","Qutub Minar complex",11,"Nov–Dec","Music","Entry varies","Classical and Sufi performances against the lit-up Qutub Minar."],
 ["Dilli Haat","INA / Pitampura / Janakpuri",0,"Year-round, daily","Food","Small entry fee","Crafts and food stalls from every Indian state in one open-air market."]],
"Mumbai":[
 ["Kala Ghoda Arts Festival","Kala Ghoda, Fort",2,"Usually February","Culture","Mostly free","Street art, music, theatre and food in Mumbai's art district."],
 ["Ganesh Chaturthi","Lalbaug, Girgaon Chowpatty & citywide",9,"Aug–Sep (Bhadrapada)","Festival","Free to watch","Ten days of pandals and processions ending in sea immersions."],
 ["Mumbai Film Festival (MAMI)","Cinemas across the city",10,"Usually Oct–Nov","Culture","Paid passes","India's premier film festival with world cinema premieres."],
 ["Bandra Fair","Mount Mary Church, Bandra",9,"September","Festival","Free entry","Week-long fair around the Mount Mary feast with food stalls."]],
"Jaipur":[
 ["Jaipur Literature Festival","Clarks Amer / festival venues",1,"Usually Jan–Feb","Culture","Free general entry; some passes paid","The world's largest free literary festival — authors, debates, music."],
 ["Gangaur Festival","Old City procession routes",4,"Mar–Apr","Festival","Free to watch","Women carry Gauri idols in colourful processions through the old city."],
 ["Teej Festival","Old City / Tripolia Bazaar",8,"Jul–Aug (monsoon)","Festival","Free to watch","Swings, henna, ghewar and a royal Teej procession."],
 ["Diwali Lighting","Johari & Bapu Bazaar",10,"Oct–Nov (Diwali)","Festival","Free","The pink city bazaars glow with lights and decorations."]],
"Goa":[
 ["Goa Carnival","Panjim, Margao, Vasco, Mapusa",2,"Usually February","Festival","Free to watch","Float parades, music and dancing — Goa's Portuguese-era carnival."],
 ["Shigmo Festival","Panjim & towns across Goa",3,"March (Holi time)","Festival","Free to watch","Traditional Goan spring festival with folk parades."],
 ["Sao Joao","Villages across Goa, especially Siolim",6,"24 June","Festival","Free","Feast of St. John — flower crowns and jumping into wells/ponds."],
 ["IFFI — Intl Film Festival of India","Panjim",11,"Usually November","Culture","Delegate passes (paid)","India's official international film festival by the Mandovi."],
 ["Arpora Saturday Night Market","Arpora, North Goa",0,"Nov–Apr season, Saturdays","Food","Entry varies","Food, live music and shopping under the stars (seasonal)."]],
"Manali":[
 ["Manali Winter Carnival","Mall Road & Manu Rangshala",1,"Usually Jan–Feb","Culture","Mostly free","Snow-season cultural shows, food stalls and competitions."],
 ["Hadimba Devi Festival","Hadimba Temple, Dhungri",5,"May","Festival","Free","Local deity celebrations with traditional music and dance."],
 ["Kullu Dussehra","Dhalpur Maidan, Kullu (40 km)",10,"October (Dussehra)","Festival","Free to watch","Week-long gathering of deities from across the Kullu valley."],
 ["Losar (Tibetan New Year)","Monasteries in Manali",2,"Usually February","Festival","Free","Prayers and celebrations at the Tibetan monasteries."]],
"Varanasi":[
 ["Dev Deepawali","All ghats on the Ganga",11,"Nov (Kartik Purnima)","Festival","Free; boat rides paid","Millions of diyas light up the ghats — book a boat early."],
 ["Mahashivratri","Kashi Vishwanath & ghats",2,"Feb–Mar","Festival","Free","Shiva's city celebrates all night with processions and aarti."],
 ["Ganga Mahotsav","Rajendra Prasad Ghat",11,"Usually November","Music","Mostly free","Classical music and dance on the riverfront."],
 ["Subah-e-Banaras","Assi Ghat",0,"Every morning, year-round","Culture","Free","Sunrise aarti, yoga and classical music to start the day."]],
"Bengaluru":[
 ["Lalbagh Flower Show","Lalbagh Botanical Garden",1,"January (Republic Day week)","Culture","Paid entry","Massive themed flower displays in the glass house."],
 ["Lalbagh Flower Show (Independence)","Lalbagh Botanical Garden",8,"August (Independence week)","Culture","Paid entry","The second big flower show of the year."],
 ["Karaga Festival","Dharmaraya Temple, old Bengaluru",4,"Usually April","Festival","Free to watch","Centuries-old night procession balancing the sacred Karaga."],
 ["Bangalore Literature Festival","City venues",12,"Usually December","Culture","Mostly free","Authors, panels and book stalls across a weekend."]],
"Hyderabad":[
 ["Bonalu","Mahankali temples, old city",7,"Jul–Aug (Ashada)","Festival","Free","Colourful goddess festival with decorated pots and processions."],
 ["Bathukamma","Tank Bund & neighbourhoods",10,"Sep–Oct (Navratri)","Festival","Free","Women arrange flower stacks and sing around them."],
 ["Hyderabad Literary Festival","City venues",1,"Usually January","Culture","Mostly free","Writers and artists from India and abroad."],
 ["Numaish Exhibition","Nampally Exhibition Grounds",1,"Jan–Feb","Culture","Paid entry","46-day all-India industrial exhibition — shopping and food."]],
"Chennai":[
 ["Margazhi Music Season","Sabhas across Mylapore & city",12,"Dec–Jan","Music","Many free; some ticketed","The world's largest classical music festival season."],
 ["Pongal","Citywide; Marina & temples",1,"Mid-January","Festival","Free","Harvest festival — kolams, pongal pots and temple visits."],
 ["Chennai Intl Film Festival","City cinemas",12,"Usually December","Culture","Paid passes","World cinema screenings across the city."],
 ["Mylapore Festival","Mylapore temple streets",1,"Usually January","Culture","Free","Kolam contests, heritage walks and street performances."]],
"Kolkata":[
 ["Durga Puja","Pandals across the city",10,"Sep–Oct (Sharad Navratri)","Festival","Free pandal-hopping","UNESCO-listed festival — the whole city becomes an art gallery."],
 ["Kolkata Book Fair","Central Park, Salt Lake",1,"Jan–Feb","Culture","Free entry","One of the world's largest book fairs."],
 ["Kolkata Intl Film Festival","Nandan & city cinemas",11,"Nov–Dec","Culture","Passes","Bengal's beloved film festival, inaugurated with fanfare."],
 ["Poila Boishakh","Citywide",4,"Mid-April","Festival","Free","Bengali New Year — new clothes, sweets and haal khata."]],
"Udaipur":[
 ["Mewar Festival / Gangaur","Lake Pichola & old city",4,"Mar–Apr","Festival","Free to watch","Processions and cultural shows celebrating spring and Gauri."],
 ["Udaipur World Music Festival","City venues",2,"Usually February","Music","Mostly free","Folk and world musicians perform by the lakes."],
 ["Shilpgram Crafts Fair","Shilpgram village",12,"Usually December","Culture","Paid entry","Crafts, folk dance and food from across India."],
 ["Teej Festival","Old City",8,"Jul–Aug","Festival","Free to watch","Monsoon festival processions in the old city."]],
"Rishikesh":[
 ["International Yoga Festival","Parmarth Niketan Ashram",3,"Usually March","Culture","Paid registration","Yoga teachers and seekers from 100+ countries by the Ganga."],
 ["Ganga Dussehra","Triveni Ghat",6,"May–June","Festival","Free","Celebration of the Ganga's descent, with special aarti."],
 ["Mahashivratri","Neelkanth Mahadev (day trip) & ghats",2,"Feb–Mar","Festival","Free","Pilgrims walk to Neelkanth temple through the hills."],
 ["Evening Ganga Aarti","Triveni Ghat / Parmarth Niketan",0,"Every evening, year-round","Culture","Free","Fire aarti on the riverbank at dusk — arrive 30 min early."]],
"Agra":[
 ["Taj Mahotsav","Shilpgram, near Taj Mahal",2,"Usually February","Culture","Paid entry","10-day crafts, food and cultural festival near the Taj."],
 ["Ram Barat","Old city procession routes",10,"Sep–Oct (Navratri)","Festival","Free to watch","Grand Ram wedding procession through Agra's streets."],
 ["Bateshwar Fair","Bateshwar (nearby, ~70 km)",11,"Oct–Nov","Festival","Free entry","One of India's oldest cattle and cultural fairs by the Yamuna."],
 ["Taj at Sunrise","Taj Mahal east gate",0,"Year-round, daily (closed Fridays)","Culture","Monument ticket (paid)","Not an event, but sunrise entry is Agra's daily spectacle."]],
"Pune":[
 ["Ganesh Festival","Dagdusheth & city pandals",9,"Aug–Sep","Festival","Free pandal-hopping","Pune's biggest celebration — historic public Ganpati mandals."],
 ["Pune Intl Film Festival","City cinemas",1,"Usually January","Culture","Paid passes","World and Marathi cinema screenings."],
 ["Sawai Gandharva Music Festival","Maharashtriya Mandal grounds",12,"Usually December","Music","Paid tickets","Legendary Indian classical music festival."],
 ["Pune Festival","City venues",9,"Usually September","Culture","Entry varies","Dance, music and cultural programmes during Ganesh season."]]
};
var TOURISM_LINKS = {
"Indore":["MP Tourism","https://www.mptourism.com/"],
"Delhi":["Delhi Tourism","https://delhitourism.gov.in/"],
"Mumbai":["Maharashtra Tourism","https://www.maharashtratourism.gov.in/"],
"Jaipur":["Rajasthan Tourism","https://www.tourism.rajasthan.gov.in/"],
"Goa":["Goa Tourism","https://goa-tourism.com/"],
"Manali":["Himachal Tourism","https://himachaltourism.gov.in/"],
"Varanasi":["UP Tourism","https://uptourism.gov.in/"],
"Bengaluru":["Karnataka Tourism","https://karnatakatourism.org/"],
"Hyderabad":["Telangana Tourism","https://www.telanganatourism.gov.in/"],
"Chennai":["Tamil Nadu Tourism","https://www.tamilnadutourism.tn.gov.in/"],
"Kolkata":["West Bengal Tourism","https://wbtourism.gov.in/"],
"Udaipur":["Rajasthan Tourism","https://www.tourism.rajasthan.gov.in/"],
"Rishikesh":["Uttarakhand Tourism","https://uttarakhandtourism.gov.in/"],
"Agra":["UP Tourism","https://uptourism.gov.in/"],
"Pune":["Maharashtra Tourism","https://www.maharashtratourism.gov.in/"]
};
function eventsFor(dest){
  return EVENTS[dest.name] || [
    ["Local weekly haat / market","Main market area of "+dest.name,0,"Weekly, year-round","Food","Pay for what you buy","Ask locals which day the weekly market happens — best place for local food and crafts."],
    ["Temple / town festivals","Main temple and town centre",0,"Through the year","Festival","Mostly free","Most towns celebrate Navratri, Diwali, Holi and local deity festivals — ask at your hotel for dates."],
    ["Cultural evenings","Town hall / main ground",0,"Seasonal","Culture","Entry varies","Check local notice boards and the search link below for current shows."]
  ];
}
function eventsHtml(dest){
  var now=new Date().getMonth()+1;
  var monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var all=eventsFor(dest);
  var list=all.filter(function(e){
    if(eventFilter==="All") return true;
    if(eventFilter==="This month") return e[2]===0 || e[2]===now;
    return e[4]===eventFilter;
  });
  var chips=["All","This month","Festival","Music","Food","Culture"].map(function(c){
    var label=c==="This month" ? "📅 This month ("+monthNames[now-1]+")" : c;
    return '<button type="button" data-event-filter="'+c+'" class="'+(eventFilter===c?'active':'')+'" aria-pressed="'+(eventFilter===c)+'">'+label+'</button>';
  }).join("");
  var cards=list.length ? list.map(function(e){
      var happening=(e[2]===0||e[2]===now);
      return '<article class="event-card">'
        +'<div class="event-top"><span class="event-cat">'+esc(e[4])+'</span>'
        +(happening?'<span class="event-now">● Happening now / this month</span>':'')
        +'</div><h4>'+esc(e[0])+'</h4>'
        +'<p class="event-meta">📍 '+esc(e[1])+'<br>🗓️ Typical time: '+esc(e[3])+'<br>🎟️ '+esc(e[5])+'</p>'
        +'<p>'+esc(e[6])+'</p></article>';
    }).join("")
    : '<p class="weather-note" style="grid-column:1/-1">No events in this category. Try “All”.</p>';
  var tourism=TOURISM_LINKS[dest.name];
  return '<div class="panel wide-panel"><h3><span class="ic">🎉</span> Events &amp; Festivals — '+esc(dest.name)+'</h3>'
    +'<p class="weather-note" style="margin-bottom:14px">Typical annual timing. Exact dates change yearly — verify before planning.</p>'
    +'<div class="filters" style="margin-bottom:18px" role="group" aria-label="Filter events">'+chips+'</div>'
    +'<div class="event-grid">'+cards+'</div>'
    +'<div style="display:flex;gap:18px;flex-wrap:wrap">'
    +'<a class="maps-link" href="https://www.google.com/search?q='+encodeURIComponent(dest.name+" events today")+'" target="_blank" rel="noopener">🔎 Search live events in '+esc(dest.name)+' →</a>'
    +(tourism?'<a class="maps-link" href="'+tourism[1]+'" target="_blank" rel="noopener">🏛️ '+esc(tourism[0])+' (official) →</a>':'')
    +'</div>'
    +'<p class="disclaimer">Typical timing only. Confirm dates and tickets on official sites.</p>'
    +'</div>';
}
function bindEvents(dest){
  Array.prototype.forEach.call(document.querySelectorAll("[data-event-filter]"),function(b){
    b.addEventListener("click",function(){
      eventFilter=b.getAttribute("data-event-filter");
      var wrap=document.getElementById("eventsSection");
      if(wrap){ wrap.innerHTML=eventsHtml(dest); bindEvents(dest); }
    });
  });
}

/* Fill food / reach / events / season data for expanded destinations */
(function hydrateExtraDestinations(){
  var LANG_BY_STATE={
    "West Bengal":["Bengali","bengali"],"Sikkim":["Nepali / Hindi","hindi"],
    "Meghalaya":["Khasi / English","hindi"],"Assam":["Assamese","hindi"],
    "Kerala":["Malayalam","hindi"],"Puducherry":["Tamil","tamil"],
    "Tamil Nadu":["Tamil","tamil"],"Karnataka":["Kannada","kannada"],
    "Andhra Pradesh":["Telugu","telugu"],"Punjab":["Punjabi","hindi"],
    "Chandigarh":["Hindi / Punjabi","hindi"],"Himachal Pradesh":["Hindi (Pahari flavour)","hindi"],
    "Ladakh":["Ladakhi / Hindi","hindi"],"Jammu & Kashmir":["Kashmiri / Urdu / Hindi","hindi"],
    "Rajasthan":["Hindi (Marwari flavour)","hindi"],"Gujarat":["Gujarati","hindi"],
    "Madhya Pradesh":["Hindi","hindi"],"Maharashtra":["Marathi","marathi"],
    "Uttar Pradesh":["Hindi","hindi"],"Bihar":["Hindi (Bhojpuri flavour)","hindi"],
    "Jharkhand":["Hindi","hindi"],"Odisha":["Odia","hindi"],
    "Uttarakhand":["Hindi (Garhwali/Kumaoni flavour)","hindi"],
    "Tripura":["Bengali","bengali"],"Manipur":["Manipuri (Meiteilon)","hindi"],
    "Mizoram":["Mizo / English","hindi"],"Nagaland":["Nagamese / English","hindi"],
    "Arunachal Pradesh":["Hindi / tribal languages","hindi"],"Chhattisgarh":["Hindi (Chhattisgarhi flavour)","hindi"]
  };
  var TOURISM_BY_STATE={
    "West Bengal":["West Bengal Tourism","https://wbtourism.gov.in/"],
    "Sikkim":["Sikkim Tourism","https://www.sikkimtourism.gov.in/"],
    "Meghalaya":["Meghalaya Tourism","https://www.meghalayatourism.in/"],
    "Assam":["Assam Tourism","https://tourism.assam.gov.in/"],
    "Kerala":["Kerala Tourism","https://www.keralatourism.org/"],
    "Puducherry":["Puducherry Tourism","https://tourism.py.gov.in/"],
    "Tamil Nadu":["Tamil Nadu Tourism","https://www.tamilnadutourism.tn.gov.in/"],
    "Karnataka":["Karnataka Tourism","https://karnatakatourism.org/"],
    "Andhra Pradesh":["Andhra Pradesh Tourism","https://aptourism.gov.in/"],
    "Punjab":["Punjab Tourism","https://punjabtourism.punjab.gov.in/"],
    "Chandigarh":["Chandigarh Tourism","https://chandigarhtourism.gov.in/"],
    "Himachal Pradesh":["Himachal Tourism","https://himachaltourism.gov.in/"],
    "Ladakh":["Ladakh Tourism","https://www.ladakhtourism.gov.in/"],
    "Jammu & Kashmir":["J&K Tourism","https://www.jktourism.jk.gov.in/"],
    "Rajasthan":["Rajasthan Tourism","https://www.tourism.rajasthan.gov.in/"],
    "Gujarat":["Gujarat Tourism","https://www.gujarattourism.com/"],
    "Madhya Pradesh":["MP Tourism","https://www.mptourism.com/"],
    "Maharashtra":["Maharashtra Tourism","https://www.maharashtratourism.gov.in/"],
    "Uttar Pradesh":["UP Tourism","https://uptourism.gov.in/"],
    "Bihar":["Bihar Tourism","https://tourism.bihar.gov.in/"],
    "Jharkhand":["Jharkhand Tourism","https://tourism.jharkhand.gov.in/"],
    "Odisha":["Odisha Tourism","https://odishatourism.gov.in/"],
    "Uttarakhand":["Uttarakhand Tourism","https://uttarakhandtourism.gov.in/"],
    "Tripura":["Tripura Tourism","https://tripuratourism.gov.in/"],
    "Manipur":["Manipur Tourism","https://manipurtourism.gov.in/"],
    "Mizoram":["Mizoram Tourism","https://tourism.mizoram.gov.in/"],
    "Nagaland":["Nagaland Tourism","https://tourism.nagaland.gov.in/"],
    "Arunachal Pradesh":["Arunachal Tourism","https://arunachaltourism.com/"],
    "Chhattisgarh":["Chhattisgarh Tourism","https://cgtourism.choice.gov.in/"]
  };
  DESTINATIONS.forEach(function(d){
    if(!d._extra) return;
    var x=d._extra;
    META[d.name]={months:x[8],tier:x[9]};
    var veg=x[11].split(","), nonveg=x[12].split(",");
    FOOD[d.name]={
      veg:{dishes:veg,
        areas:x[13]+" and the main market food lanes",
        jain:"Jain and no onion-garlic options vary — ask before ordering; larger restaurants usually oblige.",
        sweet:"Ask locals for the famous sweet shop near "+x[13].split(" and ")[0],
        meals:[veg[0]+" with chai",veg[1]||veg[0]+" at a family restaurant",(veg[2]||veg[0])+" for dinner"]},
      nonveg:{dishes:nonveg,
        areas:x[13]+" restaurants and main market eateries",
        sweet:"Local sweets after dinner",
        meals:[nonveg[2]||nonveg[0],nonveg[0]+" for lunch",(nonveg[1]||nonveg[0])+" for dinner"]}
    };
    REACH[d.name]={
      station:"Nearest major railway station for "+d.name+" — check IRCTC for live trains",
      airport:"Nearest airport to "+d.name+" — check flights to the closest big city",
      centre:x[13].split(" and ")[0],
      walk:d.attractions.map(function(){return "Check map for distance from centre";}),
      walkNote:"Walk the central area around "+x[13].split(" and ")[0]+"; use auto/cab for sights beyond ~2 km.",
      stayArea:x[13],
      local:"Auto ~₹40–120 for short rides; local bus ~₹10–50; cab apps where available ~₹150–400. Agree fares before rides."
    };
    var ev=x[14];
    EVENTS[d.name]=[
      [ev[0],d.name+" and nearby venues",ev[1],ev[2],ev[3],"Entry varies",ev[4]],
      ["Weekly market day","Main market, "+d.name,0,"Weekly, year-round","Food","Pay for what you buy","Ask locals which day the weekly haat happens — best for local food and crafts."]
    ];
    if(LANG_BY_STATE[d.state]) LANG_INFO[d.name]=LANG_BY_STATE[d.state];
    if(TOURISM_BY_STATE[d.state]) TOURISM_LINKS[d.name]=TOURISM_BY_STATE[d.state];
    delete d._extra;
  });
})();

/* ---- Find a Travel Buddy (demo profiles, in-session only) ---- */
var BUDDY_INTERESTS = ["Beaches","Food","Photography","Trekking","Temples","Nightlife","Cafes","History","Yoga","Shopping","Road trips","Budget travel"];
var BUDDY_LOOKING = ["Travel partner","Taxi share","Hotel share","Sightseeing buddy"];
var DEMO_BUDDIES = [
 {id:"b1",name:"Priya S.",age:24,from:"Pune",dest:"Goa",start:9,days:4,interests:["Beaches","Food","Photography"],looking:["Travel partner","Taxi share"],budget:"Comfort",group:1,womenOnly:true,
  note:"First solo Goa trip. Want beach mornings, Fontainhas cafes and one Dudhsagar day. Prefer meeting other women travellers first."},
 {id:"b2",name:"Rohan M.",age:26,from:"Bengaluru",dest:"Goa",start:11,days:3,interests:["Beaches","Nightlife","Road trips"],looking:["Taxi share","Sightseeing buddy"],budget:"Budget",group:2,
  note:"Two of us landing at Mopa. Happy to share airport taxi to Baga and split a scooter-friendly sightseeing day."},
 {id:"b3",name:"Sneha K.",age:23,from:"Indore",dest:"Goa",start:16,days:5,interests:["Food","Cafes","Photography","Budget travel"],looking:["Hotel share","Travel partner"],budget:"Budget",group:1,womenOnly:true,
  note:"South Goa, slow travel. Looking to share a clean hostel/hotel room near Palolem and hunt veg food spots."},
 {id:"b4",name:"Arjun V.",age:28,from:"Delhi",dest:"Goa",start:23,days:4,interests:["History","Food","Beaches"],looking:["Sightseeing buddy"],budget:"Comfort",group:1,
  note:"Old Goa churches, Panjim heritage walk and beach sunsets. Daytime plans only, early nights."},
 {id:"b5",name:"Kavya R.",age:25,from:"Hyderabad",dest:"Manali",start:12,days:5,interests:["Trekking","Photography","Cafes"],looking:["Travel partner","Taxi share"],budget:"Comfort",group:1,womenOnly:true,
  note:"Solang + Sissu day trip, Old Manali cafes. Want to share cab costs and not trek alone."},
 {id:"b6",name:"Vikram T.",age:29,from:"Jaipur",dest:"Manali",start:19,days:4,interests:["Road trips","Trekking","Budget travel"],looking:["Taxi share","Hotel share"],budget:"Budget",group:2,
  note:"Driving up from Chandigarh with a friend. Two seats free for the hill drive, fuel split equally."},
 {id:"b7",name:"Ananya D.",age:24,from:"Kolkata",dest:"Jaipur",start:8,days:3,interests:["History","Shopping","Photography"],looking:["Sightseeing buddy","Taxi share"],budget:"Budget",group:1,
  note:"Amber Fort at opening time, Johari Bazaar bargaining partner wanted. Pure-veg food stops please."},
 {id:"b8",name:"Kabir S.",age:27,from:"Mumbai",dest:"Jaipur",start:15,days:2,interests:["History","Food"],looking:["Travel partner"],budget:"Premium",group:1,
  note:"Weekend heritage trip — City Palace, Hawa Mahal, one good rooftop dinner. Happy to split a guide."},
 {id:"b9",name:"Meera J.",age:26,from:"Chennai",dest:"Rishikesh",start:10,days:4,interests:["Yoga","Temples","Cafes"],looking:["Travel partner","Hotel share"],budget:"Budget",group:1,womenOnly:true,
  note:"Sunrise yoga, Ganga aarti, one rafting morning with a certified operator. Women-only group preferred."},
 {id:"b10",name:"Dev P.",age:25,from:"Ahmedabad",dest:"Varanasi",start:14,days:3,interests:["Temples","Photography","Food"],looking:["Sightseeing buddy","Taxi share"],budget:"Budget",group:1,
  note:"Sunrise boat ride split, ghat walk end to end, kachori breakfast. Camera-friendly slow mornings."},
 {id:"b11",name:"Ishita N.",age:24,from:"Delhi",dest:"Udaipur",start:18,days:3,interests:["Photography","History","Cafes"],looking:["Travel partner","Hotel share"],budget:"Comfort",group:1,womenOnly:true,
  note:"Lake Pichola sunset boat, City Palace, rooftop dinner. Looking for a woman travel partner to share stay."},
 {id:"b12",name:"Nikhil B.",age:30,from:"Pune",dest:"Mumbai",start:6,days:2,interests:["Food","History","Nightlife"],looking:["Sightseeing buddy"],budget:"Comfort",group:1,
  note:"Elephanta ferry, Fort heritage walk, Marine Drive sunset. Local train tips welcome."}
];
var MEET_POINTS = {
"Goa":["Church Square, Panjim — busy, central, daytime","Baga Beach near the lifeguard tower — meet in daylight, not late night","Madgaon / Thivim station main entrance — CCTV and crowds"],
"Manali":["Mall Road near the HRTC bus stand — the town's busiest spot","Hadimba Temple entrance, Dhungri — daytime","Old Manali main cafe street — sit at a cafe, not a room"],
"Jaipur":["Hawa Mahal front, Badi Chaupar — crowded and central","Jaipur Junction main entrance","Johari Bazaar main crossing — daytime shopping crowd"],
"Rishikesh":["Triveni Ghat steps — busy at aarti time","Laxman Jhula bridge entrance — constant footfall","Tapovan main road cafe strip — daytime"],
"Varanasi":["Dashashwamedh Ghat top steps — very crowded, safe","Godowlia crossing — central, auto stand nearby","Varanasi Junction main entrance"],
"Udaipur":["Lal Ghat steps by Lake Pichola — daytime","City Palace ticket counter area","Fateh Sagar promenade — evening crowd"],
"Mumbai":["Gateway of India plaza — crowds and police presence","Churchgate station main entrance","Marine Drive promenade near a lifeguard post — daytime/sunset"],
"Indore":["Rajwada front square — the city's busiest spot","56 Dukan food street entrance","Indore Junction main entrance"],
"Delhi":["Connaught Place inner circle — busy and well-lit","New Delhi station main entrance (Paharganj side)","India Gate lawns near the main gate — daytime"],
"Hyderabad":["Charminar front plaza — daytime crowd","Hussain Sagar / Tank Bund promenade","Hyderabad Deccan station main entrance"],
"Chennai":["Marina Beach lighthouse end — morning crowd","Mylapore Kapaleeshwarar Temple entrance","Chennai Central main entrance"],
"Kolkata":["Park Street / Esplanade metro entrance","Victoria Memorial main gate","Howrah station main concourse"],
"Bengaluru":["MG Road metro station entrance","Cubbon Park central library steps — daytime","KSR Bengaluru station main entrance"],
"Agra":["Taj Mahal east gate ticket area — daytime","Sadar Bazaar main crossing","Agra Cantt station main entrance"],
"Pune":["FC Road, outside a busy cafe — daytime","Pune Junction main entrance","Shaniwar Wada main gate"]
};
var myTrip = null;
var buddyFilter = {dest:"All", looking:"All", interest:"All", date:"", womenOnly:false};
var buddyStatus = {};
var buddyChats = {};
var activeChatId = null;
var buddyReplyIdx = 0;

function buddyDate(offset){
  var d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()+offset); return d;
}
function fmtBuddyDate(d){
  return d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
}
function buddyRange(p){
  return {start:buddyDate(p.start), end:buddyDate(p.start+p.days-1)};
}
function overlapDays(aStart,aEnd,bStart,bEnd){
  var s=Math.max(aStart.getTime(),bStart.getTime()), e=Math.min(aEnd.getTime(),bEnd.getTime());
  return e<s ? 0 : Math.round((e-s)/86400000)+1;
}
function matchScore(p){
  if(!myTrip || myTrip.dest!==p.dest) return null;
  var r=buddyRange(p);
  var ov=overlapDays(myTrip.start,myTrip.end,r.start,r.end);
  var shared=p.interests.filter(function(i){return myTrip.interests.indexOf(i)>-1}).length;
  var lookShared=p.looking.filter(function(l){return myTrip.looking.indexOf(l)>-1}).length;
  var score=40 + (ov>0?Math.min(30,10+ov*5):0) + Math.min(20,shared*7) + Math.min(10,lookShared*5);
  return Math.min(98,score);
}
function visibleBuddies(){
  var list=DEMO_BUDDIES.filter(function(p){
    if(buddyStatus[p.id]==="blocked") return false;
    if(buddyFilter.dest!=="All" && p.dest!==buddyFilter.dest) return false;
    if(buddyFilter.looking!=="All" && p.looking.indexOf(buddyFilter.looking)<0) return false;
    if(buddyFilter.interest!=="All" && p.interests.indexOf(buddyFilter.interest)<0) return false;
    if(buddyFilter.womenOnly && !p.womenOnly) return false;
    if(buddyFilter.date){
      var d=new Date(buddyFilter.date+"T00:00:00");
      if(!isNaN(d)){
        var r=buddyRange(p);
        var near=overlapDays(new Date(d.getTime()-3*86400000),new Date(d.getTime()+3*86400000),r.start,r.end);
        if(!near) return false;
      }
    }
    return true;
  });
  list.sort(function(a,b){
    var sa=matchScore(a), sb=matchScore(b);
    if(sa!=null||sb!=null) return (sb||0)-(sa||0);
    return a.start-b.start;
  });
  return list;
}
function meetPointsFor(destName){
  return MEET_POINTS[destName] || [
    destName+" main railway/bus station entrance — crowds and CCTV",
    destName+" central market / main chowk — meet in daytime at a busy cafe",
    "A well-known public landmark in "+destName+" — never a hotel room or empty street"
  ];
}
function buddyCardHtml(p){
  var r=buddyRange(p);
  var score=matchScore(p);
  var st=buddyStatus[p.id];
  var action;
  if(st==="connected"){
    action='<button type="button" class="add-btn" data-buddy-chat="'+p.id+'">💬 Open sample chat</button>';
  } else if(st==="pending"){
    action='<button type="button" class="add-btn" disabled>⏳ Request sent — waiting…</button>';
  } else {
    action='<button type="button" class="add-btn" data-buddy-connect="'+p.id+'">🤝 Send connect request</button>';
  }
  return '<article class="buddy-card">'
    +'<div class="buddy-top"><span class="buddy-avatar" aria-hidden="true">'+esc(initialsOf(p.name))+'</span>'
    +'<div><h4>'+esc(p.name)+'<span class="demo-badge">SAMPLE</span></h4>'
    +'<div class="sub">Age '+p.age+' · from '+esc(p.from)+' · group of '+p.group+(p.womenOnly?' · prefers women-only group':'')+'</div></div>'
    +(score!=null?'<span class="match-badge">'+score+'%<br>match</span>':'')
    +'</div>'
    +'<div class="buddy-meta">'
    +'<span>📍 Going to '+esc(p.dest)+'</span>'
    +'<span>🗓️ '+fmtBuddyDate(r.start)+' – '+fmtBuddyDate(r.end)+' ('+p.days+' days)</span>'
    +'<span>💰 '+esc(p.budget)+' style</span>'
    +p.looking.map(function(l){return '<span class="look">🔎 '+esc(l)+'</span>'}).join("")
    +p.interests.map(function(i){return '<span>'+esc(i)+'</span>'}).join("")
    +'</div>'
    +'<p class="buddy-note-text">“'+esc(p.note)+'”</p>'
    +'<div class="buddy-actions">'+action
    +'<button type="button" class="ghost-btn" data-buddy-report="'+p.id+'">Report</button>'
    +'<button type="button" class="ghost-btn" data-buddy-block="'+p.id+'">Block</button>'
    +'</div></article>';
}
function buddyChatHtml(){
  if(!activeChatId) return "";
  var p=DEMO_BUDDIES.filter(function(x){return x.id===activeChatId})[0];
  if(!p || buddyStatus[p.id]!=="connected") return "";
  var msgs=buddyChats[p.id]||[];
  var meet=meetPointsFor(p.dest);
  return '<div class="buddy-chat" id="buddyChat">'
    +'<div class="buddy-chat-head"><span class="buddy-avatar" aria-hidden="true">'+esc(initialsOf(p.name))+'</span>'
    +'<div><h4>'+esc(p.name)+'<span class="demo-badge">SAMPLE</span></h4>'
    +'<p>Going to '+esc(p.dest)+' · '+fmtBuddyDate(buddyRange(p).start)+' – '+fmtBuddyDate(buddyRange(p).end)+' · No phone/email is shared</p></div>'
    +'<span class="spacer"><button type="button" class="ghost-btn" data-buddy-report="'+p.id+'">Report</button>'
    +'<button type="button" class="ghost-btn" data-buddy-block="'+p.id+'">Block</button></span></div>'
    +'<div class="buddy-chat-body">'
    +'<p class="demo-note" style="margin:0">💬 Sample chat · Automatic replies · Never share OTP, money, address or ID photos.</p>'
    +'<div class="chat-box" id="buddyChatBox">'
    +msgs.map(function(m){
        return '<div class="chat-msg'+(m.from==="me"?" mine":"")+'"><b>'+esc(m.from==="me"?"You":p.name)+'</b><span>'+esc(m.text)+'</span>'
          +(m.demo?'<span class="demo-tag">Automatic reply (not a real person)</span>':'')+'</div>';
      }).join("")
    +'</div>'
    +'<div class="quick-msgs">'
    +["Hi! I am going to "+p.dest+" too. Shall we plan together?",
      "Can we do a quick video call before meeting?",
      "Let us meet at a public place in daytime.",
      "Want to share a taxi and split the fare?",
      "Want to share a hotel/hostel and split?"].map(function(q){
        return '<button type="button" data-buddy-quick="'+esc(q)+'">'+esc(q)+'</button>';
      }).join("")
    +'</div>'
    +'<div class="group-form"><input type="text" id="buddyChatInput" placeholder="Type a message…" aria-label="Message to travel buddy" maxlength="300">'
    +'<button type="button" class="add-btn" id="buddyChatSend">Send</button></div>'
    +'<div class="meet-box"><h5>📍 Safe public meeting points in '+esc(p.dest)+'</h5><ul>'
    +meet.map(function(m){return '<li>'+esc(m)+'</li>'}).join("")
    +'</ul><p class="estimate-note">Daylight only · Tell family · Keep your own transport ready.</p></div>'
    +'<div class="buddy-actions">'
    +'<button type="button" class="add-btn" data-buddy-addgroup="'+p.id+'">👥 Add to Group Trip &amp; split expenses</button>'
    +'<button type="button" class="ghost-btn" data-buddy-taxisplit="'+p.id+'" style="flex:1;min-width:190px;color:var(--orange);border-color:var(--orange)">🚖 Add shared-taxi estimate to splitter</button>'
    +'</div>'
    +'</div></div>';
}
function buddyFormHtml(){
  var destOpts=DESTINATIONS.map(function(d){
    return '<option'+(myTrip&&myTrip.dest===d.name?' selected':'')+'>'+esc(d.name)+'</option>';
  }).join("");
  var today=buddyDate(0), defStart=myTrip?myTrip.start:buddyDate(10), defEnd=myTrip?myTrip.end:buddyDate(13);
  function iso(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  return '<div class="panel"><h3><span class="ic">🧳</span> Post your trip</h3>'
    +'<form class="buddy-form" id="buddyForm" novalidate>'
    +'<div class="two"><label>Destination<select id="bfDest" aria-label="Destination">'+destOpts+'</select></label>'
    +'<label>Travelling from<input type="text" id="bfFrom" placeholder="e.g. Indore" maxlength="40" value="'+esc(myTrip?myTrip.from:(originPlace?originPlace.name:""))+'"></label></div>'
    +'<div class="two"><label>Start date<input type="date" id="bfStart" min="'+iso(today)+'" value="'+iso(defStart)+'"></label>'
    +'<label>End date<input type="date" id="bfEnd" min="'+iso(today)+'" value="'+iso(defEnd)+'"></label></div>'
    +'<label>Looking for</label><div class="check-chips" id="bfLooking">'
    +BUDDY_LOOKING.map(function(l){
        var on=myTrip?myTrip.looking.indexOf(l)>-1:(l==="Travel partner"||l==="Taxi share");
        return '<label><input type="checkbox" value="'+esc(l)+'"'+(on?' checked':'')+'> '+esc(l)+'</label>';
      }).join("")+'</div>'
    +'<label>Interests</label><div class="check-chips" id="bfInterests">'
    +BUDDY_INTERESTS.map(function(i){
        var on=myTrip&&myTrip.interests.indexOf(i)>-1;
        return '<label><input type="checkbox" value="'+esc(i)+'"'+(on?' checked':'')+'> '+esc(i)+'</label>';
      }).join("")+'</div>'
    +'<div class="two"><label>Budget style<select id="bfBudget">'
    +["Budget","Comfort","Premium"].map(function(s){
        return '<option'+((myTrip?myTrip.budget:"Comfort")===s?' selected':'')+'>'+s+'</option>';
      }).join("")+'</select></label>'
    +'<label>Your group size<select id="bfGroup">'
    +[1,2,3,4,5].map(function(n){
        return '<option value="'+n+'"'+((myTrip?myTrip.group:1)===n?' selected':'')+'>'+n+(n===1?' (solo)':' people')+'</option>';
      }).join("")+'</select></label></div>'
    +'<label>Short note<textarea id="bfNote" maxlength="220" placeholder="e.g. Beach mornings, veg food, early nights. Happy to share airport taxi.">'+esc(myTrip?myTrip.note:"")+'</textarea></label>'
    +'<label class="age-check"><input type="checkbox" id="bfAge"><span>I am 18+ and I will meet only in a public place, after a video call first.</span></label>'
    +'<button type="submit" class="add-btn" style="min-height:54px">'+(myTrip?'Update my trip &amp; refresh matches':'Post trip &amp; find matches')+'</button>'
    +'</form>'
    +(myTrip?'<div class="my-trip"><h4>✅ Your trip is posted (this session only)</h4>'
      +'<p><b>'+esc(myTrip.dest)+'</b> · '+fmtBuddyDate(myTrip.start)+' – '+fmtBuddyDate(myTrip.end)
      +' · from '+esc(myTrip.from||"—")+' · '+esc(myTrip.budget)+' · group of '+myTrip.group
      +'<br>Looking for: '+esc(myTrip.looking.join(", "))
      +(myTrip.interests.length?'<br>Interests: '+esc(myTrip.interests.join(", ")):'')
      +(myTrip.note?'<br>“'+esc(myTrip.note)+'”':'')+'</p>'
      +'<div class="buddy-actions" style="margin-top:12px"><button type="button" class="ghost-btn" id="bfDelete">Remove my post</button></div></div>':'')
    +'</div>';
}
function buddyBrowseHtml(){
  var list=visibleBuddies();
  var destOpts='<option value="All">All destinations</option>'+DESTINATIONS.map(function(d){
    return '<option value="'+esc(d.name)+'"'+(buddyFilter.dest===d.name?' selected':'')+'>'+esc(d.name)+'</option>';
  }).join("");
  return '<div><div class="buddy-filters">'
    +'<label>Destination<select id="fltDest" aria-label="Filter by destination">'+destOpts+'</select></label>'
    +'<label>Looking for<select id="fltLooking" aria-label="Filter by looking for"><option value="All">Any</option>'
    +BUDDY_LOOKING.map(function(l){return '<option'+(buddyFilter.looking===l?' selected':'')+'>'+esc(l)+'</option>'}).join("")+'</select></label>'
    +'<label>Interest<select id="fltInterest" aria-label="Filter by interest"><option value="All">Any</option>'
    +BUDDY_INTERESTS.map(function(i){return '<option'+(buddyFilter.interest===i?' selected':'')+'>'+esc(i)+'</option>'}).join("")+'</select></label>'
    +'<label>Travelling around<input type="date" id="fltDate" value="'+esc(buddyFilter.date)+'" aria-label="Filter by travel date"></label>'
    +'</div>'
    +'<label class="remember" style="margin-bottom:16px"><input type="checkbox" id="fltWomen"'+(buddyFilter.womenOnly?' checked':'')+'> Women-only groups only</label>'
    +'<p class="weather-note" style="margin:0 0 14px" aria-live="polite">'+list.length+' sample traveller'+(list.length===1?'':'s')+' found'
    +(myTrip?' · sorted by match with your '+esc(myTrip.dest)+' trip':' · post your trip to see match scores')+'</p>'
    +(list.length?'<div class="buddy-grid">'+list.map(buddyCardHtml).join("")+'</div>'
      :'<div class="buddy-empty"><div style="font-size:2rem;margin-bottom:8px">🧭</div><b>No sample travellers match these filters.</b><br>Try another destination or clear the date.</div>')
    +buddyChatHtml()
    +'</div>';
}
function safetyHtml(){
  var cards=[
    ["📍","Meet in public, in daylight","Busy public place, never a room or home. Keep your own way back."],
    ["📹","Video call first","Match the person to the profile. Refusal or rushing = walk away."],
    ["🔐","Share nothing sensitive","No OTP, bank details, address, ID photos or advance money."],
    ["👨‍👩‍👧","Tell family your plan","Share dates, meeting place and hotel. Check in daily."],
    ["🛡️","Women travellers","Women-only filter, daytime plans, own cab. Leave if uncomfortable."],
    ["🚨","Report, block, emergency","Report/block stops contact. Emergency in India: 112."]
  ];
  return '<h3 style="font-size:1.25rem;margin:30px 0 4px">🛡️ Stay safe with strangers</h3>'
    +'<div class="safety-grid">'+cards.map(function(c){
        return '<div class="safety-card"><div class="sic">'+c[0]+'</div><h4>'+esc(c[1])+'</h4><p>'+esc(c[2])+'</p></div>';
      }).join("")+'</div>';
}
function renderBuddies(keepScroll){
  var app=document.getElementById("buddyApp");
  if(!app) return;
  var y=window.scrollY;
  app.innerHTML='<p class="buddy-note"><b>Sample profiles (not real people)</b> · Real matching needs verified users · Session only · No contact details · 18+</p>'
    +'<div class="buddy-layout">'+buddyFormHtml()+buddyBrowseHtml()+'</div>'
    +safetyHtml();
  bindBuddies();
  var box=document.getElementById("buddyChatBox");
  if(box) box.scrollTop=box.scrollHeight;
  if(keepScroll) window.scrollTo(0,y);
}
function checkedValues(containerId){
  var out=[];
  Array.prototype.forEach.call(document.querySelectorAll("#"+containerId+" input:checked"),function(c){ out.push(c.value); });
  return out;
}
function buddyById(id){ return DEMO_BUDDIES.filter(function(p){return p.id===id})[0]; }
function addBuddyToGroup(p, withTaxi){
  var first=p.name.split(" ")[0];
  if(!groupMembers().some(function(m){return m.toLowerCase()===first.toLowerCase()})){
    companions.push(first);
  }
  if(withTaxi){
    var dest=findBuiltIn(p.dest);
    var fare=dest?taxiFare(dest):{total:taxiState.km*17+100};
    var desc="Shared taxi with "+first+" in "+p.dest+"";
    if(!expenses.some(function(e){return e.desc===desc})){
      expenses.push({category:"Taxi",desc:desc,amount:fare.total,paidBy:"You",split:["You",first]});
    }
    showToast("🚖 Taxi estimate "+inr(fare.total)+" added — split: you + "+first+" pay "+inr(Math.round(fare.total/2))+" each");
  } else {
    showToast("👥 "+first+" added to your Group Trip — expenses will split automatically");
  }
  if(lastResult && resultEl.classList.contains("show")){
    refreshGroup(lastResult.dest);
    var gs=document.getElementById("groupSection");
    if(gs) gs.scrollIntoView({behavior:"smooth",block:"start"});
  } else {
    search(p.dest);
  }
}
function sendBuddyMsg(p,text){
  var msg=(text||"").trim().slice(0,300);
  if(!msg) return;
  if(!buddyChats[p.id]) buddyChats[p.id]=[];
  buddyChats[p.id].push({from:"me",text:msg});
  renderBuddies(true);
  var replies=[
    "Hi! Great — I am heading to "+p.dest+" around the same dates. A video call first sounds perfect.",
    "Public place in daytime works for me. The meeting points listed below look good.",
    "Taxi share sounds smart — let us add it to the splitter so the fare is clear for both of us.",
    "I prefer keeping plans flexible. Let us fix one daytime plan and decide the rest after we meet safely."
  ];
  setTimeout(function(){
    if(buddyStatus[p.id]!=="connected") return;
    buddyChats[p.id].push({from:"them",demo:true,text:replies[buddyReplyIdx%replies.length]});
    buddyReplyIdx++;
    renderBuddies(true);
  },1100);
}
function bindBuddies(){
  var form=document.getElementById("buddyForm");
  if(form) form.addEventListener("submit",function(e){
    e.preventDefault();
    var dest=document.getElementById("bfDest").value;
    var from=document.getElementById("bfFrom").value.trim().slice(0,40);
    var start=new Date(document.getElementById("bfStart").value+"T00:00:00");
    var end=new Date(document.getElementById("bfEnd").value+"T00:00:00");
    var looking=checkedValues("bfLooking");
    var interests=checkedValues("bfInterests");
    if(isNaN(start)||isNaN(end)){ showToast("Pick your travel dates"); return; }
    if(end<start){ showToast("End date is before start date — fix the dates"); return; }
    if(start<buddyDate(0)){ showToast("Start date is in the past — pick an upcoming date"); return; }
    if(!looking.length){ showToast("Select what you are looking for"); return; }
    if(!document.getElementById("bfAge").checked){ showToast("Please confirm you are 18+ and will meet safely"); return; }
    myTrip={dest:dest,from:from,start:start,end:end,looking:looking,interests:interests,
      budget:document.getElementById("bfBudget").value,
      group:+document.getElementById("bfGroup").value,
      note:document.getElementById("bfNote").value.trim().slice(0,220)};
    buddyFilter.dest=dest; buddyFilter.date=""; buddyFilter.looking="All"; buddyFilter.interest="All";
    renderBuddies(true);
    showToast("🧳 Trip posted — showing travellers going to "+dest);
    var app=document.getElementById("buddyApp");
    if(app) app.scrollIntoView({behavior:"smooth",block:"start"});
  });
  var del=document.getElementById("bfDelete");
  if(del) del.addEventListener("click",function(){
    myTrip=null; renderBuddies(true); showToast("Your trip post was removed");
  });
  function onFilter(id,key){
    var el=document.getElementById(id);
    if(el) el.addEventListener("change",function(){ buddyFilter[key]=el.value; renderBuddies(true); });
  }
  onFilter("fltDest","dest"); onFilter("fltLooking","looking");
  onFilter("fltInterest","interest"); onFilter("fltDate","date");
  var women=document.getElementById("fltWomen");
  if(women) women.addEventListener("change",function(){ buddyFilter.womenOnly=women.checked; renderBuddies(true); });

  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-connect]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(b.getAttribute("data-buddy-connect"));
      if(!p) return;
      buddyStatus[p.id]="pending";
      renderBuddies(true);
      showToast("🤝 Sample request to "+p.name+" (nothing is sent)");
      setTimeout(function(){
        if(buddyStatus[p.id]!=="pending") return;
        buddyStatus[p.id]="connected";
        activeChatId=p.id;
        if(!buddyChats[p.id]) buddyChats[p.id]=[{from:"them",demo:true,
          text:"Hi! I accepted your request. I am going to "+p.dest+" too — video call first, then meet at a public place?"}];
        renderBuddies(true);
        showToast("✅ "+p.name+" accepted (simulated) — sample chat is open");
        var chat=document.getElementById("buddyChat");
        if(chat) chat.scrollIntoView({behavior:"smooth",block:"center"});
      },1800);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-chat]"),function(b){
    b.addEventListener("click",function(){
      activeChatId=b.getAttribute("data-buddy-chat");
      renderBuddies(true);
      var chat=document.getElementById("buddyChat");
      if(chat) chat.scrollIntoView({behavior:"smooth",block:"center"});
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-block]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(b.getAttribute("data-buddy-block"));
      if(!p) return;
      buddyStatus[p.id]="blocked";
      if(activeChatId===p.id) activeChatId=null;
      renderBuddies(true);
      showToast("🚫 "+p.name+" blocked — profile hidden, chat closed");
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-report]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(b.getAttribute("data-buddy-report"));
      if(!p) return;
      showToast("⚠️ Report noted on this page only for "+p.name+" — use Block to stop all contact");
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-addgroup]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(b.getAttribute("data-buddy-addgroup"));
      if(p) addBuddyToGroup(p,false);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-taxisplit]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(b.getAttribute("data-buddy-taxisplit"));
      if(p) addBuddyToGroup(p,true);
    });
  });
  var send=document.getElementById("buddyChatSend");
  var chatInput=document.getElementById("buddyChatInput");
  if(send&&chatInput){
    send.addEventListener("click",function(){
      var p=buddyById(activeChatId); if(p) sendBuddyMsg(p,chatInput.value);
    });
    chatInput.addEventListener("keydown",function(e){
      if(e.key==="Enter"){ e.preventDefault(); var p=buddyById(activeChatId); if(p) sendBuddyMsg(p,chatInput.value); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-buddy-quick]"),function(b){
    b.addEventListener("click",function(){
      var p=buddyById(activeChatId); if(p) sendBuddyMsg(p,b.getAttribute("data-buddy-quick"));
    });
  });
}
function buddyCtaHtml(dest){
  var count=DEMO_BUDDIES.filter(function(p){return p.dest===dest.name && buddyStatus[p.id]!=="blocked"}).length;
  return '<div class="buddy-cta"><div><h3>🤝 Going to '+esc(dest.name)+'?</h3>'
    +'<p>'+(count?count+' sample traveller'+(count===1?' is':'s are')+' heading there too. ':'')
    +'Match, chat, and share a taxi or hotel.</p></div>'
    +'<button type="button" class="add-btn" id="buddyCtaBtn" data-dest="'+esc(dest.name)+'">Find a travel buddy →</button></div>';
}
function bindBuddyCta(dest){
  var btn=document.getElementById("buddyCtaBtn");
  if(!btn) return;
  btn.addEventListener("click",function(){
    buddyFilter.dest=DESTINATIONS.some(function(d){return d.name===dest.name})?dest.name:"All";
    renderBuddies(false);
    document.getElementById("buddies").scrollIntoView({behavior:"smooth",block:"start"});
    var sel=document.getElementById("bfDest");
    if(sel && buddyFilter.dest!=="All") sel.value=dest.name;
  });
}
renderBuddies(false);
renderSurprise();
renderFestivalCalendar();
renderRewards();
renderPlanner();
renderMultiCity();
renderBucket();
renderVisaInsurance();
bindVoiceSearch();
bindArModal();

