const fs = require('fs');
const path = require('path');

const citiesDir = path.join(__dirname, 'cities');

// The fake reviews section to find and replace
const fakeReviewsPattern = /<!-- Customer Reviews Section -->[\s\S]*?<section class="py-16 bg-gradient-to-br from-gray-900 to-black text-white">[\s\S]*?<div class="grid grid-cols-1 md:grid-cols-3 gap-6">[\s\S]*?<\/div><div class="text-center mt-10">[\s\S]*?<\/a><\/div><\/div><\/section>/g;

// Real ReputationHub widget HTML
const realReviewsWidget = `<!-- Customer Reviews Section - REAL WIDGET -->
    <section class="py-16 bg-gradient-to-br from-gray-900 to-black text-white"><div class="container mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="text-3xl font-bold mb-4">What Our Customers Say</h2><p class="text-gray-400">Real reviews from satisfied customers</p><div class="flex items-center justify-center gap-2 mt-4"><div class="flex text-gold"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div><span class="text-lg font-semibold">5.0</span><span class="text-gray-400">from 47+ reviews on Google</span></div></div>
        <div class="max-w-4xl mx-auto bg-white rounded-xl p-4">
            <script type='text/javascript' src='https://reputationhub.site/reputation/assets/review-widget.js'></script>
            <iframe class='lc_reviews_widget' src='https://reputationhub.site/reputation/widgets/review_widget/SYIHxkFZu5vsVyhh9SmG' frameborder='0' scrolling='no' style='min-width: 100%; width: 100%; min-height: 400px;'></iframe>
        </div>
        <div class="text-center mt-10"><a href="https://g.page/r/CX0VaKQ2YqKYEBM/review" target="_blank" class="inline-flex items-center gap-2 bg-gold text-black px-8 py-4 rounded-lg font-bold hover:bg-white transition"><i class="fab fa-google"></i>See All Reviews on Google</a></div></div></section>`;

// Process all HTML files
const files = fs.readdirSync(citiesDir).filter(f => f.endsWith('.html'));

let updated = 0;
let errors = 0;

files.forEach(file => {
    const filePath = path.join(citiesDir, file);
    try {
        let content = fs.readFileSync(filePath, 'utf8');

        if (content.includes('grid-cols-1 md:grid-cols-3 gap-6') && content.includes('John M.')) {
            // Replace the fake reviews section
            content = content.replace(fakeReviewsPattern, realReviewsWidget);
            fs.writeFileSync(filePath, content, 'utf8');
            updated++;
            console.log(`Updated: ${file}`);
        } else if (content.includes('reputationhub.site')) {
            console.log(`Already updated: ${file}`);
        } else {
            console.log(`Pattern not found: ${file}`);
        }
    } catch (err) {
        console.error(`Error processing ${file}:`, err.message);
        errors++;
    }
});

console.log(`\nDone! Updated ${updated} files. Errors: ${errors}`);
