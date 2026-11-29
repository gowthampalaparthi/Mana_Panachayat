/* ==========================================================================
   ANDHRA PRADESH DISTRICTS & PLACES OFFICIAL DATASET (ALL 26 DISTRICTS)
   Complete official reorganized districts of Andhra Pradesh with authentic
   local specialty heritage, iconic places, GI tag designations, high-resolution
   photos, rich historical/cultural explanations, and tailored visual design themes.
   ========================================================================== */

const AP_DISTRICTS_DATA = [
  // 1. ALLURI SITHARAMA RAJU
  {
    id: "alluri-sitharama-raju",
    name: "Alluri Sitharama Raju",
    nameTe: "అల్లూరి సీతారామరాజు",
    headquarters: "Paderu",
    headquartersTe: "పాడేరు",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Paderu", "Rampachodavaram"],
    mandalsCount: 22,
    keyMandals: [
      {
        id: "paderu",
        name: "Paderu",
        nameTe: "పాడేరు",
        villages: ["Paderu (HQ)", "Minumuluru", "Kinchumanda", "Dokuluru", "Vanabhasingi"]
      },
      {
        id: "araku-valley",
        name: "Araku Valley",
        nameTe: "అరకు లోయ",
        villages: ["Araku (HQ)", "Padmapuram", "Chompi", "Madagada", "Sunkarametta"]
      },
      {
        id: "ramyachodavaram",
        name: "Rampachodavaram",
        nameTe: "రంపచోడవరం",
        villages: ["Rampachodavaram (HQ)", "Bandapalli", "Foulks Peta", "Devipatnam"]
      }
    ],
    placeDetails: {
      placeName: "Araku Valley & Borra Caves",
      placeNameTe: "అరకు లోయ & బొర్రా గుహలు",
      specialty: "Araku Valley Arabica Coffee & Misty Hills Agro-Forestry",
      specialtyTe: "అరకు అరబికా కాఫీ & తూర్పు కనుమల అటవీ సంస్కృతి",
      tag: "Official GI Tag No. 637",
      category: "Agro-Forestry & GI Coffee",
      photo: "images/araku.jpg",
      photoAlt: "Scenic view of Araku Valley coffee plantation amidst misty Eastern Ghats hills",
      photoCaption: "Misty terraced coffee plantations under silver oak trees in Araku Valley, Eastern Ghats.",
      whyFamous: "Perched at an elevation of 900 to 1,400 meters in the verdant Eastern Ghats, Araku Valley is globally acclaimed for its exquisite Arabica coffee, cultivated organically under the natural shade of silver oak trees by indigenous tribal farmer cooperatives. The region is equally celebrated for the million-year-old Borra limestone caves featuring dramatic stalactites and stalagmites, the vibrant Dhimsa tribal folk dance, and cool year-round mountain climate.",
      whyFamousTe: "సముద్ర మట్టానికి 900 నుండి 1,400 మీటర్ల ఎత్తులో ఉన్న అరకు లోయ ప్రపంచ ప్రసిద్ధి చెందిన సేంద్రీయ అరబికా కాఫీకి నిలయం. గిరిజన రైతులు సహజమైన సిల్వర్ ఓక్ నీడలో పండించే ఈ కాఫీకి అధికారిక భౌగోళిక గుర్తింపు (GI Tag No. 637) లభించింది. మిలియన్ల సంవత్సరాల క్రితం ఏర్పడిన బొర్రా గుహలు, పద్మాపురం ఉద్యానవనాలు మరియు ధింసా గిరిజన నృత్య సంస్కృతికి ఈ ప్రాంతం ఎంతో ప్రసిద్ధి.",
      keyHighlights: [
        { icon: "☕", label: "Arabica Coffee (GI Tag No. 637)", desc: "Shade-grown by tribal farmers, exported worldwide" },
        { icon: "🦇", label: "Borra Caves", desc: "Million-year-old limestone karst formations at 705m depth" },
        { icon: "💃", label: "Dhimsa Dance Heritage", desc: "Authentic indigenous rhythm celebrated during Chaitra festivals" },
        { icon: "🌲", label: "Padmapuram Botanical Gardens", desc: "Historic WWII tree houses and hanging flower canopies" }
      ],
      theme: {
        primary: "#3E2723",
        primaryLight: "#D7CCC8",
        secondary: "#5D4037",
        accent: "#8D6E63",
        gradient: "linear-gradient(135deg, #1b0f0a 0%, #3e2723 50%, #6d4c41 100%)",
        badgeBg: "#efebe9",
        badgeText: "#3e2723",
        cardBorder: "#bcaaa4",
        patternType: "coffee-beans",
        motifIcon: "☕",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M8 13C8 10.8 9.8 9 12 9H26C28.2 9 30 10.8 30 13V22C30 26.4 26.4 30 22 30H16C11.6 30 8 26.4 8 22V13Z" fill="#3e2723"/><path d="M30 15H33C34.7 15 36 16.3 36 18C36 19.7 34.7 21 33 21H30V15Z" stroke="#3e2723" stroke-width="2.5"/><path d="M6 34H34" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/><path d="M14 5C14 5 13 7 15 8" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/><path d="M19 4C19 4 18 6 20 7" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/><path d="M24 5C24 5 23 7 25 8" stroke="#a1887f" stroke-width="2" stroke-linecap="round"/></svg>`
      }
    }
  },

  // 2. ANAKAPALLI
  {
    id: "anakapalli",
    name: "Anakapalli",
    nameTe: "అనకాపల్లి",
    headquarters: "Anakapalli",
    headquartersTe: "అనకాపల్లి",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Anakapalli", "Narsipatnam"],
    mandalsCount: 24,
    keyMandals: [
      {
        id: "anakapalli",
        name: "Anakapalli",
        nameTe: "అనకాపల్లి",
        villages: ["Anakapalli Rural", "Thummapala", "Koduru", "Sankaram", "Papayya Santhapalem"]
      },
      {
        id: "chodavaram",
        name: "Chodavaram",
        nameTe: "చోడవరం",
        villages: ["Chodavaram (HQ)", "Govada", "Lakshmipuram", "Gajapathinagaram"]
      },
      {
        id: "narsipatnam",
        name: "Narsipatnam",
        nameTe: "నర్సీపట్నం",
        villages: ["Narsipatnam Rural", "Balighattam", "Pedaboddepalli", "Cheedigummala"]
      }
    ],
    placeDetails: {
      placeName: "Etikoppaka & Bojjannakonda",
      placeNameTe: "ఏటికొప్పాక & బొజ్జన్నకొండ",
      specialty: "Etikoppaka Lacquer Wooden Toys (Koyya Bommalu - GI) & Bellam Market",
      specialtyTe: "ఏటికొప్పాక చెక్క బొమ్మలు (జీఐ) & ప్రసిద్ధ బెల్లం మార్కెట్",
      tag: "Official GI Tag No. 93",
      category: "Traditional Handicraft & Lacquerware",
      photo: "images/etikoppaka.jpg",
      photoAlt: "Vibrant handcrafted Etikoppaka lacquer wooden toys and artisan lathe work",
      photoCaption: "Hand-turned Ankudu wood toys coated with non-toxic botanical lacquer in Etikoppaka village.",
      whyFamous: "Etikoppaka, situated gracefully on the banks of the Varaha River, is world-famous for its 400-year-old traditional wood-turning craft known as 'Koyya Bommalu'. Artisans shape locally harvested Ankudu wood on hand lathes and impart glossy, vibrant colors using 100% natural, non-toxic lacquer infused with botanical dyes like turmeric, indigo, and acacia seeds. Anakapalli is also home to Asia's second-largest regulated jaggery market and the 4th-century BCE Buddhist rock-cut monasteries at Bojjannakonda.",
      whyFamousTe: "వరాహ నదీ తీరంలోని ఏటికొప్పాక గ్రామం 400 ఏళ్ల సంప్రదాయ అంకుడు చెక్క లక్క బొమ్మలకు ప్రసిద్ధి. పసుపు, నీలిమందు, చెట్ల బెరడుల వంటి సహజ వనరులతో తయారయ్యే సహజ రంగులు వాడటంతో ఈ బొమ్మలకు అంతర్జాతీయ గుర్తింపు (GI Tag No. 93) లభించింది. అలాగే ఆసియాలోనే రెండవ అతిపెద్ద బెల్లం మార్కెట్ మరియు బౌద్ధ పురాతత్వ క్షేత్రమైన బొజ్జన్నకొండ ఇక్కడి ప్రధాన ఆకర్షణలు.",
      keyHighlights: [
        { icon: "🎨", label: "Etikoppaka Toys (GI Tag No. 93)", desc: "100% eco-friendly plant-dyed wooden toys and artifacts" },
        { icon: "🍯", label: "Asia's 2nd Largest Bellam Market", desc: "Regulated golden lump jaggery trade fed by sugarcane deltas" },
        { icon: "☸️", label: "Bojjannakonda Buddhist Monasteries", desc: "3rd-4th Century BCE rock-cut monolithic stupas and caves" },
        { icon: "🪵", label: "Ankudu Wood Craft Guilds", desc: "Generations of Master craftspersons preserving lathe artistry" }
      ],
      theme: {
        primary: "#C62828",
        primaryLight: "#FFEBEE",
        secondary: "#F9A825",
        accent: "#2E7D32",
        gradient: "linear-gradient(135deg, #b71c1c 0%, #e65100 50%, #f9a825 100%)",
        badgeBg: "#fff8e1",
        badgeText: "#b71c1c",
        cardBorder: "#ffe082",
        patternType: "lacquer-toys",
        motifIcon: "🎨",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="12" r="7" fill="#f9a825"/><path d="M13 20H27L29 34H11L13 20Z" fill="#c62828"/><circle cx="20" cy="24" r="3" fill="#2e7d32"/><line x1="20" y1="34" x2="20" y2="38" stroke="#f9a825" stroke-width="3"/></svg>`
      }
    }
  },

  // 3. ANANTHAPURAMU
  {
    id: "ananthapuramu",
    name: "Ananthapuramu",
    nameTe: "అనంతపురం",
    headquarters: "Anantapur",
    headquartersTe: "అనంతపురం",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Anantapur", "Guntakal", "Kalyandurg"],
    mandalsCount: 31,
    keyMandals: [
      {
        id: "anantapur",
        name: "Anantapur Rural",
        nameTe: "అనంతపురం రూరల్",
        villages: ["Kudair", "Raptadu", "Itikalapalli", "Kakkalapalle", "Alamuru"]
      },
      {
        id: "guntakal",
        name: "Guntakal",
        nameTe: "గుంతకల్లు",
        villages: ["Guntakal Rural", "Kasapuram", "Dhonekallu", "Nagasamudram"]
      },
      {
        id: "tadipatri",
        name: "Tadipatri",
        nameTe: "తాడిపత్రి",
        villages: ["Tadipatri Rural", "Sajjala Dinne", "Vanganoor", "Alur"]
      }
    ],
    placeDetails: {
      placeName: "Lepakshi & Ananthapuramu",
      placeNameTe: "లేపాక్షి & అనంతపురం",
      specialty: "Lepakshi Monolithic Nandi & Hanging Pillar Architecture",
      specialtyTe: "లేపాక్షి ఏకశిలా నంది & వేలాడే స్తంభం అద్భుతం",
      tag: "16th-Century Vijayanagara Heritage",
      category: "Architectural Marvel & Heritage",
      photo: "images/lepakshi.jpg",
      photoAlt: "Intricate monolithic carved stone pillars inside Lepakshi Veerabhadra Temple",
      photoCaption: "Monolithic granite pillared hall of the 16th-century Veerabhadra Temple at Lepakshi.",
      whyFamous: "Lepakshi stands as one of India's greatest archaeological treasures, constructed in the 16th century by the Vijayanagara governors Virupanna and Veeranna. It is world-renowned for the legendary 'Hanging Pillar' that does not rest on the floor, the monolithic Nandi bull carved out of a single enormous granite boulder, and celestial frescoes decorating the ceiling. The district is also India's largest rainfed groundnut agriculture hub spanning historic red soils.",
      whyFamousTe: "లేపాక్షి 16వ శతాబ్దపు విజయనగర శిల్పకళా వైభవానికి నిలువుటద్దం. భూమిని తాకకుండా నిలబడే అద్భుతమైన 'వేలాడే స్తంభం', ఒకే నల్లరాతితో చెక్కిన అతిపెద్ద ఏకశిలా నంది మరియు పైకప్పుపై ఉండే సహజసిద్ధమైన కుడ్య చిత్రాలు ప్రపంచ ప్రసిద్ధి గాంచాయి. భారతదేశంలోనే అత్యధికంగా వర్షాధార వేరుశనగ పండించే ఎర్రనేలల జిల్లాగా అనంతపురం ఖ్యాతి గడించింది.",
      keyHighlights: [
        { icon: "🏛️", label: "Hanging Pillar Wonder", desc: "Acoustic and architectural mystery from 1530 CE" },
        { icon: "🐂", label: "Monolithic Nandi Bull", desc: "One of India's largest single-granite rock carvings (4.5m tall)" },
        { icon: "🎨", label: "Vijayanagara Ceiling Frescoes", desc: "Magnificent natural mineral paintings depicting epic lore" },
        { icon: "🥜", label: "Groundnut Agriculture Capital", desc: "Vast semi-arid red soil tracts producing premium kernels" }
      ],
      theme: {
        primary: "#37474F",
        primaryLight: "#ECEFF1",
        secondary: "#BF360C",
        accent: "#78909C",
        gradient: "linear-gradient(135deg, #263238 0%, #37474f 50%, #bf360c 100%)",
        badgeBg: "#efebe9",
        badgeText: "#bf360c",
        cardBorder: "#b0bec5",
        patternType: "granite-stone",
        motifIcon: "🏛️",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="20" height="4" fill="#37474f"/><rect x="14" y="12" width="12" height="20" fill="#78909c"/><rect x="8" y="32" width="24" height="4" fill="#37474f"/><line x1="14" y1="20" x2="26" y2="20" stroke="#bf360c" stroke-width="2"/></svg>`
      }
    }
  },

  // 4. ANNAMAYYA
  {
    id: "annamayya",
    name: "Annamayya",
    nameTe: "అన్నమయ్య",
    headquarters: "Rayachoti",
    headquartersTe: "రాయచోటి",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Rayachoti", "Madanapalle", "Rajampeta"],
    mandalsCount: 30,
    keyMandals: [
      {
        id: "rayachoti",
        name: "Rayachoti",
        nameTe: "రాయచోటి",
        villages: ["Rayachoti Rural", "Masapeta", "Sibyala", "Galiveedu"]
      },
      {
        id: "madanapalle",
        name: "Madanapalle",
        nameTe: "మదనపల్లె",
        villages: ["Madanapalle Rural", "Kollabylu", "Ponnetipalem", "Valasapalle"]
      },
      {
        id: "rajampeta",
        name: "Rajampeta",
        nameTe: "రాజంపేట",
        villages: ["Rajampeta Rural", "Tallapaka", "Utukur", "Mannur"]
      }
    ],
    placeDetails: {
      placeName: "Tallapaka & Horsley Hills",
      placeNameTe: "తాళ్లపాక & హార్స్లీ హిల్స్",
      specialty: "Saint Composer Annamacharya Heritage & Horsley Hills Hill Station",
      specialtyTe: "పదకవితా పితామహుడు అన్నమయ్య వారసత్వం & హార్స్లీ హిల్స్",
      tag: "Padakavitha Pitamaha & Cool Rayalaseema Hills",
      category: "Devotional Heritage & Mountain Station",
      photo: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Scenic green misty mountain peaks of Horsley Hills in Annamayya district",
      photoCaption: "Cool misty eucalyptus peaks and verdant valleys of Horsley Hills at 1,290m altitude.",
      whyFamous: "Named in honor of Saint Composer Sri Tallapaka Annamacharya, who composed over 32,000 immortal Telugu devotional sankeertanas for Lord Venkateswara in the 15th century. Tallapaka preserves his historic Dhyana Mandiram and a monumental 108-foot statue. The district is also home to Horsley Hills (Yenugu Mallamma Konda), the premier hill station of Rayalaseema at 1,290m, along with the fertile tomato valley of Madanapalle.",
      whyFamousTe: "శ్రీ వేంకటేశ్వర స్వామిపై 32,000 అమర సంకీర్తనలు రచించిన పదకవితా పితామహుడు తాళ్లపాక అన్నమాచార్యుల జన్మస్థలం ఈ జిల్లా. తాళ్లపాకలోని 108 అడుగుల అన్నమయ్య విగ్రహం, రాయలసీమ ఊటీగా ప్రసిద్ధి చెందిన చల్లని హార్స్లీ హిల్స్ (ఏనుగు మల్లమ్మ కొండ) మరియు ఆసియాలోనే అతిపెద్ద టమోటా మార్కెట్లలో ఒకటైన మదనపల్లె ఈ జిల్లా విశిష్టతలు.",
      keyHighlights: [
        { icon: "🎵", label: "Annamacharya 108-ft Monument", desc: "Magnificent tribute to the 15th-century lyricist of Tirumala" },
        { icon: "⛰️", label: "Horsley Hills (1,290m)", desc: "Ancient eucalyptus trees, viewpoints, and cool year-round climate" },
        { icon: "🍅", label: "Madanapalle Agro Belt", desc: "Renowned fruit and tomato orchards nestled amidst plateau valleys" },
        { icon: "🏰", label: "Gurramkonda Fort", desc: "Historic hill fort ruled by Vijayanagara, Maratha, and Mysore kings" }
      ],
      theme: {
        primary: "#E65100",
        primaryLight: "#FFE0B2",
        secondary: "#1B5E20",
        accent: "#F57C00",
        gradient: "linear-gradient(135deg, #bf360c 0%, #e65100 50%, #1b5e20 100%)",
        badgeBg: "#fff3e0",
        badgeText: "#e65100",
        cardBorder: "#ffcc80",
        patternType: "veena-strings",
        motifIcon: "🎵",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="28" r="8" fill="#e65100"/><circle cx="28" cy="14" r="5" fill="#f57c00"/><rect x="14" y="6" width="4" height="22" fill="#bf360c"/><line x1="16" y1="6" x2="16" y2="28" stroke="#ffe0b2" stroke-width="1.5"/></svg>`
      }
    }
  },

  // 5. BAPATLA
  {
    id: "bapatla",
    name: "Bapatla",
    nameTe: "బాపట్ల",
    headquarters: "Bapatla",
    headquartersTe: "బాపట్ల",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Bapatla", "Chirala"],
    mandalsCount: 25,
    keyMandals: [
      {
        id: "parchuru",
        name: "Parchuru",
        nameTe: "పర్చూరు",
        villages: ["Parchuru (Headquarters)", "Cherukur", "Adusumalli", "Nagandla", "Upputuru", "Bodavada", "Veerannapalem", "Ramanayapalem"]
      },
      {
        id: "chirala",
        name: "Chirala",
        nameTe: "చీరాల",
        villages: ["Chirala Rural", "Vetapalem", "Kothapeta", "Ramapuram", "Vodarevu", "Perala"]
      },
      {
        id: "bapatla-mandal",
        name: "Bapatla Rural",
        nameTe: "బాపట్ల రూరల్",
        villages: ["Bapatla (HQ)", "Karlapalem", "Appikatla", "Murukondapadu", "Suryalanka", "Jillellamudi"]
      }
    ],
    placeDetails: {
      placeName: "Suryalanka Beach & Chirala Handlooms",
      placeNameTe: "సూర్యలంక బీచ్ & చీరాల చేనేత",
      specialty: "Chirala Kuppadam Cotton-Silk Handlooms & Suryalanka Golden Beach",
      specialtyTe: "చీరాల కుప్పడం చేనేత పట్టు & సూర్యలంక తీరం",
      tag: "Coastal Sands & Handloom Heritage",
      category: "Coastal Beach & Traditional Weaving",
      photo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Wide golden coastline and azure Bay of Bengal waves at Suryalanka Beach",
      photoCaption: "Gentle azure waves and golden sands at Suryalanka Beach near Bapatla.",
      whyFamous: "Bapatla pairs the idyllic coastal beauty of Suryalanka Beach on the Bay of Bengal with Chirala's 200-year-old handloom weaving legacy. Known as 'Mini Mumbai' for its bustling textile trade, Chirala is famed for Kuppadam interlocking border sarees and tie-dye cottons. The region is also an agricultural science powerhouse housing the historic 1945 Bapatla Agricultural College and cashew processing centers.",
      whyFamousTe: "సూర్యలంక బంగారు సముద్ర తీరం, పర్చూరు మండలం సారవంతమైన నల్లరేగడి వ్యవసాయ క్షేత్రాలు మరియు చీరాల 200 ఏళ్ల కుప్పడం చేనేత పట్టు వస్త్రాల కేంద్రంగా బాపట్ల జిల్లా పేరొందింది. ఆంధ్రప్రదేశ్ వ్యవసాయ పరిశోధనలకు బాపట్ల అగ్రికల్చరల్ కాలేజీ చిరునామా.",
      keyHighlights: [
        { icon: "🏖️", label: "Suryalanka Beach", desc: "Expansive shoreline ideal for beach walks, sunrise views, and eco-tourism" },
        { icon: "🧵", label: "Chirala Kuppadam Handlooms", desc: "Exquisite interlocking zari border cotton-silk sarees" },
        { icon: "🌾", label: "Parchuru Mandal Granary", desc: "High-yield black cotton soil producing paddy, pulses, and chillies" },
        { icon: "🎓", label: "Agricultural Research Hub", desc: "Premier agricultural education institution established in 1945" }
      ],
      theme: {
        primary: "#006064",
        primaryLight: "#E0F7FA",
        secondary: "#00838F",
        accent: "#FF8F00",
        gradient: "linear-gradient(135deg, #00363a 0%, #006064 50%, #ff8f00 100%)",
        badgeBg: "#e0f7fa",
        badgeText: "#006064",
        cardBorder: "#80deea",
        patternType: "wave-weave",
        motifIcon: "🏖️",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M4 24C10 20 14 28 20 24C26 20 30 28 36 24" stroke="#00838f" stroke-width="3" stroke-linecap="round"/><circle cx="28" cy="12" r="5" fill="#ff8f00"/></svg>`
      }
    }
  },

  // 6. CHITTOOR
  {
    id: "chittoor",
    name: "Chittoor",
    nameTe: "చిత్తూరు",
    headquarters: "Chittoor",
    headquartersTe: "చిత్తూరు",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Chittoor", "Nagari", "Kuppam"],
    mandalsCount: 31,
    keyMandals: [
      {
        id: "chittoor-rural",
        name: "Chittoor Rural",
        nameTe: "చిత్తూరు రూరల్",
        villages: ["Chittoor Rural", "Gudipala", "Iruvaram", "Kattamanchi", "Murakambattu"]
      },
      {
        id: "kuppam",
        name: "Kuppam",
        nameTe: "కుప్పం",
        villages: ["Kuppam (HQ)", "Gudupalle", "Shanthipuram", "Ramakuppam"]
      },
      {
        id: "nagari",
        name: "Nagari",
        nameTe: "నగరి",
        villages: ["Nagari Rural", "Ekambarakuppam", "Satrawada", "Keelapudi"]
      }
    ],
    placeDetails: {
      placeName: "Kanipakam & Totapuri Belts",
      placeNameTe: "కాణిపాకం & తోతాపురి మామిడి",
      specialty: "Kanipakam Swayambhu Vinayaka & Totapuri Mango Pulp Capital",
      specialtyTe: "కాణిపాకం స్వయంభూ వినాయక క్షేత్రం & మామిడి పల్ప్ పరిశ్రమ",
      tag: "Holy Well Shrine & Fruit Processing Hub",
      category: "Sacred Temple & Agro-Processing",
      photo: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Lush golden ripe mangoes in sunlit orchard across Chittoor fruit belt",
      photoCaption: "Harvested golden Totapuri mangoes destined for international fruit pulp export.",
      whyFamous: "World-renowned for the sacred Kanipakam Sri Varasiddhi Vinayaka Temple, where the presiding Ganesha idol is self-manifested (Swayambhu) inside a perennial freshwater well and continues to expand in size. Chittoor is also India's supreme mango processing capital, growing millions of tons of sweet Totapuri and Alphonso varieties processed into fruit concentrates exported across 50 countries.",
      whyFamousTe: "కాణిపాకంలోని శ్రీ వరసిద్ధి వినాయక స్వామి స్వయంభూ క్షేత్రం అత్యంత పవిత్రమైనది. బావిలో వెలసిన వినాయక విగ్రహం పరిమాణం పెరుగుతూ ఉండటం విశేషం. చిత్తూరు జిల్లా భారతదేశంలోనే అత్యధికంగా తోతాపురి మామిడి పల్ప్ ఎగుమతి చేసే ప్రధాన కేంద్రం మరియు ప్రముఖ బెల్లం ఉత్పత్తి ప్రాంతం.",
      keyHighlights: [
        { icon: "🛕", label: "Kanipakam Swayambhu Temple", desc: "Ever-growing freshwater well Ganesha visited by millions" },
        { icon: "🥭", label: "Totapuri Mango Capital", desc: "Over 80 large pulp processing units exporting globally" },
        { icon: "🧗", label: "Nagari Nose Rock Cliffs", desc: "Iconic steep vertical cliff formations resembling a human face" },
        { icon: "🌿", label: "Kuppam Granite & Sericulture", desc: "Tri-state border hub of multi-colored granite and silk cocoons" }
      ],
      theme: {
        primary: "#E65100",
        primaryLight: "#FFF3E0",
        secondary: "#F57F17",
        accent: "#C2185B",
        gradient: "linear-gradient(135deg, #e65100 0%, #f57f17 50%, #c2185b 100%)",
        badgeBg: "#fff8e1",
        badgeText: "#e65100",
        cardBorder: "#ffe082",
        patternType: "mango-motif",
        motifIcon: "🥭",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M22 6C22 6 24 10 21 13C16 17 12 22 14 28C16 34 24 35 28 30C32 25 31 16 26 10C24 8 22 6 22 6Z" fill="#f57f17"/><path d="M22 6C22 6 24 4 28 4" stroke="#2e7d32" stroke-width="2.5" stroke-linecap="round"/></svg>`
      }
    }
  },

  // 7. DR. B. R. AMBEDKAR KONASEEMA
  {
    id: "dr-b-r-ambedkar-konaseema",
    name: "Dr. B. R. Ambedkar Konaseema",
    nameTe: "డాక్టర్ బి.ఆర్. అంబేద్కర్ కోనసీమ",
    headquarters: "Amalapuram",
    headquartersTe: "అమలాపురం",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Amalapuram", "Ramachandrapuram", "Kothapeta"],
    mandalsCount: 22,
    keyMandals: [
      {
        id: "amalapuram",
        name: "Amalapuram",
        nameTe: "అమలాపురం",
        villages: ["Amalapuram Rural", "Peruru", "Bhatnavilli", "Samantakurru", "Indupalle"]
      },
      {
        id: "ramachandrapuram",
        name: "Ramachandrapuram",
        nameTe: "రామచంద్రపురం",
        villages: ["Ramachandrapuram Rural", "Draksharamam", "Oduru", "Vella"]
      },
      {
        id: "razoole",
        name: "Razole",
        nameTe: "రాజోలు",
        villages: ["Razole (HQ)", "Sakhinetipalli", "Malkipuram", "Tatipaka"]
      }
    ],
    placeDetails: {
      placeName: "Konaseema Backwaters & Dindi",
      placeNameTe: "కోనసీమ బ్యాక్‌వాటర్స్ & దిండి",
      specialty: "Godavari Delta Coconut Lagoons, Houseboats & Draksharamam Pancharama",
      specialtyTe: "గోదావరి డెల్టా కొబ్బరి తోటలు, దిండి బోట్లు & ద్రాక్షారామ క్షేత్రం",
      tag: "God's Own Delta of Andhra Pradesh",
      category: "River Delta, Backwaters & Sacred Heritage",
      photo: "images/konaseema.jpg",
      photoAlt: "Serene Godavari backwater lagoon with coconut palm reflections and wooden boat",
      photoCaption: "Lush palm-fringed Godavari River backwaters and traditional wooden boat at Dindi.",
      whyFamous: "Revered as the 'Kerala of Andhra Pradesh', Konaseema is an enchanting delta island embraced by the Vasista, Vainateya, and Gautami branches of the sacred Godavari River. Endless groves of swaying coconut palms, lush green paddy fields, houseboats gliding along Dindi lagoons, and Draksharamam—one of the five holy Pancharama Kshetras housing a 14-foot crystal Shiva lingam—create a timeless pastoral paradise.",
      whyFamousTe: "ఆంధ్రప్రదేశ్ కేరళగా పేరొందిన కోనసీమ గోదావరి నది మూడు పాయల మధ్య వెలసిన పచ్చని డెల్టా ద్వీపం. ఆకాశాన్ని తాకే కొబ్బరి తోటలు, కాలువలు, దిండి వద్ద బ్యాక్‌వాటర్ హౌస్‌బోట్లు మరియు పంచారామాలలో ఒకటైన ప్రసిద్ధ ద్రాక్షారామ భీమేశ్వర స్వామి ఆలయం ఇక్కడి ప్రధాన వారసత్వ సంపద.",
      keyHighlights: [
        { icon: "🌴", label: "Endless Coconut Lagoons", desc: "Breathtaking river waterways and green delta landscapes" },
        { icon: "⛵", label: "Dindi Houseboat Tourism", desc: "Serene cruises along the gentle Gautami and Vasishta Godavari" },
        { icon: "🛕", label: "Draksharamam Bheemeswara", desc: "Sacred Pancharama & Shakti Peetha with 14-ft tall Spatika Lingam" },
        { icon: "🥥", label: "Atreyapuram Pootharekulu (GI)", desc: "World-famous paper-thin rice sweet made with pure ghee and jaggery" }
      ],
      theme: {
        primary: "#1B5E20",
        primaryLight: "#E8F5E9",
        secondary: "#00838F",
        accent: "#2E7D32",
        gradient: "linear-gradient(135deg, #0f3d13 0%, #1b5e20 50%, #00838f 100%)",
        badgeBg: "#e8f5e9",
        badgeText: "#1b5e20",
        cardBorder: "#a5d6a7",
        patternType: "palm-ripples",
        motifIcon: "🌴",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M20 36V16" stroke="#5d4037" stroke-width="3"/><path d="M20 16C14 12 8 16 6 22" stroke="#2e7d32" stroke-width="2.5"/><path d="M20 16C26 12 32 16 34 22" stroke="#2e7d32" stroke-width="2.5"/><path d="M20 14C20 8 26 6 30 8" stroke="#1b5e20" stroke-width="2.5"/><circle cx="18" cy="18" r="2" fill="#8d6e63"/><circle cx="22" cy="18" r="2" fill="#8d6e63"/></svg>`
      }
    }
  },

  // 8. EAST GODAVARI
  {
    id: "east-godavari",
    name: "East Godavari",
    nameTe: "తూర్పు గోదావరి",
    headquarters: "Rajamahendravaram",
    headquartersTe: "రాజమహేంద్రవరం",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Rajamahendravaram", "Kovvur"],
    mandalsCount: 19,
    keyMandals: [
      {
        id: "rajamahendravaram-rural",
        name: "Rajamahendravaram Rural",
        nameTe: "రాజమహేంద్రవరం రూరల్",
        villages: ["Katheru", "Hukumpeta", "Bommur", "Torredu", "Dowleswaram"]
      },
      {
        id: "kovvur",
        name: "Kovvur",
        nameTe: "కొవ్వూరు",
        villages: ["Kovvur Rural", "Chagallu", "Tallapudi", "Dommeru"]
      },
      {
        id: "nidadavole",
        name: "Nidadavole",
        nameTe: "నిడదవోలు",
        villages: ["Nidadavole Rural", "Samisragudem", "Settipeta", "Purushothapalli"]
      }
    ],
    placeDetails: {
      placeName: "Rajamahendravaram & Kadiam",
      placeNameTe: "రాజమహేంద్రవరం & కడియం",
      specialty: "Telugu Cultural Capital, Godavari Arch Bridge & Kadiam Nurseries",
      specialtyTe: "తెలుగు సాంస్కృతిక రాజధాని, గోదావరి బ్రిడ్జ్ & కడియం నర్సరీలు",
      tag: "Cultural Cradle & Floral Capital",
      category: "Cultural Capital & Floriculture",
      photo: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Scenic Godavari river arch bridge illuminated at sunset with gentle river ripples",
      photoCaption: "The iconic 2.7-kilometer Godavari Bridge over the holy river at Rajahmundry.",
      whyFamous: "Rajamahendravaram is revered as the cultural capital of Andhra Pradesh, where the modern Telugu script and literature flourished under the poet Nannaya in the 11th century. Home to Sir Arthur Cotton's historic Dowleswaram Barrage, the iconic 2.7-km Godavari Arch Bridge, sacred Pushkar ghats, and Kadiam's 10,000-acre botanical nurseries supplying ornamental flowers to all of India.",
      whyFamousTe: "నన్నయ భట్టారకుడు మహాభారతాన్ని ఆంధ్రీకరించిన చారిత్రక రాజమహేంద్రవరం తెలుగు జాతి సాంస్కృతిక రాజధాని. గోదావరి నదిపై నిర్మించిన ఆసియాలోనే ప్రసిద్ధమైన ఆర్చ్ బ్రిడ్జ్, కోటిలింగాల రేవు, సర్ ఆర్థర్ కాటన్ నిర్మించిన ధవళేశ్వరం బ్యారేజ్ మరియు భారతదేశంలోనే అతిపెద్ద పూల నర్సరీల కేంద్రమైన కడియం ఈ జిల్లా సొంతం.",
      keyHighlights: [
        { icon: "🌉", label: "Godavari Arch Bridge (2.7 km)", desc: "Engineering marvel spanning the majestic river pushkar ghats" },
        { icon: "🌺", label: "Kadiam Floral Nurseries", desc: "Over 10,000 acres producing rare ornamental plants for the nation" },
        { icon: "💧", label: "Dowleswaram Barrage (Cotton)", desc: "Life-giving delta irrigation system constructed in 1852" },
        { icon: "📚", label: "Telugu Literary Birthplace", desc: "Cradle of classical Telugu literature and social reform movements" }
      ],
      theme: {
        primary: "#0D47A1",
        primaryLight: "#E3F2FD",
        secondary: "#1565C0",
        accent: "#EF6C00",
        gradient: "linear-gradient(135deg, #0a2540 0%, #0d47a1 50%, #ef6c00 100%)",
        badgeBg: "#e3f2fd",
        badgeText: "#0d47a1",
        cardBorder: "#90caf9",
        patternType: "river-floral",
        motifIcon: "🌉",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M4 26C12 16 28 16 36 26" stroke="#0d47a1" stroke-width="3" fill="none"/><line x1="12" y1="20" x2="12" y2="28" stroke="#0d47a1" stroke-width="2"/><line x1="20" y1="17" x2="20" y2="28" stroke="#0d47a1" stroke-width="2"/><line x1="28" y1="20" x2="28" y2="28" stroke="#0d47a1" stroke-width="2"/><path d="M2 30C10 28 30 28 38 30" stroke="#ef6c00" stroke-width="2"/></svg>`
      }
    }
  },

  // 9. ELURU
  {
    id: "eluru",
    name: "Eluru",
    nameTe: "ఏలూరు",
    headquarters: "Eluru",
    headquartersTe: "ఏలూరు",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Eluru", "Jangareddygudem", "Nuzvid"],
    mandalsCount: 28,
    keyMandals: [
      {
        id: "eluru-rural",
        name: "Eluru Rural",
        nameTe: "ఏలూరు రూరల్",
        villages: ["Sanivarapupeta", "Tangellamudi", "Satrampadu", "Komadavole", "Ponangi"]
      },
      {
        id: "nuzvid",
        name: "Nuzvid",
        nameTe: "నూజివీడు",
        villages: ["Nuzvid Rural", "Borragudem", "Hanuman Junction", "Mothadaka"]
      },
      {
        id: "jangareddygudem",
        name: "Jangareddygudem",
        nameTe: "జంగారెడ్డిగూడెం",
        villages: ["Jangareddygudem (HQ)", "Taduvai", "Vegavaram", "Srinivasapuram"]
      }
    ],
    placeDetails: {
      placeName: "Kolleru Lake & Dwaraka Tirumala",
      placeNameTe: "కొల్లేరు సరస్సు & ద్వారకా తిరుమల",
      specialty: "Kolleru Wetland Bird Sanctuary & Chinna Tirupati Hill Shrine",
      specialtyTe: "కొల్లేరు అంతర్జాతీయ పక్షుల కేంద్రం & చిన్న తిరుపతి పుణ్యక్షేత్రం",
      tag: "Ramsar Wetland & Chinna Tirupati",
      category: "Wetland Eco-Sanctuary & Sacred Pilgrimage",
      photo: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Scenic natural freshwater lake with wetlands and flying water birds at Kolleru",
      photoCaption: "Kolleru Lake Ramsar sanctuary hosting hundreds of species of migratory water birds.",
      whyFamous: "Eluru is home to Kolleru Lake, one of the largest freshwater wetlands in India and a designated Ramsar site. Every winter, over 200,000 migratory birds including grey pelicans, painted storks, and glossy ibises travel from Siberia and Central Asia to nest here. The district is also renowned for Dwaraka Tirumala, affectionately called 'Chinna Tirupati', and Nuzvid's prized Banganapalli mangoes and wool carpet weaves.",
      whyFamousTe: "భారతదేశంలోనే అతిపెద్ద సహజ మంచినీటి సరస్సులలో ఒకటైన కొల్లేరు రామ్‌సర్ అంతర్జాతీయ పక్షుల సంరక్షణ కేంద్రం ఏలూరులో ఉంది. సైబీరియా మరియు ఇతర దేశాల నుండి వేలాది పెలికాన్ పక్షులు ఇక్కడికి వలస వస్తాయి. అంతేకాకుండా 'చిన్న తిరుపతి'గా ప్రసిద్ధి చెందిన ద్వారకా తిరుమల వేంకటేశ్వర స్వామి క్షేత్రం, నూజివీడు రసాల మామిడి మరియు ఏలూరు పైల్ తివాచీలు ఈ జిల్లా ప్రత్యేకతలు.",
      keyHighlights: [
        { icon: "🦩", label: "Kolleru Bird Sanctuary (Ramsar)", desc: "Home to grey pelicans, open-billed storks, and wetland ecology" },
        { icon: "🛕", label: "Dwaraka Tirumala (Chinna Tirupati)", desc: "Revered self-manifested hill shrine of Lord Venkateswara" },
        { icon: "🥭", label: "Nuzvid Mango Orchards", desc: "Celebrated sweet Chinna Rasalu and Pedda Rasalu mangoes" },
        { icon: "🧶", label: "Eluru Woolen Pile Carpets", desc: "Hand-knotted Indo-Persian carpet weaving craft since 18th century" }
      ],
      theme: {
        primary: "#33691E",
        primaryLight: "#F1F8E9",
        secondary: "#558B2F",
        accent: "#0277BD",
        gradient: "linear-gradient(135deg, #1b3a0a 0%, #33691e 50%, #0277bd 100%)",
        badgeBg: "#f1f8e9",
        badgeText: "#33691e",
        cardBorder: "#aed581",
        patternType: "wetland-birds",
        motifIcon: "🦩",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M10 24C16 16 26 14 30 18C28 22 20 28 14 26" fill="#0277bd"/><path d="M30 18C32 16 34 16 36 18C34 20 32 20 30 18Z" fill="#33691e"/><line x1="16" y1="26" x2="16" y2="34" stroke="#558b2f" stroke-width="2"/><line x1="20" y1="26" x2="20" y2="34" stroke="#558b2f" stroke-width="2"/></svg>`
      }
    }
  },

  // 10. GUNTUR
  {
    id: "guntur",
    name: "Guntur",
    nameTe: "గుంటూరు",
    headquarters: "Guntur",
    headquartersTe: "గుంటూరు",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Guntur", "Tenali"],
    mandalsCount: 18,
    keyMandals: [
      {
        id: "guntur-rural",
        name: "Guntur Rural",
        nameTe: "గుంటూరు రూరల్",
        villages: ["Pedakakani", "Nallapadu", "Ankireddypalem", "Jonnalagadda", "Etukuru"]
      },
      {
        id: "tenali",
        name: "Tenali",
        nameTe: "తెనాలి",
        villages: ["Tenali Rural", "Angalakuduru", "Pinapadu", "Burripalem", "Chinaravuru"]
      },
      {
        id: "mangalagiri",
        name: "Mangalagiri",
        nameTe: "మంగళగిరి",
        villages: ["Mangalagiri Rural", "Navuluru", "Atmakuru", "Nidamarru", "Kuragallu"]
      }
    ],
    placeDetails: {
      placeName: "Mangalagiri & Guntur Mirchi Yard",
      placeNameTe: "మంగళగిరి & గుంటూరు మిర్చి యార్డ్",
      specialty: "Guntur Sannam Red Chilli (GI Tag) & Mangalagiri Handloom Sarees (GI)",
      specialtyTe: "గుంటూరు సన్నం మిర్చి (జీఐ) & మంగళగిరి చేనేత పట్టు వస్త్రాలు (జీఐ)",
      tag: "Dual GI Heritage: Spice & Silk",
      category: "World Spice Capital & Handloom Silk",
      photo: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Vibrant crimson dried Guntur red chillies in wholesale spice yard",
      photoCaption: "Fiery red Guntur Sannam chillies drying in Asia's largest spice trading yard.",
      whyFamous: "Guntur is the undisputed spice capital of Asia, hosting the continent's largest chilli market with world-renowned 'Guntur Sannam' (GI Tag No. 59) prized for intense color and capsaicin. The district is equally famous for Mangalagiri's 500-year-old handloom weaving craft producing pure cotton and silk sarees with pure zari Nizam borders (GI Tag No. 18), alongside the sacred Panakala Narasimha Swamy temple on Mangalagiri hill.",
      whyFamousTe: "ఆసియా ఖండంలోనే అతిపెద్ద మిర్చి మార్కెట్‌కు నిలయమైన గుంటూరు 'మిర్చి నగరం'గా సుప్రసిద్ధం. ఇక్కడి ఘాటైన గుంటూరు సన్నం మిర్చికి (GI Tag No. 59) ప్రపంచవ్యాప్తంగా గుర్తింపు ఉంది. అలాగే నిజాం జరీ అంచులతో నేసే ప్రసిద్ధ మంగళగిరి చేనేత చీరలు (GI Tag No. 18), పానకం స్వీకరించే పానకాల లక్ష్మీనరసింహ స్వామి ఆలయం మరియు ఆంధ్ర పారిస్ అయిన తెనాలి ఈ జిల్లా ముఖచిత్రం.",
      keyHighlights: [
        { icon: "🌶️", label: "Guntur Sannam Chilli (GI Tag No. 59)", desc: "World benchmark for fiery pungency and natural red extraction" },
        { icon: "🥻", label: "Mangalagiri Sarees (GI Tag No. 18)", desc: "Pure combed cotton with solid zari Nizam borders and durability" },
        { icon: "🛕", label: "Panakala Narasimha Temple", desc: "Ancient hill shrine where the deity drinks sweet jaggery panakam" },
        { icon: "🎭", label: "Tenali Cultural Center", desc: "Historic home of humorist Tenali Ramakrishna and modern theatre" }
      ],
      theme: {
        primary: "#B71C1C",
        primaryLight: "#FFEBEE",
        secondary: "#C62828",
        accent: "#FFB300",
        gradient: "linear-gradient(135deg, #7f0000 0%, #b71c1c 50%, #ffb300 100%)",
        badgeBg: "#ffebee",
        badgeText: "#b71c1c",
        cardBorder: "#ef9a9a",
        patternType: "chilli-zari",
        motifIcon: "🌶️",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M18 6C18 6 20 8 18 11C14 17 12 24 16 30C19 35 24 35 25 31C26 27 25 18 20 11C19 9 18 6 18 6Z" fill="#b71c1c"/><path d="M18 6C18 6 19 4 23 4" stroke="#2e7d32" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="22" r="1.5" fill="#ffb300"/></svg>`
      }
    }
  },

  // 11. KAKINADA
  {
    id: "kakinada",
    name: "Kakinada",
    nameTe: "కాకినాడ",
    headquarters: "Kakinada",
    headquartersTe: "కాకినాడ",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Kakinada", "Peddapuram"],
    mandalsCount: 21,
    keyMandals: [
      {
        id: "kakinada-rural",
        name: "Kakinada Rural",
        nameTe: "కాకినాడ రూరల్",
        villages: ["Sarpavaram", "Vakalapudi", "Turangi", "Thimmapuram", "Kovvuru"]
      },
      {
        id: "peddapuram",
        name: "Peddapuram",
        nameTe: "పెద్దాపురం",
        villages: ["Peddapuram Rural", "Samalkota", "Divili", "G. Ragampeta"]
      },
      {
        id: "pithapuram",
        name: "Pithapuram",
        nameTe: "పిఠాపురం",
        villages: ["Pithapuram Rural", "Uppada", "Chitrada", "Mangithurthi"]
      }
    ],
    placeDetails: {
      placeName: "Uppada & Coringa Mangroves",
      placeNameTe: "ఉప్పాడ & కోరింగ అడవులు",
      specialty: "Uppada Jamdani Handloom Silk Sarees (GI) & Kakinada Gottam Kaja",
      specialtyTe: "ఉప్పాడ జమ్‌దానీ చేనేత పట్టు (జీఐ) & కాకినాడ గొట్టం కాజా",
      tag: "Official GI Tag No. 122",
      category: "Master Weaving & Deep Sea Coast",
      photo: "images/uppada.jpg",
      photoAlt: "Master weaver crafting gold zari patterns on an authentic Uppada Jamdani handloom",
      photoCaption: "Loom artisan hand-weaving intricate Jamdani gold zari motifs in coastal Uppada.",
      whyFamous: "Uppada is internationally celebrated for the exquisite craft of Uppada Jamdani handloom silk sarees (GI Tag No. 122). Using an ancient Persian non-structural weft technique, master artisans hand-weave gossamer-light sarees with gold and silver zari floral buttis, peacocks, and geometrics. Kakinada is also famed for the mouth-watering Gottam Kaja sweet, Coringa's vast mangrove ecosystem hosting rare fishing cats, and Hope Island's natural deep-water bay.",
      whyFamousTe: "ఉప్పాడ గ్రామం ప్రపంచ ప్రఖ్యాత జమ్‌దానీ చేనేత పట్టు చీరలకు పుట్టినిల్లు (GI Tag No. 122). అతి సున్నితమైన పట్టు నూలుతో, జరీతో చేతితో నేసే ఈ చీరల కళ ఎంతో విశిష్టమైనది. అలాగే నోరూరించే కాకినాడ గొట్టం కాజా, భారతదేశంలోనే రెండవ అతిపెద్ద సముద్రపు కోరింగ మడ అడవులు మరియు హోప్ ఐలాండ్ సహజ రేవు కాకినాడ జిల్లా గొప్పదనం.",
      keyHighlights: [
        { icon: "🥻", label: "Uppada Jamdani Silk (GI Tag No. 122)", desc: "Centuries-old handloom craft with intricate gold zari brocade" },
        { icon: "🍬", label: "Kakinada Gottam Kaja", desc: "Signature syrup-filled cylindrical sweet delicacy born in 1891" },
        { icon: "🌿", label: "Coringa Mangrove Sanctuary", desc: "India's 2nd largest mangrove delta harboring rare fishing cats" },
        { icon: "⚓", label: "Kakinada Deep Sea Port", desc: "Strategic maritime gateway with calm waters sheltered by Hope Island" }
      ],
      theme: {
        primary: "#4A148C",
        primaryLight: "#F3E5F5",
        secondary: "#6A1B9A",
        accent: "#D4AF37",
        gradient: "linear-gradient(135deg, #2b0057 0%, #4a148c 50%, #d4af37 100%)",
        badgeBg: "#f3e5f5",
        badgeText: "#4a148c",
        cardBorder: "#ce93d8",
        patternType: "jamdani-weave",
        motifIcon: "🥻",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="24" height="20" stroke="#d4af37" stroke-width="2" fill="none"/><line x1="8" y1="16" x2="32" y2="16" stroke="#ce93d8" stroke-width="1.5"/><line x1="8" y1="22" x2="32" y2="22" stroke="#ce93d8" stroke-width="1.5"/><line x1="16" y1="10" x2="16" y2="30" stroke="#ce93d8" stroke-width="1.5"/><line x1="24" y1="10" x2="24" y2="30" stroke="#ce93d8" stroke-width="1.5"/><circle cx="20" cy="20" r="3" fill="#d4af37"/></svg>`
      }
    }
  },

  // 12. KRISHNA
  {
    id: "krishna",
    name: "Krishna",
    nameTe: "కృష్ణా",
    headquarters: "Machilipatnam",
    headquartersTe: "మచిలీపట్నం",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Machilipatnam", "Gudivada", "Vuyyuru"],
    mandalsCount: 25,
    keyMandals: [
      {
        id: "machilipatnam",
        name: "Machilipatnam",
        nameTe: "మచిలీపట్నం",
        villages: ["Machilipatnam Rural", "Pothepalli", "Gokavaram", "Karakatta", "Tallapalem"]
      },
      {
        id: "gudivada",
        name: "Gudivada",
        nameTe: "గుడివాడ",
        villages: ["Gudivada Rural", "Billapadu", "Valivartipadu", "Mallayapalem"]
      },
      {
        id: "vuyyuru",
        name: "Vuyyuru",
        nameTe: "వుయ్యూరు",
        villages: ["Vuyyuru (HQ)", "Mudunuru", "Katuru", "Saipuram"]
      }
    ],
    placeDetails: {
      placeName: "Machilipatnam & Manginapudi",
      placeNameTe: "మచిలీపట్నం & మంగినపూడి",
      specialty: "Machilipatnam Kalamkari Block Prints (GI) & Bandar Laddu (GI)",
      specialtyTe: "మచిలీపట్నం కలంకారి వస్త్రాలు (జీఐ) & బందరు లడ్డు (జీఐ)",
      tag: "Dual GI Heritage: Kalamkari & Laddu",
      category: "Vegetal Dye Textiles & Historic Port",
      photo: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Traditional hand-carved wooden block printing botanical motifs on Kalamkari fabric",
      photoCaption: "Artisan hand-printing organic vegetable dye motifs on Machilipatnam Kalamkari cloth.",
      whyFamous: "Machilipatnam (Bandar), one of the oldest trading ports in ancient India visited by Megasthenes and the Roman Empire, is world-famous for its Machilipatnam Kalamkari textiles (GI Tag No. 19). Craftsmen use hand-carved teakwood blocks and 100% natural vegetable dyes to create intricate floral trees of life and mythological scenes. It is equally revered for the melt-in-mouth Bandar Laddu (GI Tag No. 241) and Manginapudi black soil beach.",
      whyFamousTe: "ప్రాచీన రేవు పట్టణమైన మచిలీపట్నం (బందరు) సహజ రంగులు మరియు చెక్క దిమ్మలతో ముద్రించే ప్రసిద్ధ కలంకారి కళకు పుట్టినిల్లు (GI Tag No. 19). అలాగే ఆంధ్రప్రదేశ్ గర్వించదగ్గ తీపి వంటకం బందరు లడ్డుకు (GI Tag No. 241) భౌగోళిక గుర్తింపు ఉంది. కృష్ణా నది డెల్టా వ్యవసాయం, మంగినపూడి సహజ బీచ్ మరియు చారిత్రక బందరు కోట ఈ జిల్లా ప్రత్యేకతలు.",
      keyHighlights: [
        { icon: "🎨", label: "Machilipatnam Kalamkari (GI Tag No. 19)", desc: "Ancient hand-block print art using natural roots, minerals, and indigo" },
        { icon: "🟡", label: "Bandar Laddu (GI Tag No. 241)", desc: "Iconic smooth gram flour delicacy with century-old royal pedigree" },
        { icon: "🌊", label: "Manginapudi Black Sand Beach", desc: "Rare coastal formation famed for natural surf waters and wellness" },
        { icon: "🌾", label: "Krishna Delta Rice Bowl", desc: "Fertile river plains irrigated by Prakasam Barrage canals" }
      ],
      theme: {
        primary: "#1A237E",
        primaryLight: "#E8EAF6",
        secondary: "#283593",
        accent: "#8D6E63",
        gradient: "linear-gradient(135deg, #0d1257 0%, #1a237e 50%, #8d6e63 100%)",
        badgeBg: "#e8eaf6",
        badgeText: "#1a237e",
        cardBorder: "#9fa8da",
        patternType: "kalamkari-vines",
        motifIcon: "🎨",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M12 28C16 22 22 22 28 14" stroke="#8d6e63" stroke-width="2.5"/><circle cx="12" cy="28" r="4" fill="#1a237e"/><circle cx="28" cy="14" r="5" fill="#f57f17"/><path d="M22 20C24 18 26 18 28 20" stroke="#1a237e" stroke-width="2"/></svg>`
      }
    }
  },

  // 13. KURNOOL
  {
    id: "kurnool",
    name: "Kurnool",
    nameTe: "కర్నూలు",
    headquarters: "Kurnool",
    headquartersTe: "కర్నూలు",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Kurnool", "Adoni", "Pattikonda"],
    mandalsCount: 26,
    keyMandals: [
      {
        id: "kurnool-rural",
        name: "Kurnool Rural",
        nameTe: "కర్నూలు రూరల్",
        villages: ["Ulchala", "Gargeyapuram", "Mamidalapadu", "Nidzur", "Pandipadu"]
      },
      {
        id: "adoni",
        name: "Adoni",
        nameTe: "ఆదోని",
        villages: ["Adoni Rural", "Arekal", "Mandagiri", "Basapuram", "Dhanapuram"]
      },
      {
        id: "yemmiganur",
        name: "Yemmiganur",
        nameTe: "ఎమ్మిగనూరు",
        villages: ["Yemmiganur Rural", "Banavasi", "Soganuru", "Gudikal"]
      }
    ],
    placeDetails: {
      placeName: "Oravakallu & Konda Reddy Buruju",
      placeNameTe: "ఓర్వకల్లు & కొండారెడ్డి బురుజు",
      specialty: "Oravakallu Natural Silica Rock Formations & Historic Stone Fort",
      specialtyTe: "ఓర్వకల్లు సహజ రాతి ఉద్యానవనం & కొండారెడ్డి బురుజు",
      tag: "Geological Wonder & 1st Andhra Capital",
      category: "Natural Rock Canyon & Historic Citadel",
      photo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Dramatic natural silica-quartz rock canyon silhouettes around serene waters at Oravakallu",
      photoCaption: "3-billion-year-old silica rock canyon formations at Oravakallu Rock Garden.",
      whyFamous: "Kurnool, the historic first capital of Andhra State (1953–1956), is world-famous for Oravakallu Rock Garden, a dramatic 1,000-acre geological wonderland of 3-billion-year-old natural silica and quartz rock sculptures surrounding pristine water bodies. The heart of the city is crowned by Konda Reddy Buruju, a formidable 12th-century stone bastion built by the Vijayanagara rulers with underground tunnels.",
      whyFamousTe: "ఆంధ్ర రాష్ట్ర మొదటి రాజధాని (1953-1956) అయిన కర్నూలు నగరం చారిత్రక కొండారెడ్డి బురుజుతో ఖ్యాతి గాంచింది. నగర సమీపంలోని ఓర్వకల్లు రాక్ గార్డెన్ దాదాపు 300 కోట్ల సంవత్సరాల పురాతన సహజ సిలికా మరియు క్వార్ట్జ్ రాతి శిల్పాలతో అలరారే భూగర్భ అద్భుతం. తుంగభద్ర నదీ తీరపు పవిత్ర పుణ్యక్షేత్రాలు ఈ జిల్లా సొంతం.",
      keyHighlights: [
        { icon: "🪨", label: "Oravakallu Rock Garden", desc: "Billion-year-old natural silica canyon formations and water lakes" },
        { icon: "🏰", label: "Konda Reddy Buruju Bastion", desc: "Iconic Vijayanagara stone fortress tower rising in the city center" },
        { icon: "🌊", label: "Tungabhadra & Handri Confluence", desc: "Holy river sangam blessed with sacred riverfront ghats" },
        { icon: "🏛️", label: "First Andhra State Capital (1953)", desc: "Historic seat of governance following the sacrifice of Potti Sriramulu" }
      ],
      theme: {
        primary: "#E65100",
        primaryLight: "#FFE0B2",
        secondary: "#BF360C",
        accent: "#37474F",
        gradient: "linear-gradient(135deg, #7c2d12 0%, #e65100 50%, #37474f 100%)",
        badgeBg: "#fff3e0",
        badgeText: "#e65100",
        cardBorder: "#ffcc80",
        patternType: "fort-sandstone",
        motifIcon: "🏰",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M12 12H28V32H12V12Z" fill="#e65100"/><rect x="10" y="8" width="5" height="4" fill="#bf360c"/><rect x="18" y="8" width="4" height="4" fill="#bf360c"/><rect x="25" y="8" width="5" height="4" fill="#bf360c"/><rect x="18" y="24" width="4" height="8" fill="#37474f"/></svg>`
      }
    }
  },

  // 14. NANDYAL
  {
    id: "nandyal",
    name: "Nandyal",
    nameTe: "నంద్యాల",
    headquarters: "Nandyal",
    headquartersTe: "నంద్యాల",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Nandyal", "Dhone", "Atmakur"],
    mandalsCount: 29,
    keyMandals: [
      {
        id: "nandyal-rural",
        name: "Nandyal Rural",
        nameTe: "నంద్యాల రూరల్",
        villages: ["Mahanandi", "Polur", "Ayaloor", "Chabolu", "Thimmapuram"]
      },
      {
        id: "allagadda",
        name: "Allagadda",
        nameTe: "ఆళ్లగడ్డ",
        villages: ["Allagadda Rural", "Ahobilam", "Yadavada", "Chinthakunta"]
      },
      {
        id: "srisailam",
        name: "Srisailam",
        nameTe: "శ్రీశైలం",
        villages: ["Srisailam Project", "Sunnipenta", "Hatakeswaram", "Pathalaganga"]
      }
    ],
    placeDetails: {
      placeName: "Srisailam & Mahanandi",
      placeNameTe: "శ్రీశైలం & మహానంది",
      specialty: "Srisailam Jyotirlinga, Nallamala Tiger Forest & 9 Sacred Nandis",
      specialtyTe: "శ్రీశైల మల్లికార్జున జ్యోతిర్లింగం, నల్లమల & నవ నందులు",
      tag: "Jyotirlinga & Shakti Peetha Dual Shrine",
      category: "Sacred Pilgrimage & Tiger Forest",
      photo: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Ancient carved stone temple towers of Srisailam shrine amidst dense Nallamala green hills",
      photoCaption: "The sacred temple towers of Mallikarjuna Swamy at Srisailam in the Nallamala forest.",
      whyFamous: "Nandyal is revered across the Hindu world as the home of Srisailam—one of only three shrines in all of India that is simultaneously a sacred 12-Jyotirlinga and an 18-Maha Shakti Peetha (Bhramaramba Devi). Perched dramatically atop the Nallamala hill ranges overlooking the Krishna River gorge, the region lies inside India's largest tiger reserve. Nandyal itself is encircled by the nine sacred Nandi temples, including Mahanandi's perennial crystal water springs.",
      whyFamousTe: "భారతదేశంలోనే ద్వాదశ జ్యోతిర్లింగాలలో ఒకటైన మరియు అష్టాదశ శక్తిపీఠాలలో ఒకటైన భ్రమరాంబ సమేత మల్లికార్జున స్వామి దివ్య క్షేత్రం శ్రీశైలం ఈ జిల్లాలో ఉంది. దట్టమైన నల్లమల అటవీ అందాలు, భారతదేశంలోనే అతిపెద్ద టైగర్ రిజర్వ్, స్వచ్ఛమైన సహజ మంచినీటి ఊటలతో నిత్యం ప్రవహించే మహానంది మరియు నవ నందుల క్షేత్రాలు నంద్యాల జిల్లా ప్రత్యేకతలు.",
      keyHighlights: [
        { icon: "🔱", label: "Srisailam Mallikarjuna Jyotirlinga", desc: "Rare dual Jyotirlinga and Maha Shakti Peetha on Krishna gorge" },
        { icon: "🐅", label: "Nallamala Nagarjunasagar Tiger Reserve", desc: "Dense deciduous forests harboring India's largest tiger sanctuary" },
        { icon: "💦", label: "Mahanandi Perennial Springs", desc: "Crystal-pure mineral water tanks maintaining 26.7°C year-round" },
        { icon: "🦁", label: "Ahobilam 9 Narasimha Kshetras", desc: "Ancient sacred forest shrines where Lord Narasimha manifested" }
      ],
      theme: {
        primary: "#263238",
        primaryLight: "#ECEFF1",
        secondary: "#1B5E20",
        accent: "#F57C00",
        gradient: "linear-gradient(135deg, #102027 0%, #263238 50%, #1b5e20 100%)",
        badgeBg: "#eceff1",
        badgeText: "#263238",
        cardBorder: "#90a4ae",
        patternType: "sacred-bilva",
        motifIcon: "🔱",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="6" x2="20" y2="36" stroke="#f57c00" stroke-width="3"/><path d="M12 12C12 20 28 20 28 12" stroke="#eceff1" stroke-width="2.5"/><circle cx="20" cy="18" r="3" fill="#f57c00"/></svg>`
      }
    }
  },

  // 15. NTR
  {
    id: "ntr",
    name: "NTR",
    nameTe: "ఎన్టీఆర్",
    headquarters: "Vijayawada",
    headquartersTe: "విజయవాడ",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Vijayawada", "Nandigama", "Tiruvuru"],
    mandalsCount: 20,
    keyMandals: [
      {
        id: "vijayawada-rural",
        name: "Vijayawada Rural",
        nameTe: "విజయవాడ రూరల్",
        villages: ["Nunna", "Enikepadu", "Prasadampadu", "Gollapudi", "Ramavarappadu"]
      },
      {
        id: "nandigama",
        name: "Nandigama",
        nameTe: "నందిగామ",
        villages: ["Nandigama (HQ)", "Ithavaram", "Kanumuru", "Pedavaram"]
      },
      {
        id: "jaggaiahpet",
        name: "Jaggayyapeta",
        nameTe: "జగ్గయ్యపేట",
        villages: ["Jaggayyapeta Rural", "Chillakallu", "Vedadri", "Shermohamedpet"]
      }
    ],
    placeDetails: {
      placeName: "Kondapalli & Vijayawada",
      placeNameTe: "కొండపల్లి & విజయవాడ",
      specialty: "Kondapalli Softwood Toys (GI Tag No. 44) & Kanaka Durga Temple",
      specialtyTe: "కొండపల్లి బొమ్మలు (జీఐ) & ఇంద్రకీలాద్రి కనకదుర్గమ్మ క్షేత్రం",
      tag: "Official GI Tag No. 44 & State Commercial Hub",
      category: "Handicrafts & Sacred River Metropolis",
      photo: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Vibrant handcrafted traditional Kondapalli softwood toys and dancing doll figurines",
      photoCaption: "Artisan-carved Tella Poniki softwood dancing figurines from Kondapalli craft village.",
      whyFamous: "Kondapalli village in NTR district is globally celebrated for its 400-year-old heritage craft of Kondapalli toys (GI Tag No. 44), carved out of lightweight 'Tella Poniki' wood by the traditional Arya Kshatriya community. Depicting dancing dolls, Ambari elephants, and village folklore, they grace Dasara celebrations across the globe. Vijayawada also houses the revered Kanaka Durga Temple on Indrakeeladri hill and Prakasam Barrage on the Krishna River.",
      whyFamousTe: "ఎన్టీఆర్ జిల్లాలోని కొండపల్లి గ్రామం 400 ఏళ్ల సంప్రదాయ 'తెల్ల పొనికి' చెక్క బొమ్మల తయారీకి ప్రపంచ ప్రసిద్ధి (GI Tag No. 44). ఆటాపాటల బొమ్మలు, అంబారీ ఏనుగులు, గ్రామీణ జీవన శైలి ప్రతిబింబించే ఈ కళ కళాకారుల ప్రతిభకు తార్కాణం. అలాగే ఇంద్రకీలాద్రిపై వెలసిన కనకదుర్గమ్మ దేవాలయం, కృష్ణా నదిపై ప్రకాశం బ్యారేజ్ మరియు చారిత్రక మొగల్రాజపురం గుహలు ఈ జిల్లా గర్వకారణం.",
      keyHighlights: [
        { icon: "🧸", label: "Kondapalli Toys (GI Tag No. 44)", desc: "Hand-carved light Tella Poniki wood toys painted with vibrant lacquer" },
        { icon: "🛕", label: "Kanaka Durga Indrakeeladri", desc: "Revered Swayambhu Devi shrine overlooking the holy Krishna river" },
        { icon: "🌊", label: "Prakasam Barrage (1,223m)", desc: "Iconic river regulator controlling delta canal lifeblood since 1855" },
        { icon: "🏰", label: "Kondapalli 14th-Century Fort", desc: "Historic rock fortress with Dargah, Gaja Mahal, and panoramic battlements" }
      ],
      theme: {
        primary: "#2E7D32",
        primaryLight: "#E8F5E9",
        secondary: "#D32F2F",
        accent: "#FBC02D",
        gradient: "linear-gradient(135deg, #1b5e20 0%, #d32f2f 50%, #fbc02d 100%)",
        badgeBg: "#e8f5e9",
        badgeText: "#2e7d32",
        cardBorder: "#a5d6a7",
        patternType: "kondapalli-craft",
        motifIcon: "🧸",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="14" r="6" fill="#fbc02d"/><path d="M14 20H26L28 34H12L14 20Z" fill="#d32f2f"/><rect x="18" y="20" width="4" height="14" fill="#2e7d32"/></svg>`
      }
    }
  },

  // 16. PALNADU
  {
    id: "palnadu",
    name: "Palnadu",
    nameTe: "పల్నాడు",
    headquarters: "Narasaraopet",
    headquartersTe: "నరసరావుపేట",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Narasaraopet", "Gurazala", "Satenapalli"],
    mandalsCount: 28,
    keyMandals: [
      {
        id: "narasaraopet",
        name: "Narasaraopet",
        nameTe: "నరసరావుపేట",
        villages: ["Narasaraopet Rural", "Kotappakonda", "Jonnalagadda", "Prakash Nagar"]
      },
      {
        id: "gurazala",
        name: "Gurazala",
        nameTe: "గురజాల",
        villages: ["Gurazala (HQ)", "Daida", "Madugula", "Pulipadu"]
      },
      {
        id: "sattenapalle",
        name: "Sattenapalle",
        nameTe: "సత్తెనపల్లి",
        villages: ["Sattenapalle Rural", "Dhulipalla", "Kandlagunta", "Panidem"]
      }
    ],
    placeDetails: {
      placeName: "Kotappakonda & Nagarjunakonda",
      placeNameTe: "కోటప్పకొండ & నాగార్జునకొండ",
      specialty: "Kotappakonda Prabhalu Illuminated Mega-Towers & Buddhist Heritage",
      specialtyTe: "కోటప్పకొండ విద్యుత్ ప్రభల ఉత్సవం & నాగార్జునకొండ బౌద్ధ క్షేత్రం",
      tag: "Spectacular Mahashivaratri Prabhalu & Buddhist Island",
      category: "Festive Architecture & World Buddhist Heritage",
      photo: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Vibrant festive illuminated towering structures at night celebration in Palnadu",
      photoCaption: "Soaring 100-foot illuminated bamboo Prabhalu during Kotappakonda Mahashivaratri.",
      whyFamous: "Palnadu is renowned worldwide for the breathtaking Mahashivaratri festival at Kotappakonda Sri Trikoteswara Swamy hill shrine, where village communities construct colossal 80 to 100-foot bamboo and timber towers ('Prabhalu') illuminated with thousands of lights and brought on decorated bullock carts. The district is also home to Nagarjunakonda, an island museum in the Nagarjunasagar reservoir preserving world-class 2nd-century Mahayana Buddhist university relics.",
      whyFamousTe: "కోటప్పకొండ త్రికోటేశ్వర స్వామి మహాశివరాత్రి తిరునాళ్ల సందర్భంగా రైతులు తరలించే 80 నుండి 100 అడుగుల ఎత్తైన అద్భుతమైన విద్యుత్ ప్రభలు పల్నాడు జిల్లా ప్రత్యేక వైభవం. అలాగే ఆచార్య నాగార్జునుడు బోధించిన చారిత్రక 2వ శతాబ్దపు బౌద్ధ మహాక్షేత్రం నాగార్జునకొండ మరియు చారిత్రక పల్నాటి వీరచరిత్ర ఈ నేల సొంతం.",
      keyHighlights: [
        { icon: "✨", label: "Kotappakonda Prabhalu (100 ft)", desc: "Sky-touching illuminated bamboo festive towers carried on bullock carts" },
        { icon: "☸️", label: "Nagarjunakonda Island Museum", desc: "Salvaged Buddhist stupas, chaityas, and relics in Nagarjunasagar lake" },
        { icon: "⚔️", label: "Palnati Veera Charitra Lore", desc: "Historic 12th-century battle site championed by Brahma Naidu and Nayakuralu Nagamma" },
        { icon: "🌾", label: "Cotton & Mirchi Agricultural Belt", desc: "Prosperous farming plains fed by Nagarjunasagar right main canal" }
      ],
      theme: {
        primary: "#FF6F00",
        primaryLight: "#FFF3E0",
        secondary: "#E65100",
        accent: "#C2185B",
        gradient: "linear-gradient(135deg, #e65100 0%, #ff6f00 50%, #c2185b 100%)",
        badgeBg: "#fff3e0",
        badgeText: "#e65100",
        cardBorder: "#ffcc80",
        patternType: "festive-prabha",
        motifIcon: "🛕",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="4" x2="20" y2="36" stroke="#ff6f00" stroke-width="3"/><polygon points="20,6 10,24 30,24" fill="#ffb300"/><rect x="14" y="24" width="12" height="10" fill="#e65100"/><circle cx="20" cy="15" r="2.5" fill="#ffffff"/></svg>`
      }
    }
  },

  // 17. PARVATHIPURAM MANYAM
  {
    id: "parvathipuram-manyam",
    name: "Parvathipuram Manyam",
    nameTe: "పార్వతీపురం మన్యం",
    headquarters: "Parvathipuram",
    headquartersTe: "పార్వతీపురం",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Parvathipuram", "Palakonda"],
    mandalsCount: 15,
    keyMandals: [
      {
        id: "parvathipuram",
        name: "Parvathipuram",
        nameTe: "పార్వతీపురం",
        villages: ["Parvathipuram Rural", "Mrutyunjayanagaram", "Balagudaba", "Venkampeta"]
      },
      {
        id: "palakonda",
        name: "Palakonda",
        nameTe: "పాలకొండ",
        villages: ["Palakonda (HQ)", "Singupuram", "Garugubilli", "Gopalapuram"]
      },
      {
        id: "salur",
        name: "Salur",
        nameTe: "సాలూరు",
        villages: ["Salur Rural", "Pachipenta", "Makkuva", "Duggeru"]
      }
    ],
    placeDetails: {
      placeName: "Savara Tribal Manyam & Nagavali Valleys",
      placeNameTe: "సవర గిరిజన ప్రాంతం & నాగావళి లోయ",
      specialty: "Indigenous Savara Idital Tribal Wall Art & Cashew Agro-Forestry",
      specialtyTe: "సవర గిరిజనుల ఇడితాల్ కుడ్య చిత్రకళ & జీడిమామిడి అటవీ సంస్కృతి",
      tag: "Indigenous Tribal Living Heritage",
      category: "Tribal Folklore & Natural Valley Ecosystem",
      photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Picturesque green rolling mountains and terraced agricultural valleys of Manyam",
      photoCaption: "Pristine mist-clad Eastern Ghats hill ranges and tribal farm valleys in Manyam.",
      whyFamous: "Parvathipuram Manyam is the cultural sanctuary of indigenous tribal communities, particularly the ancient Savara and Jatapu tribes. The Savara people are celebrated for 'Idital'—sacred geometric wall paintings crafted with natural rice flour, earth pigments, and wild resins that depict ancestral communion, agriculture, and nature. The district is also rich in organic turmeric, high-grade cashew nuts, and the pristine river valleys of Nagavali and Suvarnamukhi.",
      whyFamousTe: "పార్వతీపురం మన్యం జిల్లా ప్రాచీన సవర మరియు జాతాపు గిరిజన తెగల సంస్కృతికి ప్రతిరూపం. సవర గిరిజనులు తమ ఇళ్ల గోడలపై బియ్యపు పిండి, సహజ రంగులతో గీసే పవిత్ర 'ఇడితాల్' చిత్రకళ అంతర్జాతీయంగా ప్రసిద్ధి చెందింది. స్వచ్ఛమైన నాగావళి మరియు సువర్ణముఖి నదులు, సేంద్రీయ పసుపు మరియు విస్తారమైన జీడిమామిడి తోటలు ఈ మన్య ప్రాంత వైభవం.",
      keyHighlights: [
        { icon: "🎨", label: "Savara Idital Wall Paintings", desc: "Ancient indigenous ritual mural art depicting community and spirits" },
        { icon: "🌰", label: "Cashew & Turmeric Agro-Economy", desc: "Rich hill-slope cultivation of organic spices and processing units" },
        { icon: "🌊", label: "Nagavali River Cascades", desc: "Scenic hill tributaries feeding lush agricultural paddy terraces" },
        { icon: "🌿", label: "Thotapalli Barrage & Wildlife", desc: "Important irrigation reservoir supporting North Coastal biodiversity" }
      ],
      theme: {
        primary: "#8D6E63",
        primaryLight: "#EFEBE9",
        secondary: "#6D4C41",
        accent: "#FBC02D",
        gradient: "linear-gradient(135deg, #4e342e 0%, #8d6e63 50%, #fbc02d 100%)",
        badgeBg: "#efebe9",
        badgeText: "#6d4c41",
        cardBorder: "#bcaaa4",
        patternType: "tribal-idital",
        motifIcon: "🎨",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="10" r="4" fill="#fbc02d"/><line x1="20" y1="14" x2="20" y2="26" stroke="#6d4c41" stroke-width="2.5"/><line x1="12" y1="18" x2="28" y2="18" stroke="#6d4c41" stroke-width="2"/><line x1="20" y1="26" x2="14" y2="34" stroke="#6d4c41" stroke-width="2"/><line x1="20" y1="26" x2="26" y2="34" stroke="#6d4c41" stroke-width="2"/></svg>`
      }
    }
  },

  // 18. PRAKASAM
  {
    id: "prakasam",
    name: "Prakasam",
    nameTe: "ప్రకాశం",
    headquarters: "Ongole",
    headquartersTe: "ఒంగోలు",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Ongole", "Markapur", "Kanigiri"],
    mandalsCount: 38,
    keyMandals: [
      {
        id: "ongole-rural",
        name: "Ongole Rural",
        nameTe: "ఒంగోలు రూరల్",
        villages: ["Kothapatnam", "Pelluru", "Cheruvukommupalem", "Karavadi", "Mukthinuthalapadu"]
      },
      {
        id: "markapur",
        name: "Markapur",
        nameTe: "మార్కాపురం",
        villages: ["Markapur Rural", "Tarlupadu", "Cumbum", "Podili"]
      },
      {
        id: "kanigiri",
        name: "Kanigiri",
        nameTe: "కనిగిరి",
        villages: ["Kanigiri (HQ)", "Chakirala", "Punugodu", "Takkellapadu"]
      }
    ],
    placeDetails: {
      placeName: "Ongole & Chimakurthy",
      placeNameTe: "ఒంగోలు & చీమకుర్తి",
      specialty: "World-Renowned Ongole Breed Cattle (Bos indicus) & Galaxy Granite",
      specialtyTe: "ప్రపంచ ప్రసిద్ధ ఒంగోలు జాతి గిత్తలు & చీమకుర్తి బ్లాక్ గెలాక్సీ గ్రానైట్",
      tag: "Global Livestock Genetic Heritage & Rare Minerals",
      category: "Indigenous Livestock & Natural Stone",
      photo: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Majestic white hump Ongole cattle bull standing proud in open grassland",
      photoCaption: "The world-famous majestic, heat-resistant Ongole cattle bull breed (Bos indicus).",
      whyFamous: "Prakasam district is world-renowned as the native home of the majestic Ongole cattle breed (Bos indicus). Acclaimed for their immense muscular power, disease resistance, and heat tolerance, Ongole bulls were exported globally to Brazil and the Americas, forming the genetic foundation of international tropical beef and dairy herds. The district is equally famous for Chimakurthy's Black Galaxy Granite with golden bronzite flecks and historic Silk Route port Motupalli.",
      whyFamousTe: "ప్రపంచ పశు సంపదలో విశిష్ట స్థానం సంపాదించుకున్న ఒంగోలు జాతి గిత్తలకు ప్రకాశం జిల్లా జన్మస్థలం. వీటి దృఢత్వం మరియు రోగనిరోధక శక్తి కారణంగా బ్రెజిల్, అమెరికా వంటి దేశాలకు ఎగుమతి అయి అంతర్జాతీయ కీర్తి పొందాయి. అలాగే చీమకుర్తిలో లభించే బంగారు నక్షత్రాల వంటి బ్లాక్ గెలాక్సీ గ్రానైట్ మరియు మార్కోపోలో సందర్శించిన మోటుపల్లి పురాతన నౌకాశ్రయం ఈ జిల్లా గుర్తింపులు.",
      keyHighlights: [
        { icon: "🐂", label: "Ongole Cattle Breed (Bos indicus)", desc: "Globally celebrated indigenous livestock genetics exported worldwide" },
        { icon: "✨", label: "Chimakurthy Galaxy Granite", desc: "Rare deep-black granite with sparkling golden bronzite crystals" },
        { icon: "⚓", label: "Motupalli Ancient Maritime Port", desc: "Historic Kakatiya seaport visited and chronicled by traveler Marco Polo" },
        { icon: "💧", label: "Historic Cumbum Lake (15th C)", desc: "One of Asia's oldest man-made irrigation lakes built by Queen Varadarajan" }
      ],
      theme: {
        primary: "#212121",
        primaryLight: "#ECEFF1",
        secondary: "#424242",
        accent: "#FFD54F",
        gradient: "linear-gradient(135deg, #121212 0%, #212121 50%, #ffd54f 100%)",
        badgeBg: "#f5f5f5",
        badgeText: "#212121",
        cardBorder: "#ffe082",
        patternType: "galaxy-specks",
        motifIcon: "🐂",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M12 24C12 18 16 14 22 14C28 14 32 18 32 24L30 32H14L12 24Z" fill="#212121"/><circle cx="16" cy="18" r="2" fill="#ffd54f"/><circle cx="28" cy="18" r="2" fill="#ffd54f"/><circle cx="24" cy="24" r="1.5" fill="#ffd54f"/><circle cx="18" cy="27" r="1" fill="#ffd54f"/></svg>`
      }
    }
  },

  // 19. SRI POTTI SRIRAMULU NELLORE
  {
    id: "sri-potti-sriramulu-nellore",
    name: "Sri Potti Sriramulu Nellore",
    nameTe: "శ్రీ పొట్టి శ్రీరాములు నెల్లూరు",
    headquarters: "Nellore",
    headquartersTe: "నెల్లూరు",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Nellore", "Kavali", "Atmakur", "Kandukur"],
    mandalsCount: 38,
    keyMandals: [
      {
        id: "nellore-rural",
        name: "Nellore Rural",
        nameTe: "నెల్లూరు రూరల్",
        villages: ["Kovur", "Indukurpet", "Allur", "Kodavalur", "Damaramadugu"]
      },
      {
        id: "kavali",
        name: "Kavali",
        nameTe: "కావలి",
        villages: ["Kavali Rural", "Musunuru", "Maddurupadu", "Allurupadu"]
      },
      {
        id: "kandukur",
        name: "Kandukur",
        nameTe: "కందుకూరు",
        villages: ["Kandukur Rural", "Kovurpadu", "Malyadri", "Palakur"]
      }
    ],
    placeDetails: {
      placeName: "Pulicat Lake & Venkatagiri",
      placeNameTe: "పులికాట్ సరస్సు & వెంకటగిరి",
      specialty: "Venkatagiri Zari Sarees (GI) & Pulicat Lake Flamingo Festival",
      specialtyTe: "వెంకటగిరి జరీ చీరలు (జీఐ) & పులికాట్ సరస్సు ఫ్లెమింగోల ఉత్సవం",
      tag: "Official GI Tag No. 89 & Brackish Lagoon",
      category: "Fine Handloom Weaving & Coastal Wetland",
      photo: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Vibrant flock of pink greater flamingos wading through azure waters of Pulicat Lake",
      photoCaption: "Pink greater flamingos congregating at Pulicat Lake during winter migration.",
      whyFamous: "Nellore district is internationally renowned for Pulicat Lake, India's second largest brackish-water lagoon, hosting over 15,000 pink flamingos and migratory birds during the annual Flamingo Festival. Venkatagiri, within the district's handloom heartland, is globally celebrated for Venkatagiri Zari Sarees (GI Tag No. 89), known for ultra-fine 100-count cottons with genuine gold/silver motifs patronized by the royal Velugoti dynasty. Nellore is also India's shrimp aquaculture capital.",
      whyFamousTe: "భారతదేశంలోనే రెండవ అతిపెద్ద ఉప్పునీటి సరస్సు అయిన పులికాట్ సరస్సు నెల్లూరు తీరంలో ఉంది. ఏటా శీతాకాలంలో వేలాది గులాబీ వర్ణపు ఫ్లెమింగో పక్షులు ఇక్కడికి తరలివస్తాయి. అలాగే 300 ఏళ్ల నాటి వెలుగుగోటి రాజుల ఆదరణ పొందిన వెంకటగిరి జరీ పట్టు చీరలు (GI Tag No. 89) అత్యంత నాణ్యమైనవి. భారతదేశ ఆక్వాకల్చర్ (రొయ్యల సాగు) రాజధానిగా నెల్లూరు ఖ్యాతి గడించింది.",
      keyHighlights: [
        { icon: "🦩", label: "Pulicat Lake Flamingo Haven", desc: "Annual migratory congregation of 15,000+ pink flamingos and pelicans" },
        { icon: "🥻", label: "Venkatagiri Sarees (GI Tag No. 89)", desc: "Fine 100-count handspun cotton with Jamdani gold zari buttas" },
        { icon: "🦐", label: "Shrimp Aquaculture Capital", desc: "Leading coastal seafood production and processing hub of India" },
        { icon: "🛕", label: "Jonnavada Mallikarjuna & Kamakshi", desc: "Sacred Pennar river shrine revered for spiritual fulfillments" }
      ],
      theme: {
        primary: "#C2185B",
        primaryLight: "#FCE4EC",
        secondary: "#E91E63",
        accent: "#FFB300",
        gradient: "linear-gradient(135deg, #880e4f 0%, #c2185b 50%, #ffb300 100%)",
        badgeBg: "#fce4ec",
        badgeText: "#c2185b",
        cardBorder: "#f48fb1",
        patternType: "flamingo-feather",
        motifIcon: "🦩",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M12 28C14 20 22 18 28 20C26 24 20 30 14 30Z" fill="#e91e63"/><path d="M28 20C30 14 26 8 20 8C16 8 16 12 18 14" stroke="#c2185b" stroke-width="2" fill="none"/><line x1="16" y1="30" x2="16" y2="38" stroke="#880e4f" stroke-width="2"/><line x1="20" y1="30" x2="22" y2="38" stroke="#880e4f" stroke-width="2"/></svg>`
      }
    }
  },

  // 20. SRI SATHYA SAI
  {
    id: "sri-sathya-sai",
    name: "Sri Sathya Sai",
    nameTe: "శ్రీ సత్యసాయి",
    headquarters: "Puttaparthi",
    headquartersTe: "పుట్టపర్తి",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Puttaparthi", "Kadiri", "Penukonda", "Dharmavaram"],
    mandalsCount: 32,
    keyMandals: [
      {
        id: "puttaparthi",
        name: "Puttaparthi",
        nameTe: "పుట్టపర్తి",
        villages: ["Puttaparthi Rural", "Kothacheruvu", "Bukkapatnam", "Prasanthi Nilayam"]
      },
      {
        id: "dharmavaram",
        name: "Dharmavaram",
        nameTe: "ధర్మవరం",
        villages: ["Dharmavaram Rural", "Kunuthuru", "Ravulacheruvu", "Mallireddypalli"]
      },
      {
        id: "kadiri",
        name: "Kadiri",
        nameTe: "కదిరి",
        villages: ["Kadiri Rural", "Kowlepalli", "Talupula", "Gandlapenta"]
      }
    ],
    placeDetails: {
      placeName: "Dharmavaram & Puttaparthi",
      placeNameTe: "ధర్మవరం & పుట్టపర్తి",
      specialty: "Dharmavaram Pure Silk Handlooms (GI) & Prasanthi Nilayam",
      specialtyTe: "ధర్మవరం పట్టు చీరలు (జీఐ) & ప్రశాంతి నిలయం అంతర్జాతీయ కేంద్రం",
      tag: "Official GI Tag No. 13 & Global Peace Center",
      category: "Mulberry Silk Sarees & Spiritual Sanctuary",
      photo: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Rich crimson silk saree with shimmering pure gold zari brocade pallu",
      photoCaption: "Lustrous heavy gold brocade pallu of an authentic Dharmavaram wedding silk saree.",
      whyFamous: "Sri Sathya Sai district is internationally acclaimed as the home of Dharmavaram Handloom Pattu Sarees (GI Tag No. 13), earning the title 'Silk City of Andhra Pradesh' with over 100,000 looms producing bridal sarees with broad gold brocade borders. The district headquarters, Puttaparthi, is the worldwide spiritual township of Prasanthi Nilayam founded by Sri Sathya Sai Baba, welcoming seekers from over 150 nations alongside free super-specialty hospitals.",
      whyFamousTe: "ఆంధ్రప్రదేశ్ పట్టు నగరంగా పేరొందిన ధర్మవరం చేనేత పట్టు చీరలకు ఈ జిల్లా పెట్టింది పేరు (GI Tag No. 13). విశాలమైన జరీ అంచులు, ముదురు రంగులు మరియు సంప్రదాయ బ్రోకేడ్ పల్లూలతో కూడిన పెళ్లి పట్టు చీరలకు ఇది ప్రసిద్ధి. పుట్టపర్తిలోని ప్రశాంతి నిలయం ప్రపంచ ఆధ్యాత్మిక కేంద్రంగా 150కి పైగా దేశాల భక్తులను ఆకర్షిస్తుంది.",
      keyHighlights: [
        { icon: "🥻", label: "Dharmavaram Silk Sarees (GI Tag No. 13)", desc: "Royal mulberry silk with broad contrast borders and gold brocade pallus" },
        { icon: "🕊️", label: "Prasanthi Nilayam (Puttaparthi)", desc: "Global universal spiritual township welcoming international seekers" },
        { icon: "🏥", label: "Sri Sathya Sai Super Speciality", desc: "Pioneering temple of healing offering free advanced medical care" },
        { icon: "🌳", label: "Thimmamma Marrimanu (Kadiri)", desc: "Historic giant banyan tree with canopies recognized by Guinness Records" }
      ],
      theme: {
        primary: "#880E4F",
        primaryLight: "#F8BBD0",
        secondary: "#AD1457",
        accent: "#FFB300",
        gradient: "linear-gradient(135deg, #4a0027 0%, #880e4f 50%, #ffb300 100%)",
        badgeBg: "#f8bbd0",
        badgeText: "#880e4f",
        cardBorder: "#f06292",
        patternType: "silk-brocade",
        motifIcon: "🥻",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="24" height="20" fill="#880e4f"/><rect x="8" y="24" width="24" height="6" fill="#ffb300"/><circle cx="20" cy="18" r="4" fill="#ffb300"/><circle cx="20" cy="18" r="2" fill="#880e4f"/></svg>`
      }
    }
  },

  // 21. SRIKAKULAM
  {
    id: "srikakulam",
    name: "Srikakulam",
    nameTe: "శ్రీకాకుళం",
    headquarters: "Srikakulam",
    headquartersTe: "శ్రీకాకుళం",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Srikakulam", "Tekkali", "Palasa"],
    mandalsCount: 30,
    keyMandals: [
      {
        id: "srikakulam-rural",
        name: "Srikakulam Rural",
        nameTe: "శ్రీకాకుళం రూరల్",
        villages: ["Arasavalli", "Singupuram", "Peddapadu", "Patha Srikakulam", "Kallepalli"]
      },
      {
        id: "palasa",
        name: "Palasa",
        nameTe: "పలాస",
        villages: ["Palasa-Kasibugga", "Brahmana Tarla", "Rangasai", "Laxmipuram"]
      },
      {
        id: "tekkali",
        name: "Tekkali",
        nameTe: "టెక్కలి",
        villages: ["Tekkali (HQ)", "Polaki", "Nandigam", "Kotabommali"]
      }
    ],
    placeDetails: {
      placeName: "Arasavalli & Ponduru",
      placeNameTe: "అరసవల్లి & పొందురు",
      specialty: "Ponduru Fine Handspun Khadi & Arasavalli Sun God Temple",
      specialtyTe: "పొందురు స్వచ్ఛమైన ఖాదీ వస్త్రాలు & అరసవల్లి సూర్యనారాయణ స్వామి ఆలయం",
      tag: "Freedom Khadi & 7th-Century Sun Shrine",
      category: "Handspun Heritage & Solar Temple",
      photo: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Golden morning sunlight illuminating ancient carved temple sanctum at Arasavalli",
      photoCaption: "Early dawn sun rays entering the sacred 7th-century sanctum at Arasavalli.",
      whyFamous: "Srikakulam is universally renowned for the 7th-century CE Arasavalli Sri Suryanarayana Swamy Temple, one of the rarest ancient Sun temples in India where twice a year early morning sun rays illuminate the deity's feet directly through the entrance towers. The district also houses Ponduru, world-famous for its gossamer-fine handspun organic khadi spun from indigenous red hill cotton using fish-jawbone combs, personally praised by Mahatma Gandhi.",
      whyFamousTe: "భారతదేశంలోనే అత్యంత ప్రాచీనమైన మరియు అరుదైన సూర్య దేవాలయాలలో ఒకటైన అరసవల్లి సూర్యనారాయణ స్వామి క్షేత్రం శ్రీకాకుళంలో ఉంది. సంవత్సరానికి రెండుసార్లు సూర్యకిరణాలు నేరుగా మూలవిరాట్టు పాదాలను తాకడం ఇక్కడి అద్భుతం. అలాగే మహాత్మా గాంధీ ప్రశంసలు పొందిన చేప దవడ ఎముకలతో దూసిన స్వచ్ఛమైన చేనేత పొందురు ఖాదీ మరియు పలాస జీడిపప్పు ఈ జిల్లా ఖ్యాతి.",
      keyHighlights: [
        { icon: "☀️", label: "Arasavalli Sun Temple (7th C)", desc: "Ancient Kalinga-style temple where equinox rays touch the deity" },
        { icon: "🧵", label: "Ponduru Fine Handspun Khadi", desc: "100-count organic hill cotton spun with indigenous fish-bone combs" },
        { icon: "🌰", label: "Palasa Cashew Processing Capital", desc: "Major international trading hub for roasted and raw cashews" },
        { icon: "🌊", label: "Kalingapatnam Historic Lighthouse", desc: "Ancient European and British port where Vamsadhara joins the sea" }
      ],
      theme: {
        primary: "#E65100",
        primaryLight: "#FFF8E1",
        secondary: "#FF8F00",
        accent: "#8D6E63",
        gradient: "linear-gradient(135deg, #bf360c 0%, #e65100 50%, #ff8f00 100%)",
        badgeBg: "#fff8e1",
        badgeText: "#e65100",
        cardBorder: "#ffe082",
        patternType: "sun-khadi",
        motifIcon: "☀️",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="8" fill="#ff8f00"/><line x1="20" y1="4" x2="20" y2="8" stroke="#e65100" stroke-width="2.5"/><line x1="20" y1="32" x2="20" y2="36" stroke="#e65100" stroke-width="2.5"/><line x1="4" y1="20" x2="8" y2="20" stroke="#e65100" stroke-width="2.5"/><line x1="32" y1="20" x2="36" y2="20" stroke="#e65100" stroke-width="2.5"/><line x1="9" y1="9" x2="12" y2="12" stroke="#e65100" stroke-width="2.5"/><line x1="28" y1="28" x2="31" y2="31" stroke="#e65100" stroke-width="2.5"/><line x1="9" y1="31" x2="12" y2="28" stroke="#e65100" stroke-width="2.5"/><line x1="28" y1="12" x2="31" y2="9" stroke="#e65100" stroke-width="2.5"/></svg>`
      }
    }
  },

  // 22. TIRUPATI
  {
    id: "tirupati",
    name: "Tirupati",
    nameTe: "తిరుపతి",
    headquarters: "Tirupati",
    headquartersTe: "తిరుపతి",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Tirupati", "Srikalahasti", "Gudur", "Sullurpeta"],
    mandalsCount: 34,
    keyMandals: [
      {
        id: "tirupati-rural",
        name: "Tirupati Rural",
        nameTe: "తిరుపతి రూరల్",
        villages: ["Chandragiri", "Peruru", "Avilala", "Tiruchanur", "Mangalam"]
      },
      {
        id: "srikalahasti",
        name: "Srikalahasti",
        nameTe: "శ్రీకాళహస్తి",
        villages: ["Srikalahasti Rural", "Yerpedu", "Thottambedu", "Kothapet"]
      },
      {
        id: "sullurpeta",
        name: "Sullurpeta",
        nameTe: "సూళ్లూరుపేట",
        villages: ["Sullurpeta (HQ)", "Sriharikota (SHAR)", "Tada", "Doravarisatram"]
      }
    ],
    placeDetails: {
      placeName: "Tirumala & Sriharikota",
      placeNameTe: "తిరుమల & శ్రీహరికోట",
      specialty: "Tirumala Venkateswara Temple, Tirupati Laddu (GI) & ISRO Spaceport",
      specialtyTe: "తిరుమల వేంకటేశ్వర స్వామి క్షేత్రం, లడ్డు (జీఐ) & ఇస్రో స్పేస్‌పోర్ట్",
      tag: "Kaliyuga Vaikuntham & India's Gateway to Space",
      category: "World Pilgrimage Capital & Space Science",
      photo: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Golden illuminated temple gopuram tower of Tirumala glowing in night sky",
      photoCaption: "The golden Ananda Nilayam tower atop the sacred Seshachalam hills in Tirumala.",
      whyFamous: "Tirupati is the world's most visited sacred pilgrimage destination, home to Lord Sri Venkateswara atop the holy seven Seshachalam peaks receiving over 70,000 devotees daily. It is globally famous for the sacred Tirupati Laddu Prasadam (GI Tag No. 120) and rare endemic Red Sanders forests. The district also houses the ancient Vayu Lingam temple at Srikalahasti and India's prestigious spaceport at Satish Dhawan Space Centre, Sriharikota.",
      whyFamousTe: "కలియుగ వైకుంఠమైన తిరుమల వేంకటేశ్వర స్వామి వారి దివ్య క్షేత్రం తిరుపతిలో ఉంది. ప్రతిరోజూ వేలాది మంది భక్తులు దర్శించుకునే ఈ క్షేత్రంలోని తిరుపతి లడ్డు ప్రసాదానికి భౌగోళిక గుర్తింపు (GI Tag No. 120) లభించింది. పంచభూత లింగాలలో ఒకటైన వాయులింగ క్షేత్రం శ్రీకాళహస్తి, చంద్రగిరి కోట మరియు భారత అంతరిక్ష పరిశోధన కేంద్రమైన ఇస్రో శ్రీహరికోట స్పేస్‌పోర్ట్ ఈ జిల్లాలో ఉండటం గర్వకారణం.",
      keyHighlights: [
        { icon: "🛕", label: "Tirumala Venkateswara Temple", desc: "Golden Ananda Nilayam vimana receiving pilgrims from across the globe" },
        { icon: "🟡", label: "Tirupati Laddu (GI Tag No. 120)", desc: "World-renowned sweet prasadam prepared in historic Potu kitchens" },
        { icon: "🚀", label: "ISRO Sriharikota Spaceport (SHAR)", desc: "Launchpad of India's historic Moon (Chandrayaan) and Sun (Aditya) missions" },
        { icon: "🌬️", label: "Srikalahasti Vayu Lingam", desc: "Pancha Bhoota Shiva shrine famed for Rahu-Ketu dosha nivarana" }
      ],
      theme: {
        primary: "#E65100",
        primaryLight: "#FFF8E1",
        secondary: "#FFB300",
        accent: "#0D1B2A",
        gradient: "linear-gradient(135deg, #7c2d12 0%, #e65100 50%, #ffb300 100%)",
        badgeBg: "#fff8e1",
        badgeText: "#e65100",
        cardBorder: "#ffe082",
        patternType: "temple-gopuram",
        motifIcon: "🛕",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><polygon points="20,4 12,28 28,28" stroke="#ffb300" stroke-width="2.5" fill="#e65100"/><rect x="14" y="28" width="12" height="6" fill="#7c2d12"/><circle cx="20" cy="16" r="3" fill="#ffffff"/><circle cx="20" cy="4" r="2.5" fill="#ffb300"/></svg>`
      }
    }
  },

  // 23. VISAKHAPATNAM
  {
    id: "visakhapatnam",
    name: "Visakhapatnam",
    nameTe: "విశాఖపట్నం",
    headquarters: "Visakhapatnam",
    headquartersTe: "విశాఖపట్నం",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Visakhapatnam", "Bheemunipatnam"],
    mandalsCount: 11,
    keyMandals: [
      {
        id: "bheemunipatnam",
        name: "Bheemunipatnam (Bheemili)",
        nameTe: "భీమునిపట్నం",
        villages: ["Bheemili (HQ)", "Tagarapuvalasa", "Chepaluppada", "Nidigattu", "Kothavalasa"]
      },
      {
        id: "anandapuram",
        name: "Anandapuram",
        nameTe: "ఆనందపురం",
        villages: ["Anandapuram (HQ)", "Vemulavalasa", "Gandiagudem", "Gambheeram"]
      },
      {
        id: "pendurthi",
        name: "Pendurthi",
        nameTe: "పెందుర్తి",
        villages: ["Pendurthi (HQ)", "Chinamushidiwada", "Sujatanagar", "Saripalle"]
      }
    ],
    placeDetails: {
      placeName: "RK Beach, Kailasagiri & Dolphin's Nose",
      placeNameTe: "ఆర్కే బీచ్, కైలాసగిరి & డాల్ఫిన్స్ నోస్",
      specialty: "City of Destiny, INS Kursura Submarine Museum & Natural Harbor",
      specialtyTe: "సాగర తీర నగరం, సబ్‌మెరైన్ మ్యూజియం & సహజ నౌకాశ్రయం",
      tag: "Eastern Naval Command & Jewel of the East Coast",
      category: "Metropolitan Coastline & Naval Heritage",
      photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Scenic promontory cliff rising over turquoise Bay of Bengal waters in Visakhapatnam",
      photoCaption: "Dolphin's Nose natural rocky promontory overlooking the Visakhapatnam coastline.",
      whyFamous: "Visakhapatnam, affectionately known as the 'City of Destiny' and 'The Jewel of the East Coast', is the largest metropolis in Andhra Pradesh and headquarters of the Eastern Naval Command. Renowned for its scenic coastline where the Eastern Ghats plunge directly into the Bay of Bengal, it features the INS Kursura Submarine Museum (Asia's first real submarine beach museum), the natural headland Dolphin's Nose, and Kailasagiri ropeway park.",
      whyFamousTe: "తూర్పు తీరపు రత్నంగా, భాగ్యనగరంగా ప్రసిద్ధి చెందిన విశాఖపట్నం ఆంధ్రప్రదేశ్ అతిపెద్ద తీర నగరం మరియు భారత తూర్పు నౌకాదళ ప్రధాన కేంద్రం. కొండలు మరియు సముద్రం కలిసే అద్భుతమైన తీర సౌందర్యం, ఆసియాలోనే మొట్టమొదటి బీచ్ సబ్‌మెరైన్ మ్యూజియం (INS కుర్సురా), డాల్ఫిన్స్ నోస్ లైట్‌హౌస్, కైలాసగిరి మరియు చారిత్రక భీమిలి బీచ్ విశాఖపట్నం ప్రత్యేకతలు.",
      keyHighlights: [
        { icon: "⚓", label: "INS Kursura Submarine Museum", desc: "First submarine museum in Asia preserving Soviet-built 1971 naval sub" },
        { icon: "🐬", label: "Dolphin's Nose & Lighthouse", desc: "Natural rocky promontory 358m high guiding ships for over a century" },
        { icon: "🚡", label: "Kailasagiri Hilltop Park", desc: "Panoramic cable car ride offering 360-degree views of the sea and city" },
        { icon: "🏖️", label: "Bheemunipatnam (Bheemili Beach)", desc: "Historic Dutch cemetery and scenic 24-km coastal marine drive" }
      ],
      theme: {
        primary: "#0A192F",
        primaryLight: "#E0F7FA",
        secondary: "#1B3B6F",
        accent: "#00B4D8",
        gradient: "linear-gradient(135deg, #020c1b 0%, #0a192f 50%, #00b4d8 100%)",
        badgeBg: "#e0f7fa",
        badgeText: "#0a192f",
        cardBorder: "#80deea",
        patternType: "maritime-compass",
        motifIcon: "⚓",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="10" r="4" stroke="#00b4d8" stroke-width="2.5"/><line x1="20" y1="14" x2="20" y2="34" stroke="#00b4d8" stroke-width="3"/><path d="M10 26C10 32 30 32 30 26" stroke="#00b4d8" stroke-width="3" fill="none"/><line x1="12" y1="18" x2="28" y2="18" stroke="#00b4d8" stroke-width="2.5"/></svg>`
      }
    }
  },

  // 24. VIZIANAGARAM
  {
    id: "vizianagaram",
    name: "Vizianagaram",
    nameTe: "విజయనగరం",
    headquarters: "Vizianagaram",
    headquartersTe: "విజయనగరం",
    region: "North Coastal",
    regionTe: "ఉత్తరాంధ్ర",
    revenueDivisions: ["Vizianagaram", "Bobbili", "Cheepurupalli"],
    mandalsCount: 27,
    keyMandals: [
      {
        id: "vizianagaram-rural",
        name: "Vizianagaram Rural",
        nameTe: "విజయనగరం రూరల్",
        villages: ["Dharmapuri", "Jonnada", "Kothapet", "Gunkalam", "Nellimarla"]
      },
      {
        id: "bobbili",
        name: "Bobbili",
        nameTe: "బొబ్బిలి",
        villages: ["Bobbili Rural", "Alajangi", "Pakki", "Metapalli"]
      },
      {
        id: "cheepurupalli",
        name: "Cheepurupalli",
        nameTe: "చీపురుపల్లి",
        villages: ["Cheepurupalli (HQ)", "Garividi", "Merakamudidam", "Karlam"]
      }
    ],
    placeDetails: {
      placeName: "Bobbili & Vizianagaram Fort",
      placeNameTe: "బొబ్బిలి & విజయనగరం కోట",
      specialty: "Bobbili Saraswati Veena Handcrafted String Instruments (GI) & Music City",
      specialtyTe: "బొబ్బిలి సరస్వతీ వీణ (జీఐ) & విజయనగరం చారిత్రక సంగీత కళాక్షేత్రం",
      tag: "Official GI Tag No. 175 & City of Music",
      category: "Classical Lute Instrument & Royal Citadel",
      photo: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Finely carved wooden Indian classical string musical instrument with brass tuning frets",
      photoCaption: "An artisan-carved authentic Bobbili Saraswati Veena crafted from jackfruit wood.",
      whyFamous: "Vizianagaram is heralded as the 'City of Music and Education' (Vidyala Nagaram). Bobbili within the district is internationally celebrated for the handcrafted Bobbili Veena (GI Tag No. 175), carved by generations of Sarvasiddi artisan families out of a single log of seasoned jackfruit wood (Ekanda Veena) known for crystalline acoustic resonance. The city also features the 1712 CE Vizianagaram Gajapati stone fort and the sacred Pydithalli Ammavari Sirimanotsavam.",
      whyFamousTe: "విద్యా నగరంగా, సంగీత నిలయంగా పేరొందిన విజయనగరం ఉత్తరాంధ్ర కళా హృదయం. బొబ్బిలి వీణకు (GI Tag No. 175) అంతర్జాతీయంగా అపారమైన ఖ్యాతి ఉంది. ఒకే పనస మొద్దుతో చెక్కే ఈ 'ఏకాండ వీణ' నాదస్వరం అద్భుతమైనది. 1712 లో నిర్మించిన విజయనగరం గజపతి కోట, ప్రసిద్ధ పైడితల్లి అమ్మవారి సిరిమానోత్సవం మరియు మహారాజా సంగీత కళాశాల ఈ జిల్లా విశిష్టతలు.",
      keyHighlights: [
        { icon: "🎻", label: "Bobbili Veena (GI Tag No. 175)", desc: "Carved from single seasoned jackfruit logs with distinct acoustic purity" },
        { icon: "🏰", label: "Vizianagaram Gajapati Fort (1712)", desc: "Historic stone palace with ornate arched gateways and Moti Mahal" },
        { icon: "🌺", label: "Pydithalli Ammavari Sirimanotsavam", desc: "Lakhs gather for the sacred aerial pole chariot ritual each Vijayadashami" },
        { icon: "🎵", label: "Maharaja Government Music College", desc: "First classical music college in AP nurturing legendary Carnatic maestros" }
      ],
      theme: {
        primary: "#4E342E",
        primaryLight: "#EFEBE9",
        secondary: "#5D4037",
        accent: "#D4AF37",
        gradient: "linear-gradient(135deg, #271410 0%, #4e342e 50%, #d4af37 100%)",
        badgeBg: "#efebe9",
        badgeText: "#4e342e",
        cardBorder: "#bcaaa4",
        patternType: "veena-frets",
        motifIcon: "🎻",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><ellipse cx="14" cy="26" rx="8" ry="6" fill="#4e342e"/><circle cx="28" cy="14" r="4" fill="#5d4037"/><rect x="12" y="8" width="4" height="20" fill="#d4af37"/><line x1="14" y1="8" x2="14" y2="28" stroke="#ffffff" stroke-width="1"/></svg>`
      }
    }
  },

  // 25. WEST GODAVARI
  {
    id: "west-godavari",
    name: "West Godavari",
    nameTe: "పశ్చిమ గోదావరి",
    headquarters: "Bhimavaram",
    headquartersTe: "భీమవరం",
    region: "Coastal Andhra",
    regionTe: "కోస్తా ఆంధ్ర",
    revenueDivisions: ["Bhimavaram", "Narasapuram", "Tadepalligudem"],
    mandalsCount: 19,
    keyMandals: [
      {
        id: "bhimavaram",
        name: "Bhimavaram",
        nameTe: "భీమవరం",
        villages: ["Bhimavaram Rural", "Losi", "Rayalam", "Komadavolu", "Durgada"]
      },
      {
        id: "narasapuram",
        name: "Narasapuram",
        nameTe: "నరసాపురం",
        villages: ["Narasapuram Rural", "Perupalem Beach", "Mogalthur", "Rustumbada"]
      },
      {
        id: "palakollu",
        name: "Palakollu",
        nameTe: "పాలకొల్లు",
        villages: ["Palakollu Rural", "Lankalakoderu", "Gorintada", "Chinnagollapalem"]
      }
    ],
    placeDetails: {
      placeName: "Narasapuram & Perupalem Beach",
      placeNameTe: "నరసాపురం & పేరుపాలెం బీచ్",
      specialty: "Narasapuram Handmade Crochet Lace Crafts (GI) & Coastal Aqua-Farming",
      specialtyTe: "నరసాపురం క్రోషెట్ లేస్ అల్లికలు (జీఐ) & ఆక్వా డెల్టా సంస్కృతి",
      tag: "Official GI Crochet Lace & Godavari Delta",
      category: "Fine Needlework & Delta Aqua-Culture",
      photo: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
      photoAlt: "Delicate white handmade crochet lace floral patterns crafted by master women artisans",
      photoCaption: "Exquisite hand-knitted crochet lace crafted by women artisans in Narasapuram.",
      whyFamous: "West Godavari is an emerald granary where the Godavari River creates bountiful paddy and aquaculture deltas. Narasapuram is globally celebrated for the 150-year-old craft of handmade crochet lace (GI Tag), woven by over 100,000 skilled women artisans into doilies and garments exported to Europe, Japan, and the USA. The district also houses Bhimavaram's Somarama and Palakollu's Ksheerarama Pancharama temples, along with Perupalem's serene beach.",
      whyFamousTe: "పశ్చిమ గోదావరి జిల్లా పచ్చని వరి చేలతో, ఆక్వా సాగుతో ఆంధ్రప్రదేశ్ ధాన్యాగారంగా విలసిల్లుతోంది. నరసాపురంలోని 1.5 లక్షల మంది మహిళా కళాకారులు అల్లే సున్నితమైన క్రోషెట్ లేస్ వస్త్రాలకు ప్రపంచవ్యాప్తంగా గుర్తింపు ఉంది (GI గుర్తింపు). అలాగే పాలకొల్లు క్షీరారామం, భీమవరం సోమారామం పంచారామ క్షేత్రాలు మరియు ఆహ్లాదకరమైన పేరుపాలెం బీచ్ ఈ జిల్లా ఆకర్షణలు.",
      keyHighlights: [
        { icon: "🧶", label: "Narasapuram Crochet Lace (GI)", desc: "150-year-old export craft employing over 100,000 women home-artisans" },
        { icon: "🛕", label: "Pancharama Kshetras (Somarama & Ksheerarama)", desc: "Two sacred 1,000-year-old Shiva temples with tall white spires" },
        { icon: "🏖️", label: "Perupalem Coastline", desc: "Golden coastal beach lined with swaying casuarina and palm groves" },
        { icon: "🦐", label: "Bhimavaram Aqua Powerhouse", desc: "Vibrant global hub of fresh prawn and fish culture technology" }
      ],
      theme: {
        primary: "#1B5E20",
        primaryLight: "#E8F5E9",
        secondary: "#2E7D32",
        accent: "#616161",
        gradient: "linear-gradient(135deg, #0d3810 0%, #1b5e20 50%, #455a64 100%)",
        badgeBg: "#e8f5e9",
        badgeText: "#1b5e20",
        cardBorder: "#a5d6a7",
        patternType: "crochet-lace",
        motifIcon: "🧶",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="14" stroke="#ffffff" stroke-width="2" stroke-dasharray="3 2"/><circle cx="20" cy="20" r="8" stroke="#a5d6a7" stroke-width="2"/><circle cx="20" cy="20" r="3" fill="#1b5e20"/></svg>`
      }
    }
  },

  // 26. YSR (KADAPA)
  {
    id: "ysr-kadapa",
    name: "YSR (Kadapa)",
    nameTe: "వైఎస్ఆర్ (కడప)",
    headquarters: "Kadapa",
    headquartersTe: "కడప",
    region: "Rayalaseema",
    regionTe: "రాయలసీమ",
    revenueDivisions: ["Kadapa", "Jammalamadugu", "Badvel", "Pulivendula"],
    mandalsCount: 36,
    keyMandals: [
      {
        id: "kadapa-rural",
        name: "Kadapa Rural",
        nameTe: "కడప రూరల్",
        villages: ["Chinnachowk", "Ukkayapalle", "Patha Cuddapah", "Putlampalle", "Utukur"]
      },
      {
        id: "pulivendula",
        name: "Pulivendula",
        nameTe: "పులివెందుల",
        villages: ["Pulivendula (HQ)", "Bakharapoor", "Brahmana Palli", "Simhadripuram"]
      },
      {
        id: "proddatur",
        name: "Proddatur",
        nameTe: "ప్రొద్దుటూరు",
        villages: ["Proddatur Rural", "Bollavaram", "Kallur", "Modameedapalli"]
      }
    ],
    placeDetails: {
      placeName: "Gandikota Grand Canyon & Fort",
      placeNameTe: "గండికోట గ్రాండ్ కాన్యన్ & కోట",
      specialty: "Gandikota Gorge & Fortress (The Grand Canyon of India)",
      specialtyTe: "గండికోట భారతదేశ గ్రాండ్ కాన్యన్ & ఎర్ర రాతి కోట",
      tag: "The Grand Canyon of India",
      category: "Geological Wonder & Fortress Architecture",
      photo: "images/gandikota.jpg",
      photoAlt: "Spectacular sunset view of deep red sandstone canyon and Pennar River gorge at Gandikota",
      photoCaption: "The breathtaking 300-foot red sandstone gorge of Gandikota carved by the Pennar River.",
      whyFamous: "Gandikota, globally acclaimed as 'The Grand Canyon of India', is a breathtaking natural gorge formed between the Erramala hills and the sacred Pennar River over millions of years. Crowned atop 300-foot sheer vertical red sandstone cliffs sits the majestic 13th-century Gandikota Fortress built by the Pemmasani Nayaks, featuring massive granaries, the carved Ranganatha Swamy temple, and Jamia Masjid. The district also boasts Vontimitta's monolithic Kodandarama temple and Ameen Peer Dargah.",
      whyFamousTe: "భారతదేశ గ్రాండ్ కాన్యన్‌గా ప్రసిద్ధి చెందిన గండికోట పెన్నానది ఎర్రమల కొండలను కోయడం వల్ల ఏర్పడిన అద్భుతమైన సహజ లోయ. 300 అడుగుల ఎత్తైన ఎర్రరాతి శిఖరాలపై 13వ శతాబ్దపు పెమ్మసాని నాయకులు నిర్మించిన గండికోట దుర్గం, రఘునాథస్వామి ఆలయం మరియు జామియా మసీదు ఉన్నాయి. ఒంటిమిట్ట కోదండరామ స్వామి ఆలయం మరియు అమీన్ పీర్ దర్గా కూడా ఈ జిల్లా ప్రత్యేకతలు.",
      keyHighlights: [
        { icon: "🏜️", label: "Grand Canyon of India (Pennar Gorge)", desc: "300-foot dramatic red sandstone canyon carved over geological eras" },
        { icon: "🏰", label: "13th-Century Gandikota Fortress", desc: "Impenetrable medieval stone citadel with granaries and watchtowers" },
        { icon: "🛕", label: "Vontimitta Kodandarama Temple", desc: "14th-century architectural masterpiece carved from black granite" },
        { icon: "🕌", label: "Ameen Peer Dargah (Asthana-e-Magdoor)", desc: "400-year-old Sufi shrine visited by dignitaries across faiths" }
      ],
      theme: {
        primary: "#A04000",
        primaryLight: "#FADBD8",
        secondary: "#B03A2E",
        accent: "#E59866",
        gradient: "linear-gradient(135deg, #4a1508 0%, #a04000 50%, #e59866 100%)",
        badgeBg: "#fbeee6",
        badgeText: "#a04000",
        cardBorder: "#edbb99",
        patternType: "canyon-strata",
        motifIcon: "🏜️",
        motifSvg: `<svg viewBox="0 0 40 40" fill="none" class="detail-motif-svg" xmlns="http://www.w3.org/2000/svg"><path d="M4 32L14 16L22 24L36 8V32H4Z" fill="#a04000"/><path d="M4 32L16 20L26 26L36 14" stroke="#e59866" stroke-width="2.5"/><circle cx="10" cy="10" r="3" fill="#f39c12"/></svg>`
      }
    }
  }
];

// Helper methods for querying and updating AP districts and places
const AP_DISTRICTS_HELPER = {
  getCount() {
    return AP_DISTRICTS_DATA.length;
  },

  getAll() {
    return AP_DISTRICTS_DATA;
  },

  getById(id) {
    if (!id) return null;
    const cleanId = id.toLowerCase().trim();
    return AP_DISTRICTS_DATA.find(d => 
      d.id === cleanId || 
      d.name.toLowerCase() === cleanId ||
      d.name.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
    );
  },

  getPlaceDetails(id) {
    const district = this.getById(id);
    return district ? district.placeDetails : null;
  },

  getAdjacentDistricts(id) {
    const cleanId = (id || '').toLowerCase().trim();
    const idx = AP_DISTRICTS_DATA.findIndex(d => 
      d.id === cleanId || 
      d.name.toLowerCase() === cleanId ||
      d.name.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
    );
    if (idx === -1) return { prev: null, next: null };
    const prevIdx = (idx - 1 + AP_DISTRICTS_DATA.length) % AP_DISTRICTS_DATA.length;
    const nextIdx = (idx + 1) % AP_DISTRICTS_DATA.length;
    return {
      prev: AP_DISTRICTS_DATA[prevIdx],
      next: AP_DISTRICTS_DATA[nextIdx]
    };
  },

  getRegions() {
    const regions = new Set();
    AP_DISTRICTS_DATA.forEach(d => regions.add(d.region));
    return Array.from(regions);
  },

  getCategories() {
    const categories = new Set();
    AP_DISTRICTS_DATA.forEach(d => {
      if (d.placeDetails && d.placeDetails.category) {
        categories.add(d.placeDetails.category);
      }
    });
    return Array.from(categories).sort();
  },

  getStates() {
    return [
      { id: "all", name: "All States", nameTe: "అన్ని రాష్ట్రాలు" },
      { id: "andhra-pradesh", name: "Andhra Pradesh (28 Districts)", nameTe: "ఆంధ్రప్రదేశ్ (28 జిల్లాలు)", count: 28, isPrimary: true }
    ];
  },

  getGiDistricts() {
    return AP_DISTRICTS_DATA.filter(d => {
      const p = d.placeDetails || {};
      return (p.tag && p.tag.includes("GI Tag")) || 
             (p.specialty && p.specialty.includes("GI Tag")) ||
             (p.whyFamous && p.whyFamous.includes("GI Tag"));
    });
  },

  getOfficialPortalUrl(id) {
    const cleanId = (id || '').toLowerCase().trim();
    const portalMap = {
      "alluri-sitharama-raju": "https://allurisitharamaraju.ap.gov.in/",
      "anakapalli": "https://anakapalli.ap.gov.in/",
      "ananthapuramu": "https://ananthapuramu.ap.gov.in/",
      "annamayya": "https://annamayya.ap.gov.in/",
      "bapatla": "https://bapatla.ap.gov.in/",
      "chittoor": "https://chittoor.ap.gov.in/",
      "dr-b-r-ambedkar-konaseema": "https://konaseema.ap.gov.in/",
      "east-godavari": "https://eastgodavari.ap.gov.in/",
      "eluru": "https://eluru.ap.gov.in/",
      "guntur": "https://guntur.ap.gov.in/",
      "kakinada": "https://kakinada.ap.gov.in/",
      "krishna": "https://krishna.ap.gov.in/",
      "kurnool": "https://kurnool.ap.gov.in/",
      "nandyal": "https://nandyal.ap.gov.in/",
      "ntr": "https://ntr.ap.gov.in/",
      "palnadu": "https://palnadu.ap.gov.in/",
      "parvathipuram-manyam": "https://parvathipurammanyam.ap.gov.in/",
      "prakasam": "https://prakasam.ap.gov.in/",
      "sri-potti-sriramulu-nellore": "https://spsnellore.ap.gov.in/",
      "sri-sathya-sai": "https://srisathyasai.ap.gov.in/",
      "srikakulam": "https://srikakulam.ap.gov.in/",
      "tirupati": "https://tirupati.ap.gov.in/",
      "visakhapatnam": "https://visakhapatnam.ap.gov.in/",
      "vizianagaram": "https://vizianagaram.ap.gov.in/",
      "west-godavari": "https://westgodavari.ap.gov.in/",
      "ysr-kadapa": "https://ysrkadapa.ap.gov.in/"
    };
    return portalMap[cleanId] || `https://${cleanId.replace(/[^a-z0-9]/g, '')}.ap.gov.in/`;
  },

  getOfficialSources(id) {
    const d = this.getById(id);
    if (!d) return [];
    const p = d.placeDetails || {};
    const portalUrl = this.getOfficialPortalUrl(d.id);

    return [
      {
        title: `${d.name} Official District Portal`,
        titleTe: `${d.nameTe} అధికారిక జిల్లా పోర్టల్`,
        url: portalUrl,
        authority: "National Informatics Centre (NIC) • Government of Andhra Pradesh",
        type: "administrative"
      },
      {
        title: "Andhra Pradesh Tourism Official Portal",
        titleTe: "ఆంధ్రప్రదేశ్ పర్యాటక అభివృద్ధి సంస్థ",
        url: "https://tourism.ap.gov.in/",
        authority: "AP Tourism Development Corporation (APTDC)",
        type: "tourism"
      },
      {
        title: "Geographical Indications Registry (Intellectual Property India)",
        titleTe: "భారత భౌగోళిక గుర్తింపు రిజిస్ట్రీ",
        url: "https://ipindia.gov.in/",
        authority: "Controller General of Patents, Designs and Trade Marks (CGPDTM)",
        type: "gi-registry"
      },
      {
        title: "Panchayati Raj & eGramSwaraj National Portal",
        titleTe: "పంచాయతీ రాజ్ & ఈ-గ్రామస్వరాజ్ పోర్టల్",
        url: "https://egramswaraj.gov.in/",
        authority: "Ministry of Panchayati Raj • Government of India",
        type: "panchayat"
      }
    ];
  },

  search(term, options = {}) {
    // Backwards compatibility with search(term, region)
    let region = 'all';
    let category = 'all';
    let giOnly = false;
    let state = 'all';
    let sortBy = 'name-asc';

    if (typeof options === 'string') {
      region = options;
    } else if (typeof options === 'object' && options !== null) {
      region = options.region || 'all';
      category = options.category || 'all';
      giOnly = !!options.giOnly;
      state = options.state || 'all';
      sortBy = options.sortBy || 'name-asc';
    }

    const q = (term || '').toLowerCase().trim();

    const filtered = AP_DISTRICTS_DATA.filter(d => {
      // 1. State filter (Andhra Pradesh is the primary state in this official portal)
      if (state !== 'all' && state !== 'andhra-pradesh') {
        return false;
      }

      // 2. Region filter
      const matchRegion = region === 'all' || d.region.toLowerCase() === region.toLowerCase();
      if (!matchRegion) return false;

      // 3. Category filter
      const p = d.placeDetails || {};
      if (category !== 'all' && p.category !== category) {
        return false;
      }

      // 4. GI Tag filter
      if (giOnly) {
        const hasGi = (p.tag && p.tag.includes("GI Tag")) || 
                      (p.specialty && p.specialty.includes("GI Tag")) ||
                      (p.whyFamous && p.whyFamous.includes("GI Tag"));
        if (!hasGi) return false;
      }

      // 5. Query matching
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.nameTe.includes(q) ||
        d.headquarters.toLowerCase().includes(q) ||
        d.headquartersTe.includes(q) ||
        d.region.toLowerCase().includes(q) ||
        d.regionTe.includes(q) ||
        (p.placeName && p.placeName.toLowerCase().includes(q)) ||
        (p.placeNameTe && p.placeNameTe.includes(q)) ||
        (p.specialty && p.specialty.toLowerCase().includes(q)) ||
        (p.specialtyTe && p.specialtyTe.includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.tag && p.tag.toLowerCase().includes(q)) ||
        d.keyMandals.some(m => m.name.toLowerCase().includes(q) || m.nameTe.includes(q))
      );
    });

    // 6. Sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'mandals-desc':
          return (b.mandalsCount || 0) - (a.mandalsCount || 0);
        case 'mandals-asc':
          return (a.mandalsCount || 0) - (b.mandalsCount || 0);
        case 'region':
          return a.region.localeCompare(b.region) || a.name.localeCompare(b.name);
        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  },

  getTotalMandalsCount() {
    return AP_DISTRICTS_DATA.reduce((sum, d) => sum + (d.mandalsCount || 0), 0);
  }
};


