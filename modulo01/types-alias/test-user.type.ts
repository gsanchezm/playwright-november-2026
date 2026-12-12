import type { UserRole } from "./user-role.type";

export type TestUser = {
    username: string;
    password: string;
    isActive: boolean;
    role?: UserRole; // ? es igual a que el valor es opcional
}

