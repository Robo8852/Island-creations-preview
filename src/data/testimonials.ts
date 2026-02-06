export interface Testimonial {
    id: string;
    name: string;
    location: string;
    text: string;
    rating: number;
}

export const testimonials: Testimonial[] = [
    {
        id: "1",
        name: "Sarah M.",
        location: "Sarasota",
        text: "Island Creations transformed our backyard into a tropical paradise. Their team was professional, clean, and the results exceeded our expectations!",
        rating: 5
    },
    {
        id: "2",
        name: "James D.",
        location: "Anna Maria Island",
        text: "Best landscaping company on the island. They know exactly which plants can handle the salt air. Our front yard has never looked better.",
        rating: 5
    },
    {
        id: "3",
        name: "Linda R.",
        location: "Lakewood Ranch",
        text: "We used them for a full hardscape and irrigation install. They were on time, worked within our budget, and handled the HOA permits seamlessly.",
        rating: 5
    }
];
