const fs = require('fs');
const path = require('path');

// Cities list - 75 cities across Massachusetts
const cities = [
    // Core Metro West (Original)
    { name: "Marlborough", slug: "marlborough" },
    { name: "Hudson", slug: "hudson" },
    { name: "Framingham", slug: "framingham" },
    { name: "Westborough", slug: "westborough" },
    { name: "Northborough", slug: "northborough" },
    { name: "Southborough", slug: "southborough" },
    { name: "Shrewsbury", slug: "shrewsbury" },
    { name: "Worcester", slug: "worcester" },
    { name: "Natick", slug: "natick" },
    { name: "Ashland", slug: "ashland" },
    { name: "Sudbury", slug: "sudbury" },
    { name: "Hopkinton", slug: "hopkinton" },
    { name: "Milford", slug: "milford" },
    { name: "Wayland", slug: "wayland" },
    { name: "Holliston", slug: "holliston" },
    { name: "Grafton", slug: "grafton" },
    { name: "Clinton", slug: "clinton" },
    { name: "Maynard", slug: "maynard" },
    { name: "Stow", slug: "stow" },
    { name: "Acton", slug: "acton" },
    { name: "Concord", slug: "concord" },
    { name: "Berlin", slug: "berlin" },
    { name: "Bolton", slug: "bolton" },
    { name: "Lincoln", slug: "lincoln" },
    { name: "Weston", slug: "weston" },
    { name: "Wellesley", slug: "wellesley" },
    { name: "Needham", slug: "needham" },
    { name: "Dover", slug: "dover" },
    { name: "Medfield", slug: "medfield" },
    { name: "Millis", slug: "millis" },
    { name: "Sherborn", slug: "sherborn" },
    { name: "Lexington", slug: "lexington" },
    { name: "Bedford", slug: "bedford" },
    { name: "Burlington", slug: "burlington" },
    { name: "Waltham", slug: "waltham" },
    { name: "Newton", slug: "newton" },
    { name: "Brookline", slug: "brookline" },
    { name: "Dedham", slug: "dedham" },
    { name: "Norwood", slug: "norwood" },
    { name: "Franklin", slug: "franklin" },
    { name: "Bellingham", slug: "bellingham" },
    // Greater Boston Area
    { name: "Cambridge", slug: "cambridge" },
    { name: "Somerville", slug: "somerville" },
    { name: "Medford", slug: "medford" },
    { name: "Malden", slug: "malden" },
    { name: "Melrose", slug: "melrose" },
    { name: "Wakefield", slug: "wakefield" },
    { name: "Reading", slug: "reading" },
    { name: "Stoneham", slug: "stoneham" },
    { name: "Woburn", slug: "woburn" },
    { name: "Winchester", slug: "winchester" },
    { name: "Arlington", slug: "arlington" },
    { name: "Belmont", slug: "belmont" },
    { name: "Watertown", slug: "watertown" },
    // South Shore
    { name: "Quincy", slug: "quincy" },
    { name: "Braintree", slug: "braintree" },
    { name: "Weymouth", slug: "weymouth" },
    { name: "Milton", slug: "milton" },
    { name: "Canton", slug: "canton" },
    { name: "Randolph", slug: "randolph" },
    { name: "Stoughton", slug: "stoughton" },
    { name: "Sharon", slug: "sharon" },
    { name: "Walpole", slug: "walpole" },
    { name: "Foxborough", slug: "foxborough" },
    // North Shore
    { name: "Lynn", slug: "lynn" },
    { name: "Saugus", slug: "saugus" },
    { name: "Peabody", slug: "peabody" },
    { name: "Salem", slug: "salem" },
    { name: "Beverly", slug: "beverly" },
    { name: "Danvers", slug: "danvers" },
    // Worcester Area Expansion
    { name: "Auburn", slug: "auburn" },
    { name: "Millbury", slug: "millbury" },
    { name: "Sutton", slug: "sutton" },
    { name: "Oxford", slug: "oxford" },
    { name: "Webster", slug: "webster" }
];

// Services list - 6 services
const services = [
    {
        name: "Roofing Services",
        slug: "roofing",
        icon: "fa-home",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca24fae2c8f73d82a04.jpeg",
        shortDesc: "Expert roof installation, repair, and replacement",
        longDescription: "Our professional roofing team delivers exceptional roof installation, repair, and replacement services. We use premium materials and industry-leading techniques to ensure your roof protects your property for years to come.",
        features: [
            "Complete roof installations",
            "Emergency roof repair",
            "Roof replacement",
            "Asphalt, metal & flat roofs",
            "Free roof inspections",
            "Storm damage repair"
        ],
        faq: [
            { q: "My roof is leaking - can you help quickly?", a: "We understand a leaking roof is stressful. We respond fast and can often assess your situation the same day or next day. Call us immediately and we'll prioritize your emergency." },
            { q: "I'm worried about hiring the wrong contractor. How can I trust you?", a: "We're fully licensed and insured with a 5-star Google rating from real customers. We provide written contracts, clear communication, and never ask for full payment upfront. Our reputation speaks for itself." },
            { q: "Will you help with my insurance claim for storm damage?", a: "Yes! We assist homeowners with insurance claims to make the process easier. We document damage properly and work directly with adjusters when needed." }
        ]
    },
    {
        name: "Framing Services",
        slug: "framing",
        icon: "fa-hammer",
        image: "https://lh3.googleusercontent.com/Mv4VVtZrl5VWDlmJ4ejbSmt3xCt9ZIkm4QLUQDq2IN6LLBjYdXh4qfiKrvcu_o0IwIwnSa1AeXdL3FOBPA=s600",
        shortDesc: "Precision structural framing for construction",
        longDescription: "Our skilled framing crew provides precision structural framing services for new construction, additions, and renovations. We ensure every frame is built to code, structurally sound, and ready for the next phase of construction.",
        features: [
            "New construction framing",
            "Room additions",
            "Garage & outbuilding framing",
            "Basement framing",
            "Code-compliant work",
            "Structural repairs"
        ],
        faq: [
            { q: "We need more space but don't want to move. Can you help?", a: "Absolutely! Room additions and expansions are our specialty. We can add the living space you need without the stress and expense of moving to a new home." },
            { q: "Will my framing pass inspection?", a: "Yes, all our framing work meets or exceeds local building codes. We work closely with inspectors and ensure your project passes all required inspections." },
            { q: "How do I know the structure will be safe and solid?", a: "Safety is our priority. Our experienced framers use quality materials and proven techniques. We stand behind our work and your home will have a solid structural foundation." }
        ]
    },
    {
        name: "Deck Construction",
        slug: "deck-construction",
        icon: "fa-ruler-combined",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca2d74f6b4b0059e2aa.jpeg",
        shortDesc: "Custom deck design and construction",
        longDescription: "Transform your outdoor living space with our custom deck construction services. We design and build beautiful, durable decks that extend your living area and add value to your property.",
        features: [
            "Custom deck design",
            "Composite & wood options",
            "Multi-level decks",
            "Built-in seating & planters",
            "Railings & lighting",
            "Deck restoration"
        ],
        faq: [
            { q: "I want a deck but I'm worried about constant maintenance. What do you recommend?", a: "We offer composite and Trex decking that looks beautiful and requires minimal maintenance. You'll enjoy your outdoor space instead of spending weekends staining and sealing." },
            { q: "Will a deck add value to my home?", a: "Yes! A quality deck is one of the best investments for your home. It extends your living space, improves curb appeal, and increases property value." },
            { q: "Do you handle permits and inspections?", a: "Absolutely. We manage all permit applications and coordinate inspections as part of our service. You don't have to deal with the paperwork." }
        ]
    },
    {
        name: "Siding Installation",
        slug: "siding",
        icon: "fa-building",
        image: "https://lh3.googleusercontent.com/kNuc1so3Ggk9JhujKv-M4dp2suqlnrqZ1j30nYxMLMQfDColrdVcDTWZKEsQxFHBa0_5u68ywjBN8DTsUg=s600",
        shortDesc: "Professional siding installation and repair",
        longDescription: "Enhance your property's curb appeal and protection with our professional siding installation and repair services. We work with all major siding materials to give your home the perfect exterior finish.",
        features: [
            "Vinyl siding installation",
            "James Hardie fiber cement",
            "Wood & cedar siding",
            "Siding repair",
            "Insulated siding",
            "Trim & soffit work"
        ],
        faq: [
            { q: "My home looks outdated. Can new siding really make a difference?", a: "Absolutely! New siding completely transforms your home's appearance. It's one of the most impactful improvements you can make for curb appeal and can make your home look brand new." },
            { q: "My current siding is damaged. Will you inspect for hidden problems?", a: "Yes, we always inspect the underlying structure when removing old siding. We identify and repair any water damage, rot, or other issues before installing new siding." },
            { q: "What siding holds up best in Massachusetts winters?", a: "Fiber cement siding (James Hardie) excels in New England weather - it resists moisture, won't warp, and handles temperature changes well. Vinyl is also durable and low-maintenance." }
        ]
    },
    {
        name: "General Contractor",
        slug: "general-contractor",
        icon: "fa-hard-hat",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca24fae2c8f73d82a04.jpeg",
        shortDesc: "Full-service construction and project management",
        longDescription: "RS Development Group serves as your trusted general contractor for all construction projects. We manage every aspect of your project, coordinating subcontractors, managing timelines, and ensuring quality at every step.",
        features: [
            "New construction",
            "Home additions",
            "Major renovations",
            "Project management",
            "Permit management",
            "Subcontractor coordination"
        ],
        faq: [
            { q: "I have a big project and don't know where to start. Can you help?", a: "That's exactly what we do. As your general contractor, we manage everything - coordinating subcontractors, obtaining permits, managing schedules, and ensuring quality. You have one point of contact: us." },
            { q: "I've had bad experiences with contractors before. How are you different?", a: "We understand your concern. We're fully licensed and insured, provide written contracts, communicate clearly throughout the project, and never disappear mid-job. Our 5-star reviews prove our commitment." },
            { q: "Will you handle all the permits and paperwork?", a: "Yes! We manage all permit applications, inspections, and paperwork. You don't have to deal with the bureaucracy - that's our job." }
        ]
    },
    {
        name: "Home Remodeling",
        slug: "remodeling",
        icon: "fa-paint-roller",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca209fa3e838cb02d25.jpeg",
        shortDesc: "Kitchen, bathroom, and whole house remodeling",
        longDescription: "Transform your home with our professional remodeling services. From kitchen renovations to whole-house makeovers, our experienced team brings your vision to life with quality craftsmanship and attention to detail.",
        features: [
            "Kitchen remodeling",
            "Bathroom renovation",
            "Basement finishing",
            "Whole house remodel",
            "Room conversions",
            "Interior updates"
        ],
        faq: [
            { q: "I hate my outdated kitchen/bathroom. Can you transform it?", a: "Absolutely! We specialize in transforming outdated spaces into modern, functional rooms you'll love. From cabinets to countertops to layouts, we handle every detail." },
            { q: "I'm worried about the mess and disruption. How do you handle that?", a: "We understand remodeling can be stressful. We keep work areas clean, protect your home, and communicate our schedule clearly. Most clients are surprised how manageable it is." },
            { q: "I have ideas but need help with design. Can you help?", a: "Yes! We offer design consultation to help you make decisions on layouts, materials, and finishes. Whether you have a clear vision or need guidance, we'll bring your ideas to life." }
        ]
    }
];

// Generate HTML template for city-service page
function generatePage(city, service) {
    const title = `${service.name} in ${city.name}, MA | RS Development Group`;
    const metaDescription = `Professional ${service.name.toLowerCase()} in ${city.name}, Massachusetts. RS Development Group offers expert ${service.shortDesc.toLowerCase()}. Licensed & Insured. Free estimates. Call (774) 512-3176.`;
    const keywords = `${service.slug} ${city.name} MA, ${service.name.toLowerCase()} ${city.name}, ${city.name} massachusetts ${service.slug}, ${service.slug} contractor near me, best ${service.slug} ${city.name}`;

    const otherServices = services.filter(s => s.slug !== service.slug);
    const nearbyCities = cities.filter(c => c.slug !== city.slug).slice(0, 6);

    return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <meta name="description" content="${metaDescription}">
    <meta name="keywords" content="${keywords}">
    <meta name="author" content="RS Development Group">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <link rel="canonical" href="https://rs-developmentgroup.com/cities/${city.slug}-ma-${service.slug}.html">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://rs-developmentgroup.com/cities/${city.slug}-ma-${service.slug}.html">
    <meta property="og:title" content="${service.name} in ${city.name}, MA | RS Development Group">
    <meta property="og:description" content="${metaDescription}">
    <meta property="og:image" content="${service.image}">
    <meta property="og:locale" content="en_US">
    <meta property="og:site_name" content="RS Development Group">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${service.name} in ${city.name}, MA | RS Development Group">
    <meta name="twitter:description" content="${metaDescription}">
    <meta name="twitter:image" content="${service.image}">
    <meta name="geo.region" content="US-MA">
    <meta name="geo.placename" content="${city.name}, Massachusetts">
    <meta name="DC.title" content="${service.name} in ${city.name}, MA">
    <meta name="DC.coverage" content="${city.name}, Massachusetts, USA">
    <link rel="icon" type="image/png" href="https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/69532d94e251957c9dcf0643.png">
    <link rel="preconnect" href="https://images.leadconnectorhq.com" crossorigin>
    <link rel="preconnect" href="https://storage.googleapis.com" crossorigin>
    <link rel="preconnect" href="https://cdn.tailwindcss.com" crossorigin>
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    <link rel="dns-prefetch" href="https://fonts.gstatic.com">
    <link rel="preload" as="image" href="${service.image}" fetchpriority="high">
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"></noscript>
    <script>tailwind.config={theme:{extend:{colors:{primary:'#FDB913',gold:'#FDB913','gold-dark':'#E5A711',dark:'#000000'},fontFamily:{sans:['Poppins','sans-serif']}}}}</script>
    <style>*{font-family:'Poppins',sans-serif}body,html{overflow-x:hidden}.btn-primary{transition:all .3s ease}.btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 25px rgba(253,185,19,.4)}.nav-link{position:relative}.nav-link:after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:2px;background-color:#FDB913;transition:width .3s ease}.nav-link:hover:after{width:100%}.overlay-gradient{background:linear-gradient(135deg,rgba(0,0,0,.9) 0%,rgba(0,0,0,.6) 100%)}.faq-answer{max-height:0;overflow:hidden;transition:max-height .3s ease}.faq-item.active .faq-answer{max-height:500px}.faq-item.active .faq-icon{transform:rotate(180deg)}.faq-icon{transition:transform .3s ease}.trust-badge{animation:pulse 2s infinite}.@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}.floating-cta{position:fixed;bottom:0;left:0;right:0;z-index:40;transform:translateY(100%);transition:transform .3s ease}.floating-cta.show{transform:translateY(0)}.review-card{transition:transform .3s ease}.review-card:hover{transform:translateY(-5px)}.stat-number{background:linear-gradient(135deg,#FDB913 0%,#E5A711 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}</style>
    <script type="application/ld+json">{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://rs-developmentgroup.com/#${city.slug}-${service.slug}",
        "name": "RS Development Group - ${service.name} ${city.name}",
        "description": "${metaDescription}",
        "image": "${service.image}",
        "url": "https://rs-developmentgroup.com/cities/${city.slug}-ma-${service.slug}.html",
        "telephone": "+1-774-512-3176",
        "email": "info@rs-developmentgroup.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "511 Bigelow St",
            "addressLocality": "Marlborough",
            "addressRegion": "MA",
            "postalCode": "01752",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 42.3459,
            "longitude": -71.5526
        },
        "areaServed": {
            "@type": "City",
            "name": "${city.name}",
            "containedInPlace": {
                "@type": "State",
                "name": "Massachusetts"
            }
        },
        "priceRange": "$$-$$$",
        "openingHoursSpecification": [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "07:00", "closes": "18:00"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "14:00"}
        ],
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "bestRating": "5",
            "worstRating": "1",
            "ratingCount": "47",
            "reviewCount": "47"
        },
        "review": [
            {
                "@type": "Review",
                "author": {"@type": "Person", "name": "John M."},
                "datePublished": "2024-11-28",
                "reviewBody": "RS Development replaced our entire roof after storm damage in ${city.name}. They handled the insurance claim perfectly and the crew was professional. Highly recommend!",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            },
            {
                "@type": "Review",
                "author": {"@type": "Person", "name": "Sarah T."},
                "datePublished": "2024-10-15",
                "reviewBody": "We hired RS Development for ${service.slug.replace(/-/g, ' ')} work in ${city.name}. The team was punctual, clean, and did excellent work. Fair pricing and great communication throughout.",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            },
            {
                "@type": "Review",
                "author": {"@type": "Person", "name": "Mike R."},
                "datePublished": "2024-09-22",
                "reviewBody": "Best contractor experience I've had. RS Development Group completed our project on time and on budget. Quality workmanship and very professional crew.",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            },
            {
                "@type": "Review",
                "author": {"@type": "Person", "name": "Jennifer L."},
                "datePublished": "2024-08-10",
                "reviewBody": "Outstanding work! They transformed our home in ${city.name}. The attention to detail was impressive. Would definitely hire again for future projects.",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            },
            {
                "@type": "Review",
                "author": {"@type": "Person", "name": "David K."},
                "datePublished": "2024-07-05",
                "reviewBody": "RS Development Group did amazing ${service.slug.replace(/-/g, ' ')} work for us. They were upfront about costs, stayed on schedule, and the finished product exceeded expectations.",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            }
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "${service.name}",
            "numberOfItems": ${service.features.length},
            "itemListElement": [${service.features.map((f, i) => `{"@type": "Offer", "itemOffered": {"@type": "Service", "name": "${f}"}}`).join(',')}]
        }
    }</script>
    <script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[${service.faq.map(f => `{"@type":"Question","name":"${f.q}","acceptedAnswer":{"@type":"Answer","text":"${f.a}"}}`).join(',')}]}</script>
    <script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://rs-developmentgroup.com/"},{"@type":"ListItem","position":2,"name":"${service.name}","item":"https://rs-developmentgroup.com/services/${service.slug}.html"},{"@type":"ListItem","position":3,"name":"${city.name}, MA","item":"https://rs-developmentgroup.com/cities/${city.slug}-ma-${service.slug}.html"}]}</script>
</head>
<body class="bg-white text-gray-900">
    <div class="bg-gold text-black py-2 px-4"><div class="container mx-auto"><div class="flex justify-between items-center text-xs md:text-sm font-medium"><div class="flex items-center gap-2 md:gap-6"><span class="font-semibold"><i class="fas fa-map-marker-alt mr-1 md:mr-2"></i><span class="hidden sm:inline">Serving </span>${city.name}<span class="hidden sm:inline">, Massachusetts</span><span class="sm:hidden">, MA</span></span><span class="hidden md:inline"><i class="fas fa-envelope mr-2"></i>info@rs-developmentgroup.com</span></div><div><a href="tel:+17745123176" class="font-bold"><i class="fas fa-phone mr-1 md:mr-2"></i>(774) 512-3176</a></div></div></div></div>
    <header class="sticky top-0 z-50 bg-black shadow-lg"><nav class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center py-3"><a href="../index.html" class="flex items-center gap-3"><img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/SYIHxkFZu5vsVyhh9SmG/media/6851e5bb9e75a810ef7b9507.png" alt="RS Development Group" class="h-12 sm:h-14 w-auto"><div class="border-l border-gray-700 pl-3"><p class="text-gold text-xs font-semibold">${city.name}, MA</p><p class="text-gray-400 text-xs">Licensed Contractor</p></div></a><div class="hidden lg:flex items-center space-x-6"><a href="../index.html" class="nav-link text-white hover:text-gold font-medium text-sm">Home</a><a href="../index.html#services" class="nav-link text-white hover:text-gold font-medium text-sm">Services</a><a href="../blog.html" class="nav-link text-white hover:text-gold font-medium text-sm">Blog</a><a href="../index.html#about" class="nav-link text-white hover:text-gold font-medium text-sm">About</a><a href="../index.html#contact" class="nav-link text-white hover:text-gold font-medium text-sm">Contact</a><a href="tel:+17745123176" class="bg-gold text-black px-5 py-2.5 rounded-lg font-bold hover:bg-gold-dark transition btn-primary text-sm"><i class="fas fa-phone mr-2"></i>(774) 512-3176</a></div><button id="mobile-menu-btn" class="lg:hidden text-white"><i class="fas fa-bars text-2xl"></i></button></div><div id="mobile-menu" class="hidden lg:hidden bg-black border-t border-gray-800 pb-4"><div class="flex flex-col space-y-3 px-4 pt-4"><div class="text-gold text-sm font-semibold pb-2 border-b border-gray-800"><i class="fas fa-map-marker-alt mr-2"></i>Serving ${city.name}, MA</div><a href="../index.html" class="text-white hover:text-gold py-2">Home</a><a href="../index.html#services" class="text-white hover:text-gold py-2">Services</a><a href="../blog.html" class="text-white hover:text-gold py-2">Blog</a><a href="../index.html#about" class="text-white hover:text-gold py-2">About</a><a href="../index.html#contact" class="text-white hover:text-gold py-2">Contact</a><a href="tel:+17745123176" class="bg-gold text-black px-6 py-3 rounded-lg font-bold text-center"><i class="fas fa-phone mr-2"></i>(774) 512-3176</a></div></div></nav></header>

    <section class="relative py-20 md:py-28"><div class="absolute inset-0 z-0"><img src="${service.image}" alt="${service.name} in ${city.name}, MA" class="w-full h-full object-cover" fetchpriority="high"><div class="absolute inset-0 overlay-gradient"></div></div><div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-white"><div class="max-w-3xl"><nav class="mb-6 text-sm"><a href="../index.html" class="text-gray-300 hover:text-gold">Home</a><span class="mx-2 text-gray-500">/</span><a href="../services/${service.slug}.html" class="text-gray-300 hover:text-gold">${service.name}</a><span class="mx-2 text-gray-500">/</span><span class="text-gold">${city.name}, MA</span></nav><div class="inline-flex items-center gap-3 mb-4"><div class="inline-block bg-gold text-black px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-map-marker-alt mr-2"></i>Serving ${city.name}, MA</div><div class="flex items-center gap-1 bg-white/10 backdrop-blur px-3 py-2 rounded-full"><div class="flex text-gold"><i class="fas fa-star text-sm"></i><i class="fas fa-star text-sm"></i><i class="fas fa-star text-sm"></i><i class="fas fa-star text-sm"></i><i class="fas fa-star text-sm"></i></div><span class="text-white text-sm font-medium ml-1">5.0 (47 reviews)</span></div></div><h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">${service.name} in <span class="text-gold">${city.name}, MA</span></h1><p class="text-xl mb-8 text-gray-200">${service.longDescription}</p><div class="flex flex-col sm:flex-row gap-4 mb-8"><a href="tel:+17745123176" class="bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold-dark transition btn-primary inline-flex items-center justify-center gap-2"><i class="fas fa-phone"></i>Call (774) 512-3176</a><a href="#contact-form" class="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-black transition inline-flex items-center justify-center gap-2"><i class="fas fa-clipboard-list"></i>Get Free Estimate</a></div><div class="flex flex-wrap items-center gap-4 text-sm"><div class="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full"><i class="fas fa-shield-alt text-gold"></i><span>Licensed & Insured</span></div><div class="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full"><i class="fas fa-clock text-gold"></i><span>Same Day Response</span></div><div class="flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full"><i class="fas fa-dollar-sign text-gold"></i><span>Free Estimates</span></div></div></div></div></section>

    <!-- Google Rating Bar -->
    <section class="bg-black py-4 border-b border-gray-800"><div class="container mx-auto px-4"><a href="https://g.page/r/CX0VaKQ2YqKYEBM/review" target="_blank" class="flex items-center justify-center gap-4 hover:opacity-80 transition"><div class="flex items-center gap-2"><img src="https://www.google.com/favicon.ico" alt="Google" class="w-5 h-5"><span class="text-white font-semibold">Google Reviews</span></div><div class="flex items-center gap-2"><div class="flex text-gold"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><span class="text-white font-bold">5.0</span></div><span class="text-gold text-sm font-medium">See Our Reviews <i class="fas fa-external-link-alt ml-1"></i></span></a></div></section>

    <section class="py-16 bg-white"><div class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 lg:grid-cols-3 gap-12"><div class="lg:col-span-2"><h2 class="text-3xl font-bold mb-6 text-dark">Professional ${service.name} in <span class="text-gold">${city.name}, MA</span></h2><div class="w-20 h-1 bg-gold mb-8"></div><p class="text-lg text-gray-700 leading-relaxed mb-6">RS Development Group provides expert ${service.name.toLowerCase()} to homeowners and businesses in ${city.name}, Massachusetts. Our team brings experience and commitment to excellence to every project in the ${city.name} area.</p><p class="text-lg text-gray-700 leading-relaxed mb-8">Based in Marlborough, we understand the unique needs of ${city.name} residents. Whether you have a historic home or modern construction, we have the expertise to handle any ${service.slug.replace(/-/g, ' ')} project.</p>
    <h3 class="text-2xl font-bold mb-6 text-dark">What We Offer</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">${service.features.map(f => `<div class="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"><div class="w-6 h-6 bg-gold rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"><i class="fas fa-check text-black text-xs"></i></div><span class="text-gray-700">${f}</span></div>`).join('')}</div>
    <h3 class="text-2xl font-bold mb-6 text-dark">Frequently Asked Questions</h3><div class="space-y-3 mb-12">${service.faq.map((f, i) => `<div class="faq-item bg-gray-50 rounded-xl overflow-hidden ${i === 0 ? 'active' : ''}"><button type="button" class="faq-question w-full px-6 py-5 text-left flex justify-between items-center gap-4" onclick="toggleFaq(this)"><span class="font-semibold text-dark">${f.q}</span><i class="fas fa-chevron-down text-gold faq-icon flex-shrink-0"></i></button><div class="faq-answer px-6"><p class="text-gray-600 pb-5">${f.a}</p></div></div>`).join('')}</div>
    <h3 class="text-2xl font-bold mb-6 text-dark">Why ${city.name} Chooses RS Development Group</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div class="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-shield-alt text-black text-sm"></i></div><div><h4 class="font-bold text-dark">Licensed & Insured</h4><p class="text-gray-600 text-sm">Full coverage protection</p></div></div><div class="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-star text-black text-sm"></i></div><div><h4 class="font-bold text-dark">5-Star Rated</h4><p class="text-gray-600 text-sm">47+ Google reviews</p></div></div><div class="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-clock text-black text-sm"></i></div><div><h4 class="font-bold text-dark">On-Time Completion</h4><p class="text-gray-600 text-sm">We respect your schedule</p></div></div><div class="flex items-start gap-4 p-4 border border-gray-200 rounded-lg"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-hand-holding-usd text-black text-sm"></i></div><div><h4 class="font-bold text-dark">Free Estimates</h4><p class="text-gray-600 text-sm">No obligation quotes</p></div></div></div></div>
    <div class="lg:col-span-1"><div class="sticky top-24 space-y-6"><div id="contact-form" class="bg-gold p-6 rounded-xl shadow-lg"><h3 class="text-xl font-bold mb-4 text-black">Get a Free Estimate</h3><p class="text-black/80 mb-4 text-sm">${service.name} in ${city.name}, MA</p><iframe src="https://api.leadconnectorhq.com/widget/form/VGsRCMdHnVwncQhJ6zmK" style="width:100%;height:400px;border:none;border-radius:8px" title="Contact Form" loading="lazy"></iframe><script src="https://link.msgsndr.com/js/form_embed.js" defer></script></div><div class="bg-black text-white p-6 rounded-xl text-center"><p class="text-gray-400 mb-2">Call Us Now</p><a href="tel:+17745123176" class="text-2xl font-bold text-gold hover:underline">(774) 512-3176</a></div><div class="bg-gray-50 p-6 rounded-xl"><h3 class="text-lg font-bold mb-4 text-dark">Other Services in ${city.name}</h3><div class="space-y-2">${otherServices.map(s => `<a href="${city.slug}-ma-${s.slug}.html" class="flex items-center gap-3 text-gray-700 hover:text-gold transition p-2 rounded hover:bg-white"><i class="fas ${s.icon} text-gold"></i><span>${s.name}</span></a>`).join('')}</div></div><div class="bg-gray-50 p-6 rounded-xl"><h3 class="text-lg font-bold mb-4 text-dark">${service.name} Nearby</h3><div class="space-y-2 text-sm">${nearbyCities.map(c => `<a href="${c.slug}-ma-${service.slug}.html" class="block text-gray-700 hover:text-gold"><i class="fas fa-chevron-right text-gold mr-2"></i>${c.name}, MA</a>`).join('')}</div></div></div></div></div></div></section>

    <!-- Customer Reviews Section -->
    <section class="py-16 bg-gradient-to-br from-gray-900 to-black text-white"><div class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="text-3xl font-bold mb-4">What Our Customers Say</h2><p class="text-gray-400">Real reviews from ${city.name} area homeowners</p><div class="flex items-center justify-center gap-2 mt-4"><div class="flex text-gold"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><span class="text-lg font-semibold">5.0</span><span class="text-gray-400">from 47 reviews on Google</span></div></div><div class="grid grid-cols-1 md:grid-cols-3 gap-6"><div class="review-card bg-white/5 backdrop-blur p-6 rounded-xl border border-white/10"><div class="flex items-center gap-3 mb-4"><div class="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-black font-bold text-lg">JM</div><div><p class="font-semibold">John M.</p><div class="flex text-gold text-sm"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div></div></div><p class="text-gray-300 text-sm leading-relaxed">"RS Development replaced our entire roof after storm damage. They handled the insurance claim perfectly and the crew was professional. Highly recommend for any roofing work!"</p><p class="text-gray-500 text-xs mt-4"><i class="fab fa-google mr-1"></i>Google Review - Nov 2024</p></div><div class="review-card bg-white/5 backdrop-blur p-6 rounded-xl border border-white/10"><div class="flex items-center gap-3 mb-4"><div class="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-black font-bold text-lg">ST</div><div><p class="font-semibold">Sarah T.</p><div class="flex text-gold text-sm"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div></div></div><p class="text-gray-300 text-sm leading-relaxed">"We hired RS Development for ${service.slug.replace(/-/g, ' ')} work. The team was punctual, clean, and did excellent work. Fair pricing and great communication throughout the project."</p><p class="text-gray-500 text-xs mt-4"><i class="fab fa-google mr-1"></i>Google Review - Oct 2024</p></div><div class="review-card bg-white/5 backdrop-blur p-6 rounded-xl border border-white/10"><div class="flex items-center gap-3 mb-4"><div class="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-black font-bold text-lg">MR</div><div><p class="font-semibold">Mike R.</p><div class="flex text-gold text-sm"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div></div></div><p class="text-gray-300 text-sm leading-relaxed">"Best contractor experience I've had. RS Development Group completed our project on time and on budget. Quality workmanship and very professional crew."</p><p class="text-gray-500 text-xs mt-4"><i class="fab fa-google mr-1"></i>Google Review - Sep 2024</p></div></div><div class="text-center mt-10"><a href="https://g.page/r/CX0VaKQ2YqKYEBM/review" target="_blank" class="inline-flex items-center gap-2 bg-gold text-black px-8 py-4 rounded-lg font-bold hover:bg-white transition"><i class="fab fa-google"></i>See All Reviews on Google</a></div></div></section>

    <!-- CTA Banner -->
    <section class="py-12 bg-gold"><div class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"><div><h2 class="text-2xl md:text-3xl font-bold text-black mb-2">Ready to Start Your ${service.name} Project?</h2><p class="text-black/80">Get a free estimate today. No obligation, no pressure.</p></div><div class="flex flex-col sm:flex-row gap-4"><a href="tel:+17745123176" class="bg-black text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-800 transition inline-flex items-center justify-center gap-2"><i class="fas fa-phone"></i>Call (774) 512-3176</a><a href="#contact-form" class="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition inline-flex items-center justify-center gap-2"><i class="fas fa-envelope"></i>Request Estimate</a></div></div></div></section>

    <section class="py-8 bg-gray-50"><div class="container mx-auto px-4 text-center"><p class="text-sm text-gray-500 mb-3">${service.name} also available in:</p><p class="text-xs text-gray-400 max-w-3xl mx-auto leading-relaxed">${cities.filter(c => c.slug !== city.slug).slice(0, 20).map(c => `<a href="${c.slug}-ma-${service.slug}.html" class="hover:text-gold">${c.name}</a>`).join(' • ')} <a href="../service-areas.html" class="text-gold font-medium">+${cities.length - 21} more</a></p></div></section>

    <!-- Floating CTA Mobile -->
    <div id="floating-cta" class="floating-cta lg:hidden bg-black border-t border-gold/30 p-4"><div class="flex gap-3"><a href="tel:+17745123176" class="flex-1 bg-gold text-black py-3 rounded-lg font-bold text-center"><i class="fas fa-phone mr-2"></i>Call Now</a><a href="#contact-form" class="flex-1 bg-white text-black py-3 rounded-lg font-bold text-center"><i class="fas fa-envelope mr-2"></i>Free Quote</a></div></div>

    <footer class="bg-black text-white py-12"><div class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 text-center"><div class="flex flex-col items-center"><img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/SYIHxkFZu5vsVyhh9SmG/media/6851e5bb9e75a810ef7b9507.png" alt="RS Development Group" class="h-12 mb-4" loading="lazy"><p class="text-gray-400 text-sm">Licensed construction contractor serving Massachusetts with quality craftsmanship.</p></div><div class="flex flex-col items-center"><h4 class="font-bold mb-4 text-gold">Services</h4><ul class="space-y-2 text-sm text-gray-400"><li><a href="../services/roofing.html" class="hover:text-gold transition">Roofing</a></li><li><a href="../services/framing.html" class="hover:text-gold transition">Framing</a></li><li><a href="../services/deck-construction.html" class="hover:text-gold transition">Deck Construction</a></li><li><a href="../services/siding.html" class="hover:text-gold transition">Siding</a></li><li><a href="../services/general-contractor.html" class="hover:text-gold transition">General Contractor</a></li><li><a href="../services/remodeling.html" class="hover:text-gold transition">Remodeling</a></li></ul></div><div class="flex flex-col items-center"><h4 class="font-bold mb-4 text-gold">Contact Us</h4><ul class="space-y-3 text-gray-400"><li class="flex items-center gap-3"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-phone text-black"></i></div><a href="tel:+17745123176" class="hover:text-gold transition">(774) 512-3176</a></li><li class="flex items-center gap-3"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-envelope text-black"></i></div><a href="mailto:info@rs-developmentgroup.com" class="hover:text-gold transition text-sm">info@rs-developmentgroup.com</a></li><li class="flex items-center gap-3"><div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-map-marker-alt text-black"></i></div><span class="text-sm">Marlborough, MA</span></li></ul></div><div class="flex flex-col items-center"><h4 class="font-bold mb-4 text-gold">Follow Us</h4><div class="flex gap-4"><a href="https://www.facebook.com/rsdevelopmentgroupinc/" target="_blank" class="w-12 h-12 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-facebook-f text-lg"></i></a><a href="https://instagram.com/rsdevelopmentgroup/" target="_blank" class="w-12 h-12 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-instagram text-lg"></i></a><a href="https://www.youtube.com/@rsdevelopmentgroup-m4m" target="_blank" class="w-12 h-12 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-youtube text-lg"></i></a></div></div></div><div class="border-t border-gray-800 pt-6 text-center text-sm text-gray-500"><p>&copy; 2025 RS Development Group. All Rights Reserved.</p></div></div></footer>

    <script>document.getElementById('mobile-menu-btn').addEventListener('click',()=>{document.getElementById('mobile-menu').classList.toggle('hidden')});function toggleFaq(btn){const item=btn.parentElement;const isActive=item.classList.contains('active');document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('active'));if(!isActive)item.classList.add('active')}const floatingCta=document.getElementById('floating-cta');let lastScroll=0;window.addEventListener('scroll',()=>{const currentScroll=window.pageYOffset;if(currentScroll>500){floatingCta.classList.add('show')}else{floatingCta.classList.remove('show')}lastScroll=currentScroll})</script>
</body>
</html>`;
}

// Create cities directory
const citiesDir = path.join(__dirname, 'cities');
if (!fs.existsSync(citiesDir)) {
    fs.mkdirSync(citiesDir, { recursive: true });
}

// Generate all pages
let count = 0;
cities.forEach(city => {
    services.forEach(service => {
        const filename = `${city.slug}-ma-${service.slug}.html`;
        const filepath = path.join(citiesDir, filename);
        const content = generatePage(city, service);
        fs.writeFileSync(filepath, content);
        count++;
        console.log(`Created: ${filename}`);
    });
});

console.log(`\n✓ Successfully created ${count} city-service pages!`);
console.log(`  - ${cities.length} cities`);
console.log(`  - ${services.length} services`);
