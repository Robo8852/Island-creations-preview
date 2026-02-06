export interface GalleryItem {
    id: string;
    title: string;
    category: string;
    image: string;
    location: string;
}

export const galleryItems: GalleryItem[] = [
    {
        id: "1",
        title: "Modern Tropical Garden",
        category: "landscape-design",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800",
        location: "Sarasota"
    },
    {
        id: "2",
        title: "Travertine Pool Deck",
        category: "hardscaping",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800",
        location: "Longboat Key"
    },
    {
        id: "3",
        title: "Coastal Native Bed",
        category: "tropical-native-planting",
        image: "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=800",
        location: "Anna Maria Island"
    },
    {
        id: "4",
        title: "Resort Style Entrance",
        category: "landscape-design",
        image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?auto=format&fit=crop&q=80&w=800",
        location: "Siesta Key"
    }
];
