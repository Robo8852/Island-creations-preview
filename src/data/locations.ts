export interface Location {
    slug: string;
    name: string;
    county: string;
    description: string;
    longDescription: string;
    popularServices: { slug: string; name: string; reason: string }[];
    challenges: string[];
    recommendedPlants: { name: string; why: string }[];
    testimonial: { quote: string; author: string; rating: number };
    faqs: { question: string; answer: string }[];
    coordinates: { lat: number; lng: number };
    seoTitle: string;
    seoDescription: string;
}

export const locations: Location[] = [
    {
        slug: "sarasota",
        name: "Sarasota",
        county: "Sarasota",
        description: "Our home base, serving the cultural hub of Florida's Gulf Coast with high-end landscaping services.",
        longDescription: "Sarasota is the cultural jewel of Florida's Gulf Coast, home to world-class arts venues, bayfront estates, and diverse neighborhoods ranging from the historic charm of Burns Court to the luxury high-rises of downtown. As our home base, we know every corner of this city and the unique landscaping challenges each neighborhood presents.\n\nThe soil in Sarasota varies dramatically — from the sandy, shell-rich earth near the bay to the more clay-mixed substrate inland. City tree ordinances are among the strictest in the region, requiring permits for removal of mature trees and specific replacement ratios. We navigate these regulations daily and ensure every project is fully compliant.\n\nWhether you're maintaining a historic bungalow garden in Laurel Park or designing a resort-style landscape for a new bayfront home, our team brings deep local knowledge and a passion for creating outdoor spaces that match Sarasota's sophisticated character.",
        popularServices: [
            { slug: "landscape-design", name: "Landscape Design", reason: "Sarasota's diverse architecture and discerning homeowners demand thoughtful, custom landscape design that complements both modern and historic properties." },
            { slug: "hardscaping", name: "Hardscaping", reason: "Outdoor living is central to the Sarasota lifestyle. Patios, outdoor kitchens, and pool decks extend your living space year-round." },
            { slug: "outdoor-lighting", name: "Outdoor Lighting", reason: "Sarasota's vibrant evening culture extends to the home. Professional landscape lighting transforms properties for entertaining and enjoyment after sunset." },
        ],
        challenges: [
            "Varying soil composition from sandy near the coast to shell-rich and clay-mixed inland",
            "Strict city tree ordinances requiring permits for mature tree removal",
            "Intense summer heat and UV exposure that stress many plant species",
            "Seasonal flooding in low-lying neighborhoods during heavy summer rains",
            "Saltwater intrusion affecting irrigation well water in bayfront areas",
        ],
        recommendedPlants: [
            { name: "Royal Palms", why: "Iconic stately palms that thrive in Sarasota's climate and add elegant vertical structure to any property." },
            { name: "Bougainvillea", why: "Produces spectacular color year-round in Sarasota's warm climate with minimal water once established." },
            { name: "Coontie", why: "A native Florida cycad that handles Sarasota's varying soil conditions and provides excellent ground-level texture." },
            { name: "Bird of Paradise", why: "Thrives in Sarasota's subtropical climate, producing iconic tropical blooms that complement the city's sophisticated aesthetic." },
            { name: "Plumbago", why: "Reliable sky-blue flowers that bloom continuously in Sarasota's warmth, excellent for borders and mass plantings." },
        ],
        testimonial: {
            quote: "Island Creations transformed our backyard into a tropical paradise. Their team was professional, clean, and the results exceeded our expectations!",
            author: "Sarah M., Sarasota",
            rating: 5,
        },
        faqs: [
            { question: "Do I need a permit to remove trees in Sarasota?", answer: "Yes, Sarasota has strict tree protection ordinances. Most trees with a trunk diameter over 4 inches require a removal permit. We handle all permitting as part of our service." },
            { question: "What landscaping style is popular in Sarasota?", answer: "Sarasota homeowners tend to prefer sophisticated tropical designs that blend lush plantings with clean hardscape lines. The city's art and design culture influences a preference for intentional, curated landscape aesthetics." },
            { question: "How do I handle Sarasota's summer heat in my garden?", answer: "Smart plant selection is key. We choose heat-tolerant species and design with shade structures, mulching, and efficient irrigation to keep gardens thriving through the hottest months." },
        ],
        coordinates: { lat: 27.3364, lng: -82.5307 },
        seoTitle: "Landscaping Services in Sarasota FL | Island Creations",
        seoDescription: "Professional landscaping services in Sarasota, FL. Custom landscape design, hardscaping, tropical planting, and maintenance. Serving Sarasota neighborhoods from downtown to the bayfront.",
    },
    {
        slug: "bradenton",
        name: "Bradenton",
        county: "Manatee",
        description: "Serving the historic riverfront and growing suburban communities of Manatee County.",
        longDescription: "Bradenton sits along the beautiful Manatee River, blending historic Southern charm with rapid modern growth. From the walkable Village of the Arts to the expanding suburban communities stretching east toward I-75, Bradenton offers a diverse range of landscaping opportunities and challenges.\n\nUnlike the pure sand found on the barrier islands, Bradenton's soil often contains significant clay content, particularly in older neighborhoods and areas near the river. This affects drainage patterns, root development, and plant selection. Many older properties also have aging irrigation systems that benefit from smart upgrades.\n\nThe city's mix of established neighborhoods with mature tree canopies and brand-new developments with bare lots means we handle everything from careful renovation of existing landscapes to complete installations for new construction. Bradenton's more affordable price point compared to the keys attracts homeowners eager to invest in their outdoor spaces.",
        popularServices: [
            { slug: "lawn-care-maintenance", name: "Lawn Care & Maintenance", reason: "Bradenton's growing suburban neighborhoods need reliable, consistent lawn care to maintain property values and community aesthetics." },
            { slug: "landscape-design", name: "Landscape Design", reason: "New construction and property renovations throughout Bradenton create constant demand for fresh landscape design." },
            { slug: "irrigation-drainage", name: "Irrigation & Drainage", reason: "Clay-heavy soil and river proximity make proper drainage and efficient irrigation essential for Bradenton properties." },
        ],
        challenges: [
            "Clay-heavy soil in many areas that drains poorly and compacts easily",
            "Manatee River flooding risk for properties in low-lying areas",
            "Older properties with outdated irrigation systems needing smart upgrades",
            "Rapid new development requiring landscape installation for bare lots",
            "Mix of full-sun and heavily shaded properties under mature tree canopies",
        ],
        recommendedPlants: [
            { name: "Sabal Palms", why: "Florida's state tree thrives in Bradenton's clay-mixed soil and tolerates both wet and dry conditions." },
            { name: "Firebush", why: "Native shrub that attracts butterflies and hummingbirds while handling Bradenton's variable soil conditions." },
            { name: "Muhly Grass", why: "Produces stunning pink plumes in fall and tolerates the clay-rich soil found in many Bradenton neighborhoods." },
            { name: "Simpson's Stopper", why: "Low-maintenance native that adapts well to Bradenton's inland conditions with fragrant white blooms." },
            { name: "Walter's Viburnum", why: "Excellent native hedge option for Bradenton properties, providing privacy screening with clusters of white flowers." },
        ],
        testimonial: {
            quote: "They completely renovated our tired old landscape. The new design actually makes our house look bigger and more inviting. Excellent crew and fair pricing.",
            author: "Tom & Karen H., Bradenton",
            rating: 5,
        },
        faqs: [
            { question: "Is the clay soil in Bradenton a problem for landscaping?", answer: "It can be if not properly addressed. Clay soil holds water and compacts easily, but with proper soil amendment and drainage design, beautiful landscapes thrive in Bradenton. We test soil before every project." },
            { question: "Do you serve the new developments east of I-75?", answer: "Absolutely. We serve all of Bradenton including the rapidly growing communities east of I-75 near Lakewood Ranch and beyond." },
            { question: "What about properties near the Manatee River?", answer: "We design landscapes that account for periodic high water and river flooding. Proper grading, rain gardens, and flood-tolerant plant selections protect your property and look beautiful." },
        ],
        coordinates: { lat: 27.4989, lng: -82.5748 },
        seoTitle: "Landscaping Services in Bradenton FL | Island Creations",
        seoDescription: "Professional landscaping in Bradenton, FL. Lawn care, landscape design, irrigation, and drainage solutions for Manatee County homes and businesses.",
    },
    {
        slug: "anna-maria-island",
        name: "Anna Maria Island",
        county: "Manatee",
        description: "Specializing in extreme salt exposure and sandy coastal environments for this iconic barrier island.",
        longDescription: "Anna Maria Island is a 7-mile stretch of old Florida charm where pine cottages sit alongside luxury beach homes, and strict building codes preserve the island's low-rise, natural character. Landscaping here isn't just about aesthetics — it's about survival in one of the harshest plant environments in the region.\n\nThe combination of direct Gulf salt spray, pure sandy soil with almost zero nutrient retention, constant wind exposure, and limited freshwater availability makes plant selection critical. Every species we install on AMI has been proven in these conditions. We've spent years refining our island plant palette through direct experience.\n\nAccess is another unique challenge. The island's narrow roads, limited staging areas, and restrictions on heavy equipment during tourist season require careful project planning. We're experienced island operators who know how to get materials in, complete work efficiently, and leave minimal footprint in this environmentally sensitive community.",
        popularServices: [
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Only salt-hardy, wind-resistant species survive on AMI. Our curated island plant palette delivers beauty in the harshest coastal conditions." },
            { slug: "coastal-erosion-control", name: "Coastal Erosion Control", reason: "Storm surge and wave action constantly reshape the island. Living shorelines and native dune plantings protect properties naturally." },
            { slug: "tree-palm-service", name: "Tree & Palm Service", reason: "Hurricane preparation is essential on a barrier island. Proper palm and tree maintenance reduces storm damage risk significantly." },
        ],
        challenges: [
            "Extreme salt spray exposure from the Gulf of Mexico on the west and Tampa Bay on the east",
            "Pure sandy soil with virtually no nutrient retention requiring specialized amendments",
            "Constant wind exposure that desiccates plants and limits height potential",
            "Strict island building codes and environmental regulations",
            "Limited equipment access on narrow island roads during peak tourist season",
        ],
        recommendedPlants: [
            { name: "Sea Grape", why: "The quintessential barrier island plant. Large leathery leaves resist salt and wind, and the tree provides excellent shade and screening." },
            { name: "Silver Buttonwood", why: "Beautiful silvery foliage that is among the most salt-tolerant trees available. Stunning as a specimen or privacy hedge." },
            { name: "Beach Sunflower", why: "Low-growing native groundcover that stabilizes sandy soil while producing cheerful yellow flowers year-round." },
            { name: "Coconut Palms", why: "The iconic tropical palm thrives on AMI with proper variety selection. Malayan Dwarf varieties are preferred for disease resistance." },
            { name: "Sea Oats", why: "Protected native dune grass essential for erosion control. We hold the necessary permits for legal installation." },
        ],
        testimonial: {
            quote: "Best landscaping company on the island. They know exactly which plants can handle the salt air. Our front yard has never looked better.",
            author: "James D., Anna Maria Island",
            rating: 5,
        },
        faqs: [
            { question: "Can regular plants survive on Anna Maria Island?", answer: "Most common nursery plants will struggle or die on AMI due to the extreme salt and wind exposure. We use a specialized palette of proven barrier island species that not only survive but thrive in these conditions." },
            { question: "Do you handle the special permits needed for island landscaping?", answer: "Yes. Anna Maria Island has specific regulations regarding vegetation removal, dune planting, and construction activity. We're thoroughly familiar with island codes and handle all necessary permits." },
            { question: "What about irrigation on the island?", answer: "Freshwater is precious on the island. We design ultra-efficient drip irrigation systems and select plants that establish quickly and then require minimal supplemental water." },
        ],
        coordinates: { lat: 27.5258, lng: -82.7328 },
        seoTitle: "Landscaping Services on Anna Maria Island FL | Island Creations",
        seoDescription: "Expert barrier island landscaping on Anna Maria Island, FL. Salt-tolerant plants, coastal erosion control, and hurricane-prep tree service for AMI homes.",
    },
    {
        slug: "longboat-key",
        name: "Longboat Key",
        county: "Sarasota/Manatee",
        description: "Upscale residential landscaping for luxury estates and beachfront condominiums.",
        longDescription: "Longboat Key is one of Florida's most prestigious barrier islands, home to luxury estates, high-end condominiums, and exclusive golf communities. The landscape expectations here match the real estate — nothing less than impeccable. Our team provides the meticulous attention to detail that Longboat Key properties demand.\n\nThe island stretches 10 miles between Sarasota Bay and the Gulf of Mexico, creating varied conditions from the exposed Gulf-side properties to the more sheltered bayside homes. HOA communities here have strict aesthetic standards, and we work closely with architectural review committees to ensure our designs meet or exceed community guidelines.\n\nMany Longboat Key properties are second homes or seasonal residences, which means landscapes must look their best with minimal owner attention. We design low-maintenance, high-impact landscapes and provide comprehensive maintenance programs that keep properties beautiful year-round, whether the owner is in residence or not.",
        popularServices: [
            { slug: "commercial-landscaping", name: "Commercial Landscaping", reason: "Longboat Key's numerous HOA and condominium communities require professional commercial landscape management that meets exacting community standards." },
            { slug: "outdoor-lighting", name: "Outdoor Lighting", reason: "Evening ambiance is essential for Longboat Key's luxury properties. Professional lighting showcases architecture and landscapes beautifully." },
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Lush, sophisticated tropical plantings are the hallmark of Longboat Key properties, blending exotic beauty with salt tolerance." },
        ],
        challenges: [
            "HOA and architectural review committee requirements with strict aesthetic standards",
            "Waterfront erosion on both Gulf and bay sides of the island",
            "Salt spray exposure varying significantly between Gulf-side and bay-side properties",
            "Irrigation water restrictions and the need for maximum efficiency",
            "Absentee homeowner properties requiring full-service maintenance while owners are away",
        ],
        recommendedPlants: [
            { name: "Royal Poinciana", why: "Spectacular flowering tree that creates a dramatic canopy of orange-red blooms, perfect for Longboat Key's luxury aesthetic." },
            { name: "Frangipani", why: "Fragrant tropical flowers on sculptural branches provide that resort-style feel Longboat Key homeowners love." },
            { name: "Crotons", why: "Vibrant multi-colored foliage adds year-round tropical color without relying on seasonal blooms." },
            { name: "Areca Palms", why: "Dense, feathery fronds create elegant privacy screening with a classic tropical look." },
            { name: "Bromeliads", why: "Low-maintenance tropical accent plants that add color and texture to shaded areas under tree canopies." },
        ],
        testimonial: {
            quote: "Our HOA has used Island Creations for three years. They understand our community standards and consistently deliver beautiful results. The board couldn't be happier.",
            author: "Patricia W., Longboat Key",
            rating: 5,
        },
        faqs: [
            { question: "Do you work with Longboat Key HOAs?", answer: "Yes, we manage landscapes for several HOA and condominium communities on Longboat Key. We understand architectural review processes and maintain the high standards these communities expect." },
            { question: "Can you maintain my property while I'm away for the season?", answer: "Absolutely. Many of our Longboat Key clients are seasonal residents. We provide comprehensive maintenance including irrigation monitoring, storm preparation, and property checks so your landscape stays perfect year-round." },
            { question: "What about the turtle lighting ordinances?", answer: "We're fully versed in Longboat Key's sea turtle lighting regulations. All of our coastal lighting designs use turtle-safe fixtures and shielding to comply with local ordinances." },
        ],
        coordinates: { lat: 27.4006, lng: -82.6620 },
        seoTitle: "Landscaping Services on Longboat Key FL | Island Creations",
        seoDescription: "Luxury landscaping for Longboat Key, FL. HOA management, tropical planting, outdoor lighting, and estate maintenance for this premier Gulf Coast island.",
    },
    {
        slug: "siesta-key",
        name: "Siesta Key",
        county: "Sarasota",
        description: "Landscaping for the world-famous quartz sand beaches and vibrant island community.",
        longDescription: "Siesta Key is world-renowned for its spectacular quartz crystal sand beaches and laid-back island lifestyle. The landscape character here ranges from colorful beach cottages in Siesta Village to elegant canal-front homes in the residential interior. Each neighborhood has its own personality, and we design landscapes that complement the island's casual-luxe aesthetic.\n\nThe pure quartz sand that makes Siesta Key's beaches famous also presents a unique landscaping challenge. This sand contains virtually no organic material or nutrients — plants growing in it need regular feeding and careful soil preparation. The south end of the island around Turtle Beach has slightly different soil conditions, with more shell content mixed into the sand.\n\nSiesta Key also has a significant vacation rental market, and many property owners need landscapes that look beautiful with minimal maintenance while withstanding the extra wear from short-term guests. We design durable, low-maintenance tropical landscapes that keep vacation properties looking their best.",
        popularServices: [
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Siesta Key's laid-back tropical vibe calls for lush, colorful plantings that capture the island paradise feeling while handling sandy conditions." },
            { slug: "sod-installation", name: "Sod Installation", reason: "The quartz sand soil requires expert preparation for successful sod establishment. Proper soil amendment is essential for healthy lawns on Siesta Key." },
            { slug: "landscape-design", name: "Landscape Design", reason: "From beach cottage gardens to canal-front estates, Siesta Key properties benefit from designs tailored to their unique island location." },
        ],
        challenges: [
            "Pure quartz sand soil with virtually no organic nutrients requiring extensive soil amendment",
            "Significant salt exposure, especially on Gulf-front and south-end properties",
            "Tourist-area aesthetics requiring year-round visual appeal for vacation rental properties",
            "Drainage challenges in low-lying interior areas during heavy summer rains",
            "Bridge access limitations for heavy equipment and material delivery",
        ],
        recommendedPlants: [
            { name: "Hibiscus", why: "Large tropical blooms in vibrant colors epitomize the Siesta Key lifestyle and thrive with proper care in the island's conditions." },
            { name: "Lantana", why: "Tough, colorful, and extremely heat-tolerant. Lantana provides continuous blooms with minimal care in Siesta Key's sandy soil." },
            { name: "Saw Palmetto", why: "Native palm that provides excellent ground-level screening and handles Siesta Key's sandy, nutrient-poor soil with ease." },
            { name: "Sea Grape", why: "Essential salt-tolerant tree for Gulf-front properties. Provides shade, screening, and tropical character." },
            { name: "Dune Sunflower", why: "Cheerful native groundcover perfect for stabilizing Siesta Key's sandy soil while providing continuous yellow blooms." },
        ],
        testimonial: {
            quote: "We run a vacation rental on Siesta Key and needed a landscape that looked amazing year-round with minimal upkeep. Island Creations nailed it — guests constantly compliment the tropical feel.",
            author: "Mike & Julie P., Siesta Key",
            rating: 5,
        },
        faqs: [
            { question: "Why is landscaping on Siesta Key different from the mainland?", answer: "Siesta Key's pure quartz sand contains almost no nutrients. Plants need specially prepared soil beds and careful feeding programs. We also select varieties proven to thrive in island conditions." },
            { question: "Can you design a low-maintenance landscape for my vacation rental?", answer: "Absolutely. We specialize in beautiful but tough landscapes that look great without constant attention. Automated irrigation, hardy plant selections, and proper mulching keep vacation properties looking their best." },
            { question: "What about drainage issues during the rainy season?", answer: "Many interior Siesta Key properties experience standing water during summer rains. We design drainage solutions including rain gardens, French drains, and proper grading to manage water effectively." },
        ],
        coordinates: { lat: 27.2669, lng: -82.5465 },
        seoTitle: "Landscaping Services on Siesta Key FL | Island Creations",
        seoDescription: "Professional landscaping for Siesta Key, FL. Tropical planting, sod installation, and landscape design for this iconic Gulf Coast island. Expert sandy soil solutions.",
    },
    {
        slug: "coquina-beach",
        name: "Coquina Beach",
        county: "Manatee",
        description: "Coastal landscaping for the southern tip of Anna Maria Island and surrounding communities.",
        longDescription: "Coquina Beach occupies the southern tip of Anna Maria Island, where the Gulf of Mexico meets Tampa Bay in a stunning confluence of water and sand. Properties here face some of the most challenging coastal conditions in our service area — direct exposure to both Gulf waves and bay currents means salt spray, storm surge, and wind are constant companions.\n\nThe residential areas around Coquina Beach include a mix of original island homes, renovated properties, and newer construction that must comply with strict coastal building codes. The natural environment here is particularly sensitive, with nesting sea turtle habitat, protected dune systems, and mangrove shorelines that require careful consideration in any landscape project.\n\nOur team has extensive experience working in this demanding environment. We know which species can handle the double salt exposure, how to stabilize sandy soil against erosion, and how to create beautiful landscapes that respect and enhance the natural coastal ecosystem.",
        popularServices: [
            { slug: "coastal-erosion-control", name: "Coastal Erosion Control", reason: "Properties at the island's southern tip face severe erosion from both Gulf and bay exposure. Living shorelines and native plantings provide critical protection." },
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Only the hardiest coastal natives survive the extreme conditions here. Our specialized island plant palette is essential for Coquina Beach landscapes." },
            { slug: "tree-palm-service", name: "Tree & Palm Service", reason: "Wind and salt exposure require frequent palm maintenance and hurricane preparation for properties in this vulnerable location." },
        ],
        challenges: [
            "Severe salt exposure from both Gulf and Tampa Bay sides simultaneously",
            "High vulnerability to storm surge and coastal flooding",
            "Pure sand soil with minimal nutrient content and poor water retention",
            "Protected turtle nesting habitat requiring careful seasonal landscaping practices",
            "Constant wind that limits plant height and desiccates exposed foliage",
        ],
        recommendedPlants: [
            { name: "Sea Oats", why: "Protected native grass essential for stabilizing dunes around Coquina Beach. Critical for erosion prevention." },
            { name: "Railroad Vine", why: "Fast-spreading native groundcover that binds sand and prevents erosion while producing beautiful morning-glory-like flowers." },
            { name: "Gumbo Limbo", why: "Extremely wind-resistant native tree with distinctive peeling red bark. Thrives in pure sand and salt exposure." },
            { name: "Cabbage Palm", why: "Florida's tough state tree handles everything Coquina Beach throws at it — salt, wind, sandy soil, and storms." },
            { name: "Beach Morning Glory", why: "Native trailing vine with purple flowers that stabilizes beach sand and tolerates salt spray directly from the Gulf." },
        ],
        testimonial: {
            quote: "After two hurricanes damaged our shoreline, Island Creations installed a living shoreline with native plantings. It looks natural and beautiful, and our erosion problems are solved.",
            author: "Robert K., Coquina Beach",
            rating: 5,
        },
        faqs: [
            { question: "Is it worth landscaping in such an exposed coastal location?", answer: "Absolutely. Proper coastal landscaping actually protects your property from erosion and storm damage while adding tremendous beauty and value. The key is selecting the right species and techniques for these extreme conditions." },
            { question: "What about sea turtle nesting season?", answer: "We follow all FWC guidelines for turtle nesting season (May-October). Lighting is turtle-safe, and we avoid disturbing beach and dune areas during nesting periods. All our island work respects wildlife regulations." },
            { question: "Can you help with post-storm landscape recovery?", answer: "Yes. We provide emergency storm response and complete landscape restoration after hurricanes and tropical storms. We also design with storm resilience in mind from the start." },
        ],
        coordinates: { lat: 27.4636, lng: -82.6938 },
        seoTitle: "Landscaping Services at Coquina Beach FL | Island Creations",
        seoDescription: "Coastal landscaping near Coquina Beach on Anna Maria Island, FL. Erosion control, native planting, and hurricane-resilient landscapes for exposed coastal properties.",
    },
    {
        slug: "holmes-beach",
        name: "Holmes Beach",
        county: "Manatee",
        description: "Full-service landscaping for central Anna Maria Island's residential and vacation communities.",
        longDescription: "Holmes Beach occupies the central portion of Anna Maria Island, serving as the island's commercial and residential hub. The mix of year-round residents, seasonal visitors, and vacation rental properties creates diverse landscaping needs — from meticulously maintained home gardens to durable, attractive rental property landscapes.\n\nAs an island community, Holmes Beach shares the salt and wind challenges of its neighbors, though interior properties enjoy somewhat more protection than direct beachfront lots. The commercial district along Gulf Drive needs attractive, low-maintenance plantings that withstand foot traffic and create a welcoming atmosphere for visitors.\n\nMany Holmes Beach properties are investing in landscape upgrades as the island's real estate values continue to climb. We help homeowners maximize their property's curb appeal and outdoor living potential while respecting the island's relaxed, tropical character.",
        popularServices: [
            { slug: "lawn-care-maintenance", name: "Lawn Care & Maintenance", reason: "Consistent maintenance keeps Holmes Beach properties looking their best for both residents and vacation rental guests year-round." },
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Island-appropriate plantings that capture the tropical AMI vibe while handling salt and wind exposure." },
            { slug: "outdoor-lighting", name: "Outdoor Lighting", reason: "Turtle-safe landscape lighting enhances properties while complying with island lighting ordinances." },
        ],
        challenges: [
            "Similar salt and wind exposure as other AMI communities",
            "Vacation rental properties needing durable, low-maintenance landscapes",
            "Commercial district requiring attractive plantings that withstand foot traffic",
            "Limited staging space for materials and equipment on island properties",
            "Turtle-safe lighting requirements for all coastal properties",
        ],
        recommendedPlants: [
            { name: "Thatch Palms", why: "Compact, slow-growing palms perfect for Holmes Beach's smaller residential lots. Excellent salt tolerance." },
            { name: "Firebush", why: "Native shrub with red-orange tubular flowers that attracts hummingbirds and butterflies while handling island conditions." },
            { name: "Coontie", why: "Low-growing native cycad that provides lush ground-level texture and is extremely low-maintenance once established." },
            { name: "Muhly Grass", why: "Stunning pink plumes in fall add seasonal drama to island landscapes. Handles salt and sandy soil well." },
            { name: "Simpson's Stopper", why: "Versatile native with fragrant white flowers and red berries. Works as hedge, specimen, or small tree on island properties." },
        ],
        testimonial: {
            quote: "Island Creations maintains our vacation rental property beautifully. Our guests always comment on how tropical and welcoming it looks. Worth every penny.",
            author: "Chris L., Holmes Beach",
            rating: 5,
        },
        faqs: [
            { question: "Do you offer landscape maintenance for vacation rentals on Holmes Beach?", answer: "Yes, we manage numerous vacation rental properties on the island. We provide weekly maintenance, seasonal color changes, and storm preparation to keep your rental looking its best for guests." },
            { question: "What lighting is allowed on Holmes Beach?", answer: "Holmes Beach follows sea turtle lighting ordinances that restrict visible light on the beach during nesting season. We install turtle-safe amber LED fixtures and proper shielding on all island projects." },
            { question: "Can you work within the island's building restrictions?", answer: "Absolutely. We're very familiar with Anna Maria Island's building codes, setback requirements, and environmental regulations. We handle all necessary approvals for landscape projects." },
        ],
        coordinates: { lat: 27.4940, lng: -82.7106 },
        seoTitle: "Landscaping Services in Holmes Beach FL | Island Creations",
        seoDescription: "Professional landscaping for Holmes Beach on Anna Maria Island, FL. Vacation rental maintenance, tropical planting, and turtle-safe outdoor lighting.",
    },
    {
        slug: "lakewood-ranch",
        name: "Lakewood Ranch",
        county: "Manatee/Sarasota",
        description: "Modern landscaping solutions for master-planned neighborhoods and commercial developments.",
        longDescription: "Lakewood Ranch is one of the fastest-growing master-planned communities in the United States, and for good reason. Beautifully designed neighborhoods, top-rated schools, extensive trail systems, and a thriving town center make it one of Southwest Florida's most desirable addresses. The landscape standards here are high, and HOA guidelines ensure the community's visual consistency and property values.\n\nUnlike the barrier islands, Lakewood Ranch sits inland where conditions are somewhat different. The soil is a mix of Florida sand and clay, irrigation water comes from reclaimed sources with specific usage guidelines, and the large lot sizes common in many neighborhoods create significant maintenance demands.\n\nWe work extensively in Lakewood Ranch, from new-construction landscape installations in the latest villages to renovation and enhancement of established properties in the older sections. Our team understands the HOA approval process for every major Lakewood Ranch community and designs landscapes that exceed community standards while expressing each homeowner's personal style.",
        popularServices: [
            { slug: "landscape-design", name: "Landscape Design", reason: "New Lakewood Ranch homes need complete landscape design that meets HOA standards while creating unique, personalized outdoor spaces." },
            { slug: "lawn-care-maintenance", name: "Lawn Care & Maintenance", reason: "Large lots and HOA expectations require consistent, professional lawn care to maintain the community's manicured appearance." },
            { slug: "sod-installation", name: "Sod Installation", reason: "New construction and lawn renovations throughout the growing community drive constant demand for professional sod installation." },
        ],
        challenges: [
            "HOA compliance requirements varying by village and community",
            "Large lot sizes requiring efficient maintenance strategies",
            "Florida sand-clay mix soil that behaves differently from pure sand",
            "Reclaimed water irrigation with specific usage guidelines and mineral content",
            "New construction requiring complete landscape installations on bare lots",
        ],
        recommendedPlants: [
            { name: "Live Oaks", why: "Majestic shade trees that define Lakewood Ranch's streetscapes. They thrive in the inland soil and provide incredible canopy coverage." },
            { name: "Crape Myrtle", why: "Spectacular summer-blooming trees available in multiple colors. A Lakewood Ranch favorite for their long bloom season and manageable size." },
            { name: "Viburnum", why: "Excellent evergreen hedge plant that meets most HOA screening requirements while providing white flower clusters and wildlife value." },
            { name: "Ornamental Grasses", why: "Low-maintenance options like fakahatchee and muhly grass add texture and movement to Lakewood Ranch landscapes." },
            { name: "Ligustrum", why: "Fast-growing, dense evergreen perfect for privacy screening in Lakewood Ranch's neighborhood settings." },
        ],
        testimonial: {
            quote: "We used them for a full hardscape and irrigation install. They were on time, worked within our budget, and handled the HOA permits seamlessly.",
            author: "Linda R., Lakewood Ranch",
            rating: 5,
        },
        faqs: [
            { question: "Do you know the HOA requirements for my Lakewood Ranch village?", answer: "We work in nearly every Lakewood Ranch community and are familiar with the landscape guidelines for each. We ensure every design meets your specific HOA's architectural review requirements." },
            { question: "Can I use any plants I want, or are there restrictions?", answer: "Most Lakewood Ranch HOAs have approved plant lists and restrictions on certain species. We design within these guidelines while maximizing variety and visual interest." },
            { question: "How is the soil in Lakewood Ranch different from the coast?", answer: "Lakewood Ranch soil is typically a sand-clay mix rather than the pure sand found on the barrier islands. It holds moisture better but can compact and drain poorly. We amend soil based on testing for each property." },
        ],
        coordinates: { lat: 27.3984, lng: -82.3978 },
        seoTitle: "Landscaping Services in Lakewood Ranch FL | Island Creations",
        seoDescription: "Professional landscaping for Lakewood Ranch, FL. HOA-compliant landscape design, lawn care, and sod installation for Southwest Florida's premier master-planned community.",
    },
    {
        slug: "palmetto",
        name: "Palmetto",
        county: "Manatee",
        description: "Landscaping services for Palmetto's historic neighborhoods and growing communities.",
        longDescription: "Palmetto is a historic Manatee River town experiencing a renaissance of growth and investment. Sitting across the river from Bradenton, Palmetto offers a mix of charming historic neighborhoods, waterfront properties, and newer suburban developments. The town's agricultural roots are still visible in its landscape character, with mature trees and established plantings throughout the older areas.\n\nThe Manatee River waterfront creates both beautiful views and practical challenges. Properties along the river need landscapes that handle periodic flooding, elevated moisture levels, and the unique soil conditions found in riparian zones. Inland properties tend to have richer soil than the coastal areas, making them more versatile for plant selection.\n\nPalmetto's revitalizing downtown and growing residential areas are attracting homeowners who want to invest in their properties. We help these homeowners with everything from complete landscape renovations of older properties to fresh installations for new construction, always blending modern design with respect for the town's historic character.",
        popularServices: [
            { slug: "landscape-design", name: "Landscape Design", reason: "Property renovations and new development in Palmetto create demand for fresh landscape designs that blend modern aesthetics with the town's character." },
            { slug: "irrigation-drainage", name: "Irrigation & Drainage", reason: "River proximity and variable soil conditions make proper irrigation and drainage design essential for Palmetto properties." },
            { slug: "tree-palm-service", name: "Tree & Palm Service", reason: "Palmetto's mature tree canopy in older neighborhoods requires professional maintenance, pruning, and storm preparation." },
        ],
        challenges: [
            "Manatee River flooding risk for waterfront and low-lying properties",
            "Older properties with mature trees needing careful renovation around existing root systems",
            "Variable soil from rich river-bottom loam to sandy upland areas",
            "Aging irrigation infrastructure in established neighborhoods",
            "Balancing modern landscape updates with historic neighborhood character",
        ],
        recommendedPlants: [
            { name: "Sabal Palms", why: "Durable native palms that handle Palmetto's variable conditions from riverfront moisture to inland sandy areas." },
            { name: "Beautyberry", why: "Native shrub with stunning purple berries in fall. Thrives in Palmetto's richer river-adjacent soil." },
            { name: "Firebush", why: "Versatile native that produces red-orange flowers year-round and adapts to Palmetto's diverse soil conditions." },
            { name: "Coontie", why: "Low-maintenance native cycad that works beautifully as groundcover or accent in Palmetto's shaded older neighborhoods." },
            { name: "Walter's Viburnum", why: "Excellent native hedge option with white flowers and blue-black berries, well-suited to Palmetto's inland conditions." },
        ],
        testimonial: {
            quote: "Our 1950s ranch home needed a complete landscape makeover. Island Creations designed something modern but respectful of the neighborhood. The before and after is incredible.",
            author: "David S., Palmetto",
            rating: 5,
        },
        faqs: [
            { question: "Do you work with older homes in Palmetto's historic areas?", answer: "Absolutely. We love working with established properties. We carefully design around existing trees and structures while bringing fresh, updated plantings and hardscape that respect the neighborhood's character." },
            { question: "What about flooding near the Manatee River?", answer: "We design flood-resilient landscapes for riverfront properties using proper grading, rain gardens, and flood-tolerant species that recover quickly from periodic inundation." },
            { question: "Is the soil better in Palmetto than on the islands?", answer: "Generally yes. Palmetto's inland soil often has more organic content and better nutrient retention than barrier island sand. However, conditions vary by location, and we always test before designing." },
        ],
        coordinates: { lat: 27.5214, lng: -82.5722 },
        seoTitle: "Landscaping Services in Palmetto FL | Island Creations",
        seoDescription: "Professional landscaping for Palmetto, FL. Landscape renovation, irrigation, tree service, and design for historic neighborhoods and new communities along the Manatee River.",
    },
    {
        slug: "lido-key",
        name: "Lido Key",
        county: "Sarasota",
        description: "Upscale barrier island landscaping between Sarasota and Longboat Key.",
        longDescription: "Lido Key is an intimate barrier island nestled between Sarasota's mainland and Longboat Key, connected by the iconic Ringling Bridge. Home to the glamorous St. Armands Circle shopping district, Lido Beach, and exclusive residential neighborhoods, this small island packs tremendous luxury and character into its compact footprint.\n\nLandscaping on Lido Key requires balancing the salt and wind challenges of barrier island living with the refined aesthetic expectations of its upscale community. Many properties here are on small lots — waterfront canal homes, condominiums, and compact beach houses — which means every square foot of landscape needs to work hard both visually and functionally.\n\nThe island's proximity to Sarasota Bay and the Gulf means salt exposure is significant, though somewhat less extreme than on the more exposed outer islands. We design compact, high-impact tropical landscapes that maximize the sense of lush abundance even on Lido Key's smaller properties, using layered plantings, vertical elements, and strategic specimen trees to create depth and interest.",
        popularServices: [
            { slug: "tropical-native-planting", name: "Tropical & Native Planting", reason: "Compact Lido Key lots need lush, layered plantings that create maximum tropical impact in limited space." },
            { slug: "hardscaping", name: "Hardscaping", reason: "Small lots make hardscape elements like patios, walkways, and seating walls essential for maximizing usable outdoor space." },
            { slug: "outdoor-lighting", name: "Outdoor Lighting", reason: "Professional lighting transforms Lido Key's compact gardens into magical evening spaces and enhances the St. Armands experience." },
        ],
        challenges: [
            "Small lot sizes requiring space-efficient landscape design",
            "Significant salt exposure from both Gulf and bay proximity",
            "Limited access for equipment on narrow island streets",
            "Waterfront canal properties needing erosion consideration",
            "High aesthetic expectations befitting the island's upscale character",
        ],
        recommendedPlants: [
            { name: "Silver Buttonwood", why: "Stunning silvery foliage that handles salt exposure beautifully. Works as a small tree or shaped hedge on compact Lido Key lots." },
            { name: "Frangipani", why: "Sculptural form and intoxicating fragrance in a compact size perfect for Lido Key's smaller gardens." },
            { name: "Bougainvillea", why: "Spectacular color that cascades over walls and fences, adding vertical interest without taking ground space." },
            { name: "Areca Palms", why: "Dense tropical screening perfect for privacy between closely spaced Lido Key properties." },
            { name: "Sea Grape", why: "The essential salt-tolerant tree for Gulf-side properties. Can be maintained as a hedge or allowed to grow as a shade tree." },
        ],
        testimonial: {
            quote: "Our tiny Lido Key yard now feels like a private tropical retreat. Island Creations made every inch count with clever layering and the most beautiful planting selections.",
            author: "Nancy & Steve R., Lido Key",
            rating: 5,
        },
        faqs: [
            { question: "Can you create a nice landscape on a small Lido Key lot?", answer: "Absolutely — it's one of our specialties. Small lots actually benefit from professional design because every plant and feature must be intentional. We use layered plantings, vertical elements, and container gardens to create lush, full landscapes in compact spaces." },
            { question: "What about the commercial properties near St. Armands Circle?", answer: "We work with several commercial properties in the St. Armands area. We maintain attractive, salt-tolerant plantings that withstand foot traffic while creating the upscale tropical atmosphere the district is known for." },
            { question: "Is erosion a concern for Lido Key canal properties?", answer: "Yes, canal bank erosion is common on Lido Key. We design vegetated buffers and bank stabilization using native plants that prevent erosion while maintaining the waterfront view." },
        ],
        coordinates: { lat: 27.3139, lng: -82.5778 },
        seoTitle: "Landscaping Services on Lido Key FL | Island Creations",
        seoDescription: "Upscale barrier island landscaping for Lido Key, FL. Tropical planting, hardscaping, and outdoor lighting for compact luxury properties near St. Armands Circle.",
    },
];

export function getLocationBySlug(slug: string): Location | undefined {
    return locations.find((l) => l.slug === slug);
}
