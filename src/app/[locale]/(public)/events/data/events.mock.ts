import { Event } from "./event";

export const MOCK_EVENTS: Event[] = [
  {
    id: "1",
    title: "Ceremonia de Cacao",
    slug: "c",
    imageUrl:
      "https://images.unsplash.com/photo-1742495455270-3b714e59c98a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2VyZW1vbmlhJTIwZGUlMjBjYWNhb3xlbnwwfHwwfHx8MA%3D%3D",
    dateString: "Sábado, 17 de Oct • X:00 PM",
    location: "San José, Costa Rica",
    price: "15000",
    isPromoted: false,
  },
  {
    title: "Aquelarre",
    id: "2",
    slug: "aquelarre-31-octubre",
    imageUrl:
      "https://images.unsplash.com/photo-1770217614322-bcb9fa17f6ac?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2FiYSVDMyVCMWElMjBub2NoZSUyMGJvc3F1ZXxlbnwwfHwwfHx8MA%3D%3D",
    dateString: "Sábado, 31 de Oct • 2:00 PM",
    location: "San José",
    price: "7500",
    isPromoted: false,
  },
];
