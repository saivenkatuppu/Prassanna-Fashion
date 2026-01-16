
import { addDays, subDays } from "date-fns";

export type WebinarStatus = "Upcoming" | "Live" | "Completed";

export interface Webinar {
    id: string;
    title: string;
    description: string;
    speaker: string;
    date: Date;
    mode: "Online" | "Offline";
    filledSeats: number;
    totalSeats: number;
    status: WebinarStatus;
    image: string;
}

export interface Registration {
    id: string;
    webinarId: string;
    name: string;
    email: string;
    phone: string;
    registeredAt: Date;
    attended: boolean;
}

export const mockWebinars: Webinar[] = [
    {
        id: "1",
        title: "Fashion Illustration Masterclass",
        description: "Learn the basics of fashion sketching and illustration.",
        speaker: "Smt. Lakshmi Prassanna",
        date: subDays(new Date(), 2),
        mode: "Online",
        filledSeats: 45,
        totalSeats: 50,
        status: "Completed",
        image: "https://images.unsplash.com/photo-1558250262-63223057e938?q=80&w=2689&auto=format&fit=crop",
    },
    {
        id: "2",
        title: "Boutique Management Strategies",
        description: "How to run a successful boutique business.",
        speaker: "Smt. Lakshmi Prassanna",
        date: new Date(), // Today
        mode: "Offline",
        filledSeats: 18,
        totalSeats: 20,
        status: "Live",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
    },
    {
        id: "3",
        title: "Pattern Making Workshop",
        description: "Advanced pattern making techniques for bridal wear.",
        speaker: "Smt. Lakshmi Prassanna",
        date: addDays(new Date(), 5),
        mode: "Offline",
        filledSeats: 12,
        totalSeats: 25,
        status: "Upcoming",
        image: "https://images.unsplash.com/photo-1548480749-9fd44be92a34?q=80&w=2574&auto=format&fit=crop",
    },
    {
        id: "4",
        title: "Saree Draping Techniques",
        description: "Master modern and traditional saree draping.",
        speaker: "Guest Artist",
        date: addDays(new Date(), 12),
        mode: "Online",
        filledSeats: 5,
        totalSeats: 100,
        status: "Upcoming",
        image: "https://images.unsplash.com/photo-1610123598195-26d9d4948a3e?q=80&w=2672&auto=format&fit=crop",
    },
];

export const mockRegistrations: Registration[] = [
    {
        id: "r1",
        webinarId: "2",
        name: "Priya Sharma",
        email: "priya.s@example.com",
        phone: "+91 98765 43210",
        registeredAt: subDays(new Date(), 1),
        attended: false,
    },
    {
        id: "r2",
        webinarId: "2",
        name: "Anjali Gupta",
        email: "anjali.g@example.com",
        phone: "+91 98765 43211",
        registeredAt: subDays(new Date(), 2),
        attended: true,
    },
    {
        id: "r3",
        webinarId: "3",
        name: "Sneha Reddy",
        email: "sneha.r@example.com",
        phone: "+91 98765 43212",
        registeredAt: new Date(),
        attended: false,
    },
];

export const mockAnalyticsData = [
    { name: "Mon", registrations: 4 },
    { name: "Tue", registrations: 8 },
    { name: "Wed", registrations: 12 },
    { name: "Thu", registrations: 7 },
    { name: "Fri", registrations: 15 },
    { name: "Sat", registrations: 22 },
    { name: "Sun", registrations: 18 },
];
