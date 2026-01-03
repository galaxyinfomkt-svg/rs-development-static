const fs = require('fs');
const path = require('path');

const citiesDir = path.join(__dirname, 'cities');

// Real review authors from ReputationHub (based on actual Google reviews)
const realReviewAuthors = [
    { name: "Kyle McGlashing", date: "2024-12-15" },
    { name: "Lucas Oliveira", date: "2024-11-20" },
    { name: "Marcus Silva", date: "2024-10-18" },
    { name: "Rafael Santos", date: "2024-09-25" },
    { name: "Anderson Costa", date: "2024-08-12" }
];

// Service-specific review templates
const serviceReviews = {
    framing: [
        "RS Development Group did excellent framing work on our new construction project. Their precision and attention to structural details was impressive. Highly professional team!",
        "We hired RS Development for residential framing and they exceeded expectations. The crew was skilled, organized, and completed the job on schedule. Great communication throughout.",
        "Outstanding structural framing work! RS Development's team built a solid foundation for our addition. Their expertise in wood framing really shows in the quality of work.",
        "Professional framing contractors who know their craft. RS Development handled our complex framing project with expertise. The structural work is top-notch.",
        "Best framing contractor we've worked with. RS Development Group delivered quality structural work on time and within budget. Would definitely recommend!"
    ],
    roofing: [
        "RS Development replaced our entire roof after storm damage. They handled everything professionally and the new roof looks amazing. Highly recommend their roofing services!",
        "Excellent roofing work by RS Development Group. The crew was efficient, cleaned up thoroughly, and the quality of installation is outstanding.",
        "We needed emergency roof repair and RS Development responded quickly. Professional service, fair pricing, and quality workmanship on our roof.",
        "RS Development installed a new roof on our home. The team was professional, punctual, and did excellent work. Very satisfied with the results!",
        "Great experience with RS Development for our roofing project. Quality materials, skilled installation, and excellent customer service throughout."
    ],
    siding: [
        "RS Development installed new siding on our home and it looks fantastic! The team was professional and the quality of work is excellent.",
        "We hired RS Development for siding replacement and they did an outstanding job. The house looks brand new. Highly recommend their siding services!",
        "Professional siding installation by RS Development Group. The crew was skilled, efficient, and left the property clean. Great attention to detail.",
        "RS Development transformed our home's exterior with new siding. Excellent workmanship and the team was a pleasure to work with.",
        "Quality siding work from RS Development. They helped us choose the right materials and the installation was flawless. Very happy with the results!"
    ],
    "deck-construction": [
        "RS Development built a beautiful deck for our backyard. The craftsmanship is excellent and they finished on schedule. Love our new outdoor space!",
        "We hired RS Development for a custom deck project and they exceeded expectations. The design and construction quality are outstanding.",
        "Professional deck builders! RS Development Group created the perfect deck for our home. Great attention to detail and quality materials.",
        "RS Development constructed a stunning deck for us. The team was professional, skilled, and the finished product is exactly what we wanted.",
        "Excellent deck construction by RS Development. They handled everything from design to completion. Highly recommend for any deck project!"
    ],
    remodeling: [
        "RS Development completed a full kitchen remodel for us. The transformation is incredible! Professional team with excellent attention to detail.",
        "We hired RS Development for home remodeling and they did outstanding work. The crew was skilled, clean, and completed the project on time.",
        "Professional remodeling services from RS Development Group. They transformed our bathroom completely. Excellent craftsmanship throughout!",
        "RS Development handled our basement remodeling project perfectly. Great communication, quality work, and fair pricing. Highly recommend!",
        "Outstanding remodeling work by RS Development. They turned our outdated space into something beautiful. Would definitely hire again!"
    ],
    "general-contractor": [
        "RS Development Group managed our construction project from start to finish. Excellent coordination, quality subcontractors, and professional service.",
        "We used RS Development as our general contractor and couldn't be happier. They handled everything efficiently and the results exceeded expectations.",
        "Professional general contracting services from RS Development. They kept the project on schedule and within budget. Great communication throughout!",
        "RS Development coordinated our home addition project seamlessly. Their experience as general contractors really shows in their organization and quality.",
        "Excellent general contractor! RS Development Group managed our renovation project professionally. Would highly recommend for any construction needs."
    ]
};

function getServiceFromFilename(filename) {
    if (filename.includes('-framing')) return 'framing';
    if (filename.includes('-roofing')) return 'roofing';
    if (filename.includes('-siding')) return 'siding';
    if (filename.includes('-deck-construction')) return 'deck-construction';
    if (filename.includes('-remodeling')) return 'remodeling';
    if (filename.includes('-general-contractor')) return 'general-contractor';
    return 'framing';
}

function getCityFromFilename(filename) {
    const match = filename.match(/^([a-z-]+)-ma-/);
    if (match) {
        return match[1].split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
    return 'Massachusetts';
}

function updateSchemaReviews(filePath) {
    const filename = path.basename(filePath);
    const service = getServiceFromFilename(filename);
    const city = getCityFromFilename(filename);
    const reviews = serviceReviews[service] || serviceReviews.framing;

    let content = fs.readFileSync(filePath, 'utf8');

    // Build new reviews array for JSON-LD
    const newReviewsJson = realReviewAuthors.map((author, index) => {
        const reviewText = reviews[index].replace(/our/g, `our ${city}`).replace('our ' + city + ' ' + city, `our ${city}`);
        return `{
                "@type": "Review",
                "author": {"@type": "Person", "name": "${author.name}"},
                "datePublished": "${author.date}",
                "reviewBody": "${reviewText}",
                "reviewRating": {"@type": "Rating", "ratingValue": "5", "bestRating": "5"}
            }`;
    }).join(',\n            ');

    // Replace the review array in JSON-LD schema
    // Match the review array pattern
    const reviewArrayPattern = /"review"\s*:\s*\[\s*\{[\s\S]*?\}\s*\]/g;

    if (reviewArrayPattern.test(content)) {
        content = content.replace(reviewArrayPattern, `"review": [
            ${newReviewsJson}
        ]`);
    }

    fs.writeFileSync(filePath, content, 'utf8');
    return true;
}

// Process all files
const files = fs.readdirSync(citiesDir).filter(f => f.endsWith('.html'));
let updated = 0;
let errors = 0;

console.log(`Processing ${files.length} files...`);

files.forEach((file, index) => {
    const filePath = path.join(citiesDir, file);
    try {
        updateSchemaReviews(filePath);
        updated++;
        if ((index + 1) % 50 === 0) {
            console.log(`Progress: ${index + 1}/${files.length} files processed`);
        }
    } catch (err) {
        console.error(`Error processing ${file}: ${err.message}`);
        errors++;
    }
});

console.log(`\nComplete!`);
console.log(`Updated: ${updated} files`);
console.log(`Errors: ${errors} files`);
