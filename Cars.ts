export interface Car {
    id: number;
    manufacturer: string;
    model: string;
    year: number;
    condition: 'new' | 'used';
    price: number;
}

export type CarCondition = 'new' | 'used';