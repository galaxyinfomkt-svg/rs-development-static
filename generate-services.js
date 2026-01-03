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

// Services list
const services = [
    {
        name: "Roofing Services",
        slug: "roofing",
        icon: "fa-home",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca24fae2c8f73d82a04.jpeg",
        shortDesc: "Expert roof installation, repair, and replacement",
        longDescription: "Our professional roofing team delivers exceptional roof installation, repair, and replacement services. We use premium materials like GAF, Owens Corning, and CertainTeed to ensure your roof protects your home for decades.",
        features: [
            "Complete roof installations",
            "Emergency roof repair",
            "Roof replacement",
            "Storm damage repair",
            "Asphalt shingles",
            "Metal roofing",
            "Flat roof systems",
            "Roof inspections"
        ],
        faq: [
            { q: "How much does a new roof cost in Massachusetts?", a: "A new roof typically costs between $8,000-$25,000 depending on size, materials, and complexity. We provide free detailed estimates." },
            { q: "How long does a roof replacement take?", a: "Most residential roofs are completed in 1-3 days, weather permitting. We work efficiently to minimize disruption to your daily life." },
            { q: "What roofing materials do you recommend?", a: "For Massachusetts weather, we recommend architectural shingles for durability and longevity. Metal roofing is excellent for energy efficiency." },
            { q: "Do you handle insurance claims?", a: "Yes, we work directly with insurance companies and help document storm damage to ensure you receive fair compensation." }
        ]
    },
    {
        name: "Framing Services",
        slug: "framing",
        icon: "fa-drafting-compass",
        image: "https://lh3.googleusercontent.com/Mv4VVtZrl5VWDlmJ4ejbSmt3xCt9ZIkm4QLUQDq2IN6LLBjYdXh4qfiKrvcu_o0IwIwnSa1AeXdL3FOBPA=s600",
        shortDesc: "Structural framing for new construction and additions",
        longDescription: "Expert structural framing services for new construction, home additions, and renovations. Our skilled carpenters ensure your project has a solid, code-compliant foundation that will stand the test of time.",
        features: [
            "New construction framing",
            "Home additions",
            "Room expansions",
            "Basement finishing",
            "Attic conversions",
            "Load-bearing wall modifications",
            "Structural repairs",
            "Code-compliant work"
        ],
        faq: [
            { q: "What is included in framing services?", a: "Our framing services include wall framing, floor systems, roof trusses, headers, and all structural components needed for your project." },
            { q: "How long does framing take?", a: "Framing timelines vary by project size. A typical room addition takes 1-2 weeks, while a full house frame can take 2-4 weeks." },
            { q: "Do you handle permits?", a: "Yes, we handle all necessary building permits and coordinate inspections to ensure your project meets Massachusetts building codes." },
            { q: "Can you modify load-bearing walls?", a: "Yes, we specialize in structural modifications including load-bearing wall removal with proper header installation." }
        ]
    },
    {
        name: "Deck Construction",
        slug: "deck-construction",
        icon: "fa-tree",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca2d74f6b4b0059e2aa.jpeg",
        shortDesc: "Custom deck design and construction",
        longDescription: "Transform your outdoor living space with a custom-built deck. We design and construct beautiful, durable decks using premium materials including composite decking, pressure-treated lumber, and exotic hardwoods.",
        features: [
            "Custom deck design",
            "Composite decking (Trex, TimberTech)",
            "Pressure-treated wood decks",
            "Multi-level decks",
            "Deck railings and stairs",
            "Pergolas and shade structures",
            "Outdoor lighting",
            "Deck repairs and restoration"
        ],
        faq: [
            { q: "How much does a deck cost?", a: "Deck costs range from $15,000-$50,000+ depending on size, materials, and features. Composite decks cost more initially but require less maintenance." },
            { q: "Composite vs wood deck - which is better?", a: "Composite decks require less maintenance and last longer, while wood decks cost less initially and offer a natural look. We help you choose based on your needs." },
            { q: "Do I need a permit for a deck?", a: "Yes, Massachusetts requires permits for most deck construction. We handle all permitting and ensure your deck meets local building codes." },
            { q: "How deep do deck footings need to be?", a: "In Massachusetts, deck footings must be below the frost line - typically 48 inches deep to prevent heaving." }
        ]
    },
    {
        name: "Siding Installation",
        slug: "siding",
        icon: "fa-layer-group",
        image: "https://lh3.googleusercontent.com/kNuc1so3Ggk9JhujKv-M4dp2suqlnrqZ1j30nYxMLMQfDColrdVcDTWZKEsQxFHBa0_5u68ywjBN8DTsUg=s600",
        shortDesc: "Vinyl, fiber cement, and wood siding installation",
        longDescription: "Protect and beautify your home with professional siding installation. We work with all major siding materials including vinyl, James Hardie fiber cement, wood, and engineered wood to enhance your home's curb appeal and energy efficiency.",
        features: [
            "Vinyl siding installation",
            "James Hardie fiber cement",
            "Wood siding",
            "Engineered wood siding",
            "Siding repair",
            "House wrap installation",
            "Soffit and fascia",
            "Trim and accent work"
        ],
        faq: [
            { q: "How much does new siding cost?", a: "Siding costs range from $8,000-$30,000 depending on material and home size. Vinyl is most affordable, while James Hardie offers premium durability." },
            { q: "Vinyl vs fiber cement siding?", a: "Vinyl is affordable and low-maintenance. Fiber cement (James Hardie) costs more but offers superior durability, fire resistance, and a premium appearance." },
            { q: "How long does siding last?", a: "Vinyl siding lasts 20-40 years, fiber cement 30-50 years, and wood siding 20-40 years with proper maintenance." },
            { q: "Can new siding improve energy efficiency?", a: "Yes! Insulated siding can significantly reduce energy costs. We also ensure proper house wrap installation for optimal performance." }
        ]
    },
    {
        name: "General Contractor",
        slug: "general-contractor",
        icon: "fa-hard-hat",
        image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/68cc4ca209fa3e838cb02d25.jpeg",
        shortDesc: "Full-service construction management",
        longDescription: "As your general contractor, we manage every aspect of your construction project from start to finish. Our experienced team coordinates all trades, handles permits, and ensures your project is completed on time and within budget.",
        features: [
            "Project management",
            "Permit coordination",
            "Subcontractor management",
            "Quality control",
            "Timeline management",
            "Budget oversight",
            "Code compliance",
            "Final inspections"
        ],
        faq: [
            { q: "What does a general contractor do?", a: "We manage your entire project - hiring and coordinating subcontractors, obtaining permits, ensuring code compliance, and maintaining quality throughout." },
            { q: "Do I need a general contractor?", a: "For complex projects involving multiple trades or structural work, a GC ensures proper coordination, code compliance, and quality control." },
            { q: "How do you charge for GC services?", a: "We typically charge 10-20% of project cost for general contracting services, which covers management, coordination, and oversight." },
            { q: "Are you licensed and insured?", a: "Yes, we are fully licensed in Massachusetts and carry comprehensive general liability and workers compensation insurance." }
        ]
    },
    {
        name: "Home Remodeling",
        slug: "remodeling",
        icon: "fa-hammer",
        image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200",
        shortDesc: "Kitchen, bathroom, and whole house remodeling",
        longDescription: "Transform your living space with our comprehensive remodeling services. From kitchen and bathroom renovations to whole-house transformations, we bring your vision to life with quality craftsmanship and attention to detail.",
        features: [
            "Kitchen remodeling",
            "Bathroom renovation",
            "Basement finishing",
            "Room additions",
            "Open floor plan conversions",
            "Master suite additions",
            "Aging-in-place modifications",
            "Historic home renovations"
        ],
        faq: [
            { q: "How much does a kitchen remodel cost?", a: "Kitchen remodels range from $25,000-$100,000+ depending on scope. We offer options for every budget while maintaining quality." },
            { q: "How long does a bathroom remodel take?", a: "A typical bathroom remodel takes 2-4 weeks. We create detailed timelines and minimize disruption to your daily routine." },
            { q: "Can I live in my home during remodeling?", a: "Usually yes! We take measures to contain dust and minimize disruption. For major renovations, we can discuss temporary arrangements." },
            { q: "Do you handle design services?", a: "Yes, we offer design-build services and work with you to create plans that maximize your space and budget." }
        ]
    }
];

// Generate service page with all cities
function generateServicePage(service) {
    const otherServices = services.filter(s => s.slug !== service.slug);

    // Group cities by region
    const regions = {
        'Metro West': cities.slice(0, 31),
        'Greater Boston': cities.slice(31, 41).concat(cities.slice(41, 55)),
        'South Shore': cities.slice(55, 65),
        'North Shore': cities.slice(65, 71),
        'Worcester Area': [cities[7]].concat(cities.slice(71))
    };

    const citiesGrid = Object.entries(regions).map(([region, regionCities]) => `
                <div class="mb-8">
                    <h3 class="text-xl font-bold mb-4 text-gold">${region}</h3>
                    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                        ${regionCities.map(city => `
                        <a href="../cities/${city.slug}-ma-${service.slug}.html" class="bg-gray-50 hover:bg-gold hover:text-black px-4 py-3 rounded-lg text-center transition font-medium text-gray-700">
                            ${city.name}
                        </a>`).join('')}
                    </div>
                </div>`).join('');

    return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${service.name} Massachusetts | 75+ Cities | RS Development Group</title>
    <meta name="description" content="${service.shortDesc} in Massachusetts. Serving 75+ cities including Worcester, Cambridge, Newton, Quincy. Licensed & insured. Free estimates. Call (774) 512-3176.">
    <meta name="keywords" content="${service.slug} massachusetts, ${service.slug} near me, ${service.slug} contractor MA, ${cities.slice(0, 10).map(c => c.name).join(', ')}">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="https://rs-developmentgroup.com/services/${service.slug}.html">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${service.name} Massachusetts | RS Development Group">
    <meta property="og:description" content="${service.shortDesc}. Serving 75+ cities across Massachusetts.">
    <meta property="og:image" content="${service.image}">
    <link rel="icon" type="image/png" href="https://storage.googleapis.com/msgsndr/SYIHxkFZu5vsVyhh9SmG/media/69532d94e251957c9dcf0643.png">
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <script>tailwind.config={theme:{extend:{colors:{gold:'#FDB913','gold-dark':'#E5A711',dark:'#000000'},fontFamily:{sans:['Poppins','sans-serif']}}}}</script>
    <style>*{font-family:'Poppins',sans-serif}.btn-primary{transition:all .3s ease}.btn-primary:hover{transform:translateY(-2px);box-shadow:0 10px 25px rgba(253,185,19,.4)}.nav-link{position:relative}.nav-link:after{content:'';position:absolute;bottom:-2px;left:0;width:0;height:2px;background:#FDB913;transition:width .3s ease}.nav-link:hover:after{width:100%}.overlay-gradient{background:linear-gradient(135deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.7) 100%)}.faq-answer{max-height:0;overflow:hidden;transition:max-height .3s ease}.faq-item.active .faq-answer{max-height:500px}.faq-item.active .faq-icon{transform:rotate(180deg)}.faq-icon{transition:transform .3s ease}</style>
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "${service.name}",
        "description": "${service.longDescription}",
        "provider": {
            "@type": "LocalBusiness",
            "name": "RS Development Group",
            "telephone": "+1-774-512-3176",
            "address": {"@type": "PostalAddress", "streetAddress": "511 Bigelow St", "addressLocality": "Marlborough", "addressRegion": "MA", "postalCode": "01752"},
            "aggregateRating": {"@type": "AggregateRating", "ratingValue": "5.0", "ratingCount": "47"}
        },
        "areaServed": {"@type": "State", "name": "Massachusetts"},
        "serviceType": "${service.name}"
    }
    </script>
</head>
<body class="bg-white text-gray-900">
    <!-- Top Bar -->
    <div class="bg-gold text-black py-2 px-4">
        <div class="container mx-auto">
            <div class="flex md:hidden justify-between items-center text-xs font-medium">
                <a href="https://maps.google.com/?q=511+Bigelow+St+Marlborough+MA" class="flex items-center gap-1"><i class="fas fa-map-marker-alt"></i><span>Marlborough, MA</span></a>
                <a href="tel:+17745123176" class="flex items-center gap-1 font-bold"><i class="fas fa-phone"></i><span>(774) 512-3176</span></a>
            </div>
            <div class="hidden md:flex justify-between items-center text-sm font-medium">
                <div class="flex items-center gap-6">
                    <span><i class="fas fa-map-marker-alt mr-2"></i>511 Bigelow St, Marlborough, MA 01752</span>
                    <span><i class="fas fa-envelope mr-2"></i>info@rs-developmentgroup.com</span>
                </div>
                <a href="tel:+17745123176" class="font-bold"><i class="fas fa-phone mr-2"></i>(774) 512-3176</a>
            </div>
        </div>
    </div>

    <!-- Header -->
    <header class="sticky top-0 z-50 bg-black shadow-lg">
        <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center py-4">
                <a href="../index.html"><img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/SYIHxkFZu5vsVyhh9SmG/media/6851e5bb9e75a810ef7b9507.png" alt="RS Development Group" class="h-14 sm:h-16 w-auto"></a>
                <div class="hidden lg:flex items-center space-x-8">
                    <a href="../index.html" class="nav-link text-white hover:text-gold font-medium">Home</a>
                    <a href="../index.html#services" class="nav-link text-white hover:text-gold font-medium">Services</a>
                    <a href="../index.html#about" class="nav-link text-white hover:text-gold font-medium">About</a>
                    <a href="../blog.html" class="nav-link text-white hover:text-gold font-medium">Blog</a>
                    <a href="../index.html#contact" class="nav-link text-white hover:text-gold font-medium">Contact</a>
                    <a href="tel:+17745123176" class="bg-gold text-black px-6 py-3 rounded-lg font-bold hover:bg-gold-dark transition btn-primary"><i class="fas fa-phone mr-2"></i>(774) 512-3176</a>
                </div>
                <button id="mobile-menu-btn" class="lg:hidden text-white"><i class="fas fa-bars text-2xl"></i></button>
            </div>
            <div id="mobile-menu" class="hidden lg:hidden bg-black border-t border-gray-800 pb-4">
                <div class="flex flex-col space-y-3 px-4 pt-4">
                    <a href="../index.html" class="text-white hover:text-gold py-2">Home</a>
                    <a href="../index.html#services" class="text-white hover:text-gold py-2">Services</a>
                    <a href="../index.html#about" class="text-white hover:text-gold py-2">About</a>
                    <a href="../blog.html" class="text-white hover:text-gold py-2">Blog</a>
                    <a href="../index.html#contact" class="text-white hover:text-gold py-2">Contact</a>
                    <a href="tel:+17745123176" class="bg-gold text-black px-6 py-3 rounded-lg font-bold text-center"><i class="fas fa-phone mr-2"></i>(774) 512-3176</a>
                </div>
            </div>
        </nav>
    </header>

    <!-- Hero Section -->
    <section class="relative py-20 md:py-28">
        <div class="absolute inset-0 z-0">
            <img src="${service.image}" alt="${service.name} Massachusetts" class="w-full h-full object-cover" fetchpriority="high">
            <div class="absolute inset-0 overlay-gradient"></div>
        </div>
        <div class="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div class="max-w-3xl">
                <nav class="mb-6 text-sm">
                    <a href="../index.html" class="text-gray-300 hover:text-gold">Home</a>
                    <span class="mx-2 text-gray-500">/</span>
                    <span class="text-gold">${service.name}</span>
                </nav>
                <div class="inline-block bg-gold text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
                    <i class="fas fa-map-marker-alt mr-2"></i>Serving 75+ Cities in Massachusetts
                </div>
                <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                    ${service.name} in <span class="text-gold">Massachusetts</span>
                </h1>
                <p class="text-xl mb-8 text-gray-200">${service.longDescription}</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+17745123176" class="bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold-dark transition btn-primary inline-flex items-center justify-center gap-2">
                        <i class="fas fa-phone"></i>Call (774) 512-3176
                    </a>
                    <a href="../index.html#contact" class="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-black transition inline-flex items-center justify-center gap-2">
                        <i class="fas fa-clipboard-list"></i>Get Free Estimate
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold mb-4 text-center">What We Offer</h2>
            <div class="w-20 h-1 bg-gold mx-auto mb-12"></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                ${service.features.map(feature => `
                <div class="flex items-start gap-4 p-5 bg-gray-50 rounded-xl">
                    <div class="w-10 h-10 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                        <i class="fas fa-check text-black"></i>
                    </div>
                    <span class="text-gray-700 font-medium">${feature}</span>
                </div>`).join('')}
            </div>
        </div>
    </section>

    <!-- Service Areas Section - ALL CITIES -->
    <section class="py-16 bg-gray-100">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold mb-4 text-center">${service.name} <span class="text-gold">Service Areas</span></h2>
            <p class="text-center text-gray-600 mb-8 max-w-2xl mx-auto">We provide professional ${service.name.toLowerCase()} across Massachusetts. Click on your city to learn more about our services in your area.</p>
            <div class="w-20 h-1 bg-gold mx-auto mb-12"></div>

            ${citiesGrid}
        </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-16 bg-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <h2 class="text-3xl font-bold mb-4 text-center">Frequently Asked Questions</h2>
            <div class="w-20 h-1 bg-gold mx-auto mb-12"></div>
            <div class="space-y-4">
                ${service.faq.map((item, i) => `
                <div class="faq-item bg-gray-50 rounded-xl overflow-hidden ${i === 0 ? 'active' : ''}">
                    <button type="button" class="faq-question w-full px-6 py-5 text-left flex justify-between items-center gap-4" onclick="toggleFaq(this)">
                        <span class="font-semibold text-dark">${item.q}</span>
                        <i class="fas fa-chevron-down text-gold faq-icon flex-shrink-0"></i>
                    </button>
                    <div class="faq-answer px-6">
                        <p class="text-gray-600 pb-5">${item.a}</p>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </section>

    <!-- Other Services -->
    <section class="py-16 bg-gray-100">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold mb-4 text-center">Other Services</h2>
            <div class="w-20 h-1 bg-gold mx-auto mb-12"></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                ${otherServices.map(s => `
                <a href="${s.slug}.html" class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition group">
                    <div class="w-14 h-14 bg-gold rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                        <i class="fas ${s.icon} text-black text-xl"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-2 group-hover:text-gold transition">${s.name}</h3>
                    <p class="text-gray-600 text-sm">${s.shortDesc}</p>
                </a>`).join('')}
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-black text-white">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl sm:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">Contact us today for a free estimate on your ${service.name.toLowerCase()} project. Licensed, insured, and 5-star rated.</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+17745123176" class="bg-gold text-black px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold-dark transition btn-primary inline-flex items-center justify-center gap-2">
                    <i class="fas fa-phone"></i>Call (774) 512-3176
                </a>
                <a href="../index.html#contact" class="bg-transparent border-2 border-gold text-gold px-8 py-4 rounded-lg text-lg font-bold hover:bg-gold hover:text-black transition inline-flex items-center justify-center gap-2">
                    <i class="fas fa-envelope"></i>Request Quote
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-black text-white py-12 border-t border-gray-800">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/SYIHxkFZu5vsVyhh9SmG/media/6851e5bb9e75a810ef7b9507.png" alt="RS Development Group" class="h-12 mb-4">
                    <p class="text-gray-400 text-sm">Licensed construction contractor serving 75+ cities across Massachusetts.</p>
                </div>
                <div>
                    <h4 class="font-bold mb-4 text-gold">Services</h4>
                    <ul class="space-y-2 text-sm text-gray-400">
                        ${services.map(s => `<li><a href="${s.slug}.html" class="hover:text-gold transition">${s.name}</a></li>`).join('')}
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold mb-4 text-gold">Contact</h4>
                    <ul class="space-y-3 text-gray-400 text-sm">
                        <li><i class="fas fa-phone text-gold mr-2"></i><a href="tel:+17745123176" class="hover:text-gold">(774) 512-3176</a></li>
                        <li><i class="fas fa-envelope text-gold mr-2"></i><a href="mailto:info@rs-developmentgroup.com" class="hover:text-gold">info@rs-developmentgroup.com</a></li>
                        <li><i class="fas fa-map-marker-alt text-gold mr-2"></i>Marlborough, MA 01752</li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold mb-4 text-gold">Follow Us</h4>
                    <div class="flex gap-3">
                        <a href="https://www.facebook.com/rsdevelopmentgroupinc/" target="_blank" class="w-10 h-10 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://instagram.com/rsdevelopmentgroup/" target="_blank" class="w-10 h-10 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.youtube.com/@rsdevelopmentgroup-m4m" target="_blank" class="w-10 h-10 bg-gold text-black rounded-full flex items-center justify-center hover:bg-white transition"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
                <p>&copy; 2025 RS Development Group. All Rights Reserved.</p>
            </div>
        </div>
    </footer>

    <script>
        document.getElementById('mobile-menu-btn').addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });
        function toggleFaq(btn) {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        }
    </script>
</body>
</html>`;
}

// Create services directory if not exists
const servicesDir = path.join(__dirname, 'services');
if (!fs.existsSync(servicesDir)) {
    fs.mkdirSync(servicesDir, { recursive: true });
}

// Generate all service pages
console.log('Generating service pages with city listings...\n');

services.forEach(service => {
    const filename = `${service.slug}.html`;
    const filepath = path.join(servicesDir, filename);
    const content = generateServicePage(service);
    fs.writeFileSync(filepath, content);
    console.log(`Created: services/${filename}`);
});

console.log(`\n✓ Successfully created ${services.length} service pages with all ${cities.length} cities!`);
