export interface Service {
    slug: string;
    name: string;
    shortDescription: string;
    description: string;
    longDescription: string;
    process: { step: string; detail: string }[];
    faqs: { question: string; answer: string }[];
    icon: string;
    relatedSlugs: string[];
    seoTitle: string;
    seoDescription: string;
}

export const services: Service[] = [
    {
        slug: "landscape-design",
        name: "Landscape Design",
        shortDescription: "Full-service landscape architecture for residential and commercial properties.",
        description: "Custom plans integrating tropical and native Florida plants suited to coastal conditions. 3D renderings, plant selection, hardscape planning, drainage integration.",
        longDescription: "Our landscape design process begins with understanding your vision and the unique characteristics of your property. Whether you're working with a waterfront estate on Longboat Key or a suburban lot in Lakewood Ranch, we create custom plans that integrate tropical and native Florida plants suited to your specific coastal conditions.\n\nWe use advanced 3D rendering software to give you a realistic preview of your finished landscape before a single plant goes into the ground. Every design accounts for salt exposure levels, soil composition, sun patterns, drainage needs, and local building codes.\n\nOur designers specialize in creating outdoor living spaces that extend your home into the Florida landscape — from intimate courtyard gardens to expansive resort-style properties with outdoor kitchens, fire features, and lush tropical plantings.",
        process: [
            { step: "Initial Consultation", detail: "We visit your property, discuss your vision, budget, and timeline." },
            { step: "Site Assessment", detail: "Soil testing, sun/shade mapping, drainage evaluation, and salt exposure analysis." },
            { step: "Concept Design", detail: "We create initial layout concepts incorporating your preferences and site conditions." },
            { step: "3D Rendering", detail: "Photorealistic renderings so you can see exactly what your finished landscape will look like." },
            { step: "Revisions", detail: "We refine the design based on your feedback until it's perfect." },
            { step: "Final Plan", detail: "Detailed planting plan, materials list, and installation specifications." },
            { step: "Installation", detail: "Our skilled crew brings your design to life with precision and care." },
        ],
        faqs: [
            { question: "How long does the design process take?", answer: "Typically 2-4 weeks depending on the complexity of the project and the number of revisions. Larger commercial projects may take 4-6 weeks." },
            { question: "Do you work with existing landscapes or only new builds?", answer: "We work with both. Whether you need a complete redesign or want to refresh and enhance your current outdoor space, we can help." },
            { question: "Can you design for salt-exposed properties?", answer: "Absolutely. We specialize in selecting salt-tolerant plants and materials that thrive in barrier island and waterfront environments. It's one of our core strengths." },
            { question: "Do you provide 3D renderings?", answer: "Yes, every design package includes photorealistic 3D renderings so you can visualize the finished result before we begin installation." },
        ],
        icon: "Layout",
        relatedSlugs: ["hardscaping", "tropical-native-planting", "outdoor-lighting"],
        seoTitle: "Landscape Design Services in Sarasota & Bradenton FL",
        seoDescription: "Professional landscape design for Florida's Gulf Coast. Custom tropical and native plant designs, 3D renderings, and expert installation. Serving Sarasota, Bradenton, and barrier islands.",
    },
    {
        slug: "hardscaping",
        name: "Hardscaping",
        shortDescription: "Patios, walkways, and outdoor kitchens using coastal-grade materials.",
        description: "Patios, walkways, retaining walls, outdoor kitchens, fire pits, and pool decks using materials like travertine and shell stone that withstand Florida's coastal climate.",
        longDescription: "Transform your outdoor space with durable, beautiful hardscape features designed specifically for Florida's coastal environment. We work with premium materials — travertine, shell stone, natural flagstone, and high-quality pavers — chosen for their ability to withstand salt air, intense UV exposure, and the occasional hurricane.\n\nFrom elegant patio spaces and winding garden walkways to full outdoor kitchens with built-in grills and fire pits, our hardscaping team creates functional outdoor living areas that complement your landscape design. We pay careful attention to proper drainage, base preparation, and material selection to ensure your investment lasts for decades.\n\nOur retaining walls and seating walls not only solve grade changes but add architectural interest to your property. Every hardscape project includes proper permitting and engineering when required.",
        process: [
            { step: "Design Consultation", detail: "We discuss your vision, review material options, and create a plan that fits your property." },
            { step: "Material Selection", detail: "Choose from travertine, shell stone, pavers, natural flagstone, and more at our supplier showrooms." },
            { step: "Site Preparation", detail: "Grading, excavation, and drainage preparation to ensure a solid foundation." },
            { step: "Base Installation", detail: "Compacted aggregate base for long-term stability and proper water management." },
            { step: "Paver/Stone Laying", detail: "Precision installation with attention to pattern, spacing, and level." },
            { step: "Sealing & Finishing", detail: "Professional sealing to protect against stains, UV damage, and salt exposure." },
        ],
        faqs: [
            { question: "What materials work best near salt water?", answer: "Natural stones like travertine and shell stone are excellent choices. They handle heat, resist salt damage, and actually improve in appearance over time. We avoid materials that degrade in coastal environments." },
            { question: "How long does a paver patio last in Florida?", answer: "With proper installation and occasional sealing, a quality paver patio can last 25-50 years in Florida's climate. The key is proper base preparation and drainage." },
            { question: "Do you handle permits?", answer: "Yes, we handle all necessary permitting for your hardscape project. Many projects in coastal areas require specific permits, especially near waterways." },
        ],
        icon: "Hammer",
        relatedSlugs: ["landscape-design", "outdoor-lighting", "sod-installation"],
        seoTitle: "Hardscaping Services in Sarasota & Bradenton FL",
        seoDescription: "Expert hardscaping for Florida's Gulf Coast. Patios, walkways, outdoor kitchens, fire pits, and pool decks using coastal-grade materials. Serving Sarasota, Bradenton, and barrier islands.",
    },
    {
        slug: "irrigation-drainage",
        name: "Irrigation & Drainage",
        shortDescription: "Smart watering and drainage systems for Florida's unique climate.",
        description: "Smart irrigation systems and French drains designed for Florida's intense rainy season and sandy coastal soil, ensuring water efficiency and property protection.",
        longDescription: "Florida's Gulf Coast presents unique irrigation challenges: intense summer rainy seasons, strict county watering restrictions, sandy soil that drains too quickly, and salt exposure that can damage equipment. Our irrigation team designs systems that work with these conditions, not against them.\n\nWe install smart controllers with rain sensors and soil moisture monitors that automatically adjust watering schedules based on actual conditions. This saves water, reduces your utility bill, and keeps your landscape thriving within Sarasota and Manatee County water restriction schedules.\n\nFor drainage, we design and install French drain systems, catch basins, and grading solutions that protect your property from standing water during Florida's summer downpours. Proper drainage is essential for plant health and preventing foundation issues.",
        process: [
            { step: "Water Audit", detail: "We assess your property's irrigation needs, soil type, and existing system condition." },
            { step: "System Design", detail: "Custom zone layout with appropriate heads, drip lines, and smart controller placement." },
            { step: "Trenching & Pipe Installation", detail: "Professional trenching with minimal landscape disruption." },
            { step: "Head/Emitter Placement", detail: "Precise placement for complete coverage without overspray or waste." },
            { step: "Controller Programming", detail: "Smart controller setup with rain sensor integration and county-compliant schedules." },
            { step: "Testing & Adjustment", detail: "Full system test, pressure check, and fine-tuning of every zone." },
        ],
        faqs: [
            { question: "How do I comply with Sarasota County watering restrictions?", answer: "Our smart controllers are programmed with your county's specific watering schedule. Rain sensors prevent watering during rain events. We ensure your system is fully compliant." },
            { question: "What's the difference between drip and spray irrigation?", answer: "Spray heads are ideal for lawns, while drip irrigation delivers water directly to plant roots in garden beds. We typically use both in a complete system for maximum efficiency." },
            { question: "Can you retrofit my existing system?", answer: "Absolutely. We can upgrade older systems with smart controllers, replace damaged heads, add new zones, and improve efficiency without starting from scratch." },
        ],
        icon: "Droplets",
        relatedSlugs: ["lawn-care-maintenance", "landscape-design", "sod-installation"],
        seoTitle: "Irrigation & Drainage Services in Sarasota & Bradenton FL",
        seoDescription: "Smart irrigation systems and drainage solutions for Florida's Gulf Coast. Water-efficient designs compliant with local restrictions. Serving Sarasota, Bradenton, and surrounding areas.",
    },
    {
        slug: "lawn-care-maintenance",
        name: "Lawn Care & Maintenance",
        shortDescription: "Ongoing maintenance programs for lush, healthy Gulf Coast lawns.",
        description: "Mowing, edging, fertilization, and pest management tailored for St. Augustine and Zoysia grasses common in Southwest Florida.",
        longDescription: "A beautiful Gulf Coast lawn requires consistent, knowledgeable care throughout the year. Our maintenance programs are tailored specifically for the grass varieties and growing conditions found in Southwest Florida — from the intense summer growth spurts to the cooler winter dormancy periods.\n\nWe manage St. Augustine, Zoysia, Bermuda, and Bahia lawns with customized fertilization programs, targeted weed control, chinch bug and grub prevention, and proper mowing heights for each grass type. Our crews are trained to recognize the early signs of disease, nutrient deficiency, and pest damage before they become major problems.\n\nWhether you need weekly full-service maintenance or a seasonal treatment program, we create a plan that keeps your lawn healthy and your property looking its best year-round.",
        process: [
            { step: "Lawn Assessment", detail: "We evaluate your grass type, soil condition, irrigation coverage, and any existing issues." },
            { step: "Custom Program Design", detail: "A 12-month maintenance calendar tailored to your specific lawn and property needs." },
            { step: "Scheduled Visits", detail: "Regular service visits for mowing, edging, blowing, and bed maintenance." },
            { step: "Seasonal Adjustments", detail: "Fertilization, weed control, and pest treatments timed for optimal results." },
            { step: "Ongoing Monitoring", detail: "We watch for early signs of problems and adjust your program as needed." },
        ],
        faqs: [
            { question: "How often should I mow in the Florida summer?", answer: "During peak growing season (May-September), weekly mowing is essential for St. Augustine and Zoysia grass. We adjust mowing height based on the season and grass type." },
            { question: "What grass type is best for my area?", answer: "It depends on your specific conditions. St. Augustine is the most popular for its shade tolerance, while Zoysia handles foot traffic better. We can recommend the best variety for your property." },
            { question: "Do you offer one-time cleanups?", answer: "Yes, we offer one-time property cleanups, seasonal cleanups, and storm cleanup services in addition to our ongoing maintenance programs." },
        ],
        icon: "Scissors",
        relatedSlugs: ["sod-installation", "irrigation-drainage", "tree-palm-service"],
        seoTitle: "Lawn Care & Maintenance in Sarasota & Bradenton FL",
        seoDescription: "Professional lawn care and maintenance for Florida's Gulf Coast. Custom programs for St. Augustine, Zoysia, and Bermuda grass. Serving Sarasota, Bradenton, and surrounding areas.",
    },
    {
        slug: "tree-palm-service",
        name: "Tree & Palm Service",
        shortDescription: "Professional palm trimming, pruning, and hurricane preparation.",
        description: "Certified arborist services including specialty palm trimming and hurricane-readiness pruning for live oaks and tropical trees.",
        longDescription: "Florida's Gulf Coast is home to magnificent trees and palms that need specialized care. From towering Royal Palms and Sabal Palms to sprawling Live Oaks and tropical fruit trees, each species requires specific pruning techniques and timing to maintain health and safety.\n\nOur tree service team includes certified arborist consultants who can assess tree health, recommend treatment plans, and ensure proper pruning that promotes strong growth. We specialize in hurricane preparation — properly thinning canopies and removing deadwood to reduce wind resistance while maintaining the tree's natural beauty.\n\nWe also handle palm trimming for all varieties common in our area, including coconut palms, queen palms, royal palms, and sabal palms. Proper palm care prevents seed pods and fronds from becoming dangerous projectiles during storms.",
        process: [
            { step: "Tree Assessment", detail: "Certified arborist evaluation of tree health, structure, and risk factors." },
            { step: "Recommendation", detail: "A detailed plan for trimming, pruning, treatment, or removal as needed." },
            { step: "Scheduling", detail: "We coordinate timing to minimize disruption and comply with nesting season regulations." },
            { step: "Safety Setup", detail: "Professional safety equipment, traffic control, and property protection." },
            { step: "Trimming/Removal", detail: "Expert work by trained climbers and equipment operators." },
            { step: "Cleanup & Haul-Away", detail: "Complete debris removal and site cleanup. Your property left better than we found it." },
        ],
        faqs: [
            { question: "How often should palms be trimmed?", answer: "Most palms should be trimmed once or twice per year. Over-trimming (hurricane cutting) actually weakens palms. We follow ISA guidelines for proper palm maintenance." },
            { question: "Can you help prepare trees for hurricane season?", answer: "Absolutely. We recommend scheduling hurricane prep pruning before June 1st. We thin canopies, remove deadwood, and address structural weaknesses that could fail in high winds." },
            { question: "Do you handle emergency storm damage?", answer: "Yes, we offer emergency storm response services. After major weather events, we prioritize clearing hazardous trees and limbs to restore safe access to your property." },
        ],
        icon: "Trees",
        relatedSlugs: ["lawn-care-maintenance", "tropical-native-planting", "landscape-design"],
        seoTitle: "Tree & Palm Service in Sarasota & Bradenton FL",
        seoDescription: "Professional tree and palm trimming, pruning, and hurricane preparation for Florida's Gulf Coast. Certified arborist services. Serving Sarasota, Bradenton, and barrier islands.",
    },
    {
        slug: "tropical-native-planting",
        name: "Tropical & Native Planting",
        shortDescription: "Lush gardens featuring Florida-friendly and salt-tolerant species.",
        description: "Installation of native and Florida-friendly plants like Bougainvillea and Sea Grape that offer year-round color with minimal water needs.",
        longDescription: "Nothing transforms a Gulf Coast property like thoughtfully selected tropical and native plantings. We specialize in creating lush, colorful gardens using species that are naturally adapted to Florida's coastal conditions — salt air, sandy soil, intense sun, and seasonal storms.\n\nOur plant palette includes showstoppers like bougainvillea, hibiscus, bird of paradise, and frangipani alongside essential natives like sea grape, coontie, firebush, and saw palmetto. We design plantings that provide year-round color and interest while requiring significantly less water and maintenance than traditional landscapes.\n\nFor barrier island and waterfront properties, we select varieties with proven salt tolerance and wind resistance. Every planting design considers the specific microclimate of your property — from the salt-blasted oceanfront to the more protected interior areas.",
        process: [
            { step: "Site & Soil Analysis", detail: "We test soil composition, pH, and salt levels to determine ideal plant selections." },
            { step: "Plant Palette Selection", detail: "We curate a plant list based on your preferences, site conditions, and year-round visual interest." },
            { step: "Layout Design", detail: "Strategic placement considering mature sizes, sight lines, and layered depth." },
            { step: "Bed Preparation", detail: "Soil amendment, drainage improvement, and proper bed shaping." },
            { step: "Planting", detail: "Expert installation at correct depths with root ball preparation." },
            { step: "Mulching & Care Instructions", detail: "Professional mulching and a detailed care guide for your new plantings." },
        ],
        faqs: [
            { question: "What plants are best for beachfront properties?", answer: "Sea grape, silver buttonwood, beach sunflower, sea oats, and coconut palms are excellent choices. They handle direct salt spray and sandy, nutrient-poor soil. We can create a beautiful landscape using only salt-hardy species." },
            { question: "How do I create a Florida-friendly yard?", answer: "Start with native and adapted species, reduce lawn area with planting beds, use efficient irrigation, and mulch properly. We design Florida-friendly yards that qualify for local water district rebate programs." },
            { question: "Do native plants require less maintenance?", answer: "Yes. Once established, native plants are adapted to local rainfall patterns and soil conditions. They typically need less irrigation, fewer fertilizers, and minimal pest control compared to non-native species." },
        ],
        icon: "Flower2",
        relatedSlugs: ["landscape-design", "coastal-erosion-control", "irrigation-drainage"],
        seoTitle: "Tropical & Native Planting in Sarasota & Bradenton FL",
        seoDescription: "Expert tropical and native plant installation for Florida's Gulf Coast. Salt-tolerant, Florida-friendly landscapes with year-round color. Serving Sarasota, Bradenton, and barrier islands.",
    },
    {
        slug: "outdoor-lighting",
        name: "Outdoor Lighting",
        shortDescription: "LED landscape lighting for security, ambiance, and curb appeal.",
        description: "Low-voltage LED landscape lighting for pathways, garden beds, palm uplighting, and architectural features that enhance your property after sunset.",
        longDescription: "The right lighting transforms your landscape into a completely different experience after dark. Our outdoor lighting designs highlight your property's best features — uplighting majestic palms, illuminating garden paths, washing architectural details, and creating warm gathering spaces for evening entertaining.\n\nWe exclusively use low-voltage LED fixtures that are energy-efficient, long-lasting, and safe around water features and pools. Our lighting plans balance beauty with function, ensuring safe pathways and entry points while creating dramatic focal points throughout your landscape.\n\nSmart lighting controls let you adjust scenes from your phone, set timers, and even change color temperatures for different occasions. From subtle moonlighting through tree canopies to dramatic uplighting on specimen palms, we design lighting that makes your property unforgettable.",
        process: [
            { step: "Night Consultation", detail: "We visit your property at night to understand existing conditions and identify opportunities." },
            { step: "Lighting Plan", detail: "A detailed design showing fixture locations, beam angles, and lighting effects." },
            { step: "Fixture Selection", detail: "Premium LED fixtures chosen for durability in coastal conditions and desired aesthetic." },
            { step: "Wiring & Transformer", detail: "Professional low-voltage wiring with properly sized transformers." },
            { step: "Fixture Placement", detail: "Precision installation and aiming for optimal effect." },
            { step: "Programming & Adjustment", detail: "Smart controller setup with scenes, timers, and final beam adjustments." },
        ],
        faqs: [
            { question: "Is LED landscape lighting expensive to run?", answer: "No, LED fixtures use a fraction of the energy of traditional halogen. A typical residential system costs just a few dollars per month to operate." },
            { question: "Can lighting deter wildlife like iguanas?", answer: "Certain lighting placements can discourage wildlife from specific areas, though it's not a primary deterrent. We can design with wildlife considerations in mind." },
            { question: "Do you offer smart app-controlled systems?", answer: "Yes, we install smart controllers that let you manage your lighting from your phone. Create scenes, set schedules, and adjust brightness remotely." },
        ],
        icon: "Sun",
        relatedSlugs: ["landscape-design", "hardscaping", "tropical-native-planting"],
        seoTitle: "Outdoor Lighting Services in Sarasota & Bradenton FL",
        seoDescription: "Professional LED landscape lighting for Florida's Gulf Coast. Pathway lights, palm uplighting, and smart controls. Serving Sarasota, Bradenton, and barrier islands.",
    },
    {
        slug: "sod-installation",
        name: "Sod Installation",
        shortDescription: "Full lawn renovation and premium sod for Gulf Coast properties.",
        description: "Complete lawn renovation with site grading, soil amendment, and premium sod varieties suited to your specific sun, shade, and salt exposure conditions.",
        longDescription: "Whether you're installing a brand new lawn or replacing tired, patchy turf, professional sod installation gives you an instant, beautiful lawn. We work with Florida's top sod farms to source premium varieties of St. Augustine, Zoysia, Bermuda, and Bahia grass matched to your property's specific conditions.\n\nProper preparation is the key to sod success. We grade your site for proper drainage, test and amend the soil for optimal root growth, and ensure your irrigation system provides complete coverage before a single piece of sod is laid. This attention to detail is what separates a lawn that thrives from one that struggles.\n\nAfter installation, we provide a detailed watering schedule and establishment care guide. Our team can also set up your irrigation controller to follow the intensive watering schedule new sod requires during its critical first weeks.",
        process: [
            { step: "Site Evaluation", detail: "Assess current conditions, sun/shade patterns, and soil quality." },
            { step: "Soil Testing", detail: "Lab analysis to determine pH, nutrients, and amendment needs." },
            { step: "Grade & Prep", detail: "Proper grading for drainage, removal of old turf and debris." },
            { step: "Soil Amendment", detail: "Adding organic matter, adjusting pH, and improving soil structure." },
            { step: "Sod Delivery", detail: "Fresh-cut sod delivered directly from the farm on installation day." },
            { step: "Installation", detail: "Professional laying with tight seams, proper staggering, and edge cutting." },
            { step: "Initial Watering", detail: "Immediate deep watering and irrigation programming for establishment." },
        ],
        faqs: [
            { question: "How long before I can walk on new sod?", answer: "Light foot traffic is okay after about 2 weeks. Full use of the lawn is typically safe after 3-4 weeks once roots are established. We'll provide specific guidance based on your grass type and season." },
            { question: "What time of year is best to lay sod in Florida?", answer: "Sod can be installed year-round in Southwest Florida, but spring and early summer provide the fastest establishment due to warm temperatures and regular rainfall." },
            { question: "How do I care for new sod?", answer: "The first 2-3 weeks are critical. New sod needs heavy watering — typically 2-3 times daily. We provide a detailed watering schedule and can program your irrigation system for the establishment period." },
        ],
        icon: "Layers",
        relatedSlugs: ["lawn-care-maintenance", "irrigation-drainage", "landscape-design"],
        seoTitle: "Sod Installation in Sarasota & Bradenton FL",
        seoDescription: "Professional sod installation for Florida's Gulf Coast. Premium St. Augustine, Zoysia, and Bermuda grass. Expert grading and soil preparation. Serving Sarasota and Bradenton.",
    },
    {
        slug: "commercial-landscaping",
        name: "Commercial Landscaping",
        shortDescription: "Full-service landscaping for HOAs, resorts, and commercial properties.",
        description: "Design, installation, and maintenance for HOAs, condominiums, resorts, restaurants, retail, and office parks throughout the Gulf Coast.",
        longDescription: "Commercial properties on Florida's Gulf Coast demand a higher standard of landscape presentation. From luxury condominium complexes on Longboat Key to retail centers in Lakewood Ranch, we provide comprehensive commercial landscaping services that keep properties looking immaculate and professionally maintained.\n\nOur commercial division works closely with property managers, HOA boards, and business owners to develop landscape programs that enhance property value, create welcoming environments, and stay within budget. We understand the unique requirements of community associations — from architectural review compliance to common area maintenance schedules.\n\nWhether you need a complete landscape renovation for a resort property or reliable weekly maintenance for an HOA community, our commercial team has the equipment, crew depth, and management systems to deliver consistent, high-quality results.",
        process: [
            { step: "Property Assessment", detail: "Comprehensive evaluation of landscape conditions, irrigation systems, and improvement opportunities." },
            { step: "Proposal & Budget", detail: "Detailed proposal with scope of work, timeline, and transparent pricing." },
            { step: "Design Approval", detail: "Working with your board or management team through the approval process." },
            { step: "Phased Installation", detail: "Strategic phasing to minimize disruption to residents and business operations." },
            { step: "Maintenance Contract", detail: "Customized maintenance program with defined scope, schedule, and quality standards." },
            { step: "Ongoing Management", detail: "Regular property walks, seasonal planning, and proactive improvement recommendations." },
        ],
        faqs: [
            { question: "Do you work with HOAs and property managers?", answer: "Yes, a significant portion of our business is with HOA communities and property management companies. We understand board approval processes, budget cycles, and community standards." },
            { question: "Can you handle multi-property contracts?", answer: "Absolutely. We manage multiple properties for several management companies, providing consistent quality and streamlined communication across all locations." },
            { question: "What's included in a commercial maintenance plan?", answer: "Our plans typically include weekly mowing and edging, monthly bed maintenance, quarterly fertilization, annual mulching, irrigation monitoring, and seasonal color rotations. We customize each plan to your property's needs." },
        ],
        icon: "Building2",
        relatedSlugs: ["landscape-design", "lawn-care-maintenance", "irrigation-drainage"],
        seoTitle: "Commercial Landscaping in Sarasota & Bradenton FL",
        seoDescription: "Professional commercial landscaping for HOAs, condos, resorts, and businesses on Florida's Gulf Coast. Design, installation, and maintenance. Serving Sarasota and Bradenton.",
    },
    {
        slug: "coastal-erosion-control",
        name: "Coastal Erosion Control",
        shortDescription: "Shoreline stabilization and living shoreline solutions.",
        description: "Shoreline stabilization, living shorelines, native vegetation buffers, and seawall landscaping to protect waterfront properties while maintaining natural beauty.",
        longDescription: "Waterfront properties on Florida's Gulf Coast face the constant challenge of erosion from tides, storm surge, wave action, and boat wakes. Our coastal erosion control solutions combine proven engineering techniques with natural, living systems to stabilize your shoreline while preserving — and often enhancing — its beauty.\n\nLiving shorelines use native vegetation, oyster shell, and natural materials to create a buffer that absorbs wave energy, filters runoff, and provides wildlife habitat. These nature-based solutions are increasingly preferred by regulatory agencies and are often more effective than hard armoring alone.\n\nFor properties with existing seawalls, we design landscape buffers that reduce wave reflection, prevent backfill erosion, and soften the visual impact of the structure. We also assist with the permitting process, which can be complex for any work near Florida's waterways.",
        process: [
            { step: "Shoreline Assessment", detail: "Evaluate erosion patterns, wave exposure, soil conditions, and existing structures." },
            { step: "Permitting Assistance", detail: "Navigate the complex permitting process with FDEP, Army Corps, and local agencies." },
            { step: "Erosion Control Plan", detail: "Custom solution combining living shoreline elements with structural stabilization as needed." },
            { step: "Native Planting Buffers", detail: "Installation of mangroves, spartina, and native vegetation for natural wave attenuation." },
            { step: "Structural Installation", detail: "Riprap, coir logs, oyster shell bags, or other stabilization materials as needed." },
            { step: "Monitoring", detail: "Follow-up visits to ensure plant establishment and system performance." },
        ],
        faqs: [
            { question: "What's a living shoreline?", answer: "A living shoreline uses natural materials and native vegetation to stabilize a coastline. Instead of a hard seawall, it creates a planted buffer zone that absorbs wave energy, prevents erosion, and provides habitat for fish and wildlife." },
            { question: "Do I need permits for erosion control?", answer: "Yes, virtually all work along Florida's waterways requires permits from one or more agencies (FDEP, Army Corps of Engineers, local environmental agencies). We guide you through the entire permitting process." },
            { question: "How can landscaping help prevent erosion?", answer: "Strategic native plantings stabilize soil with their root systems, absorb wave energy, and slow water runoff. Species like mangroves, spartina grass, and native ground covers are extremely effective at preventing coastal erosion." },
        ],
        icon: "Waves",
        relatedSlugs: ["tropical-native-planting", "landscape-design", "commercial-landscaping"],
        seoTitle: "Coastal Erosion Control in Sarasota & Bradenton FL",
        seoDescription: "Shoreline stabilization and living shoreline solutions for Florida's Gulf Coast. Native vegetation buffers, riprap, and seawall landscaping. Serving Sarasota, Bradenton, and barrier islands.",
    },
];

export function getServiceBySlug(slug: string): Service | undefined {
    return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): Service[] {
    return services.filter((s) => slugs.includes(s.slug));
}
