export interface Seat {
    id: string;
    number: string;
    available: boolean;
    cost: number;
}

export interface Section {
    name: string;
    seats: (Seat | null)[];
}

export interface SeatRow {
    row: number;
    value: number;
    sections: Section[];
}

export interface MovieObj{
    id: number,
    name: string,
    genre: string,
    language: string,
    rating: number,
    releaseYear: number,
    ticketPrice: number,
    isAvailable: boolean,
    image: string, 
    city: string[]
}

export interface theatre{
    id: number,
    name: string,
    showTimes: string[],
    
}