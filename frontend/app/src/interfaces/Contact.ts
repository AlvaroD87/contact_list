import type { Email } from "./Email";

export default interface Contact {
    id?: string;
    first_name: string;
    second_name?: string;
    first_surname: string;
    second_surname?: string;
    created_at?: string;
    emails?: Email[];
}