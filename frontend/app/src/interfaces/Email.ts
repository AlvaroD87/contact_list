export interface Email {
    id: string;
    email: string;
    created_at: string;
    label: {
        id: number;
        name: string;
    };
}