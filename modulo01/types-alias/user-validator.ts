import type { UserValidator } from "./user-validator.type";
import { adminUser, viewerUser } from "./test-users";

const validateUser:  UserValidator = (user) => {
    if(!user.isActive) return false;
    if(!user.username.includes("@")) return false;
    if(user.password.length < 8 ) return false;

    return true;
}

console.log("Admin", validateUser(adminUser));
console.log("Viewer", validateUser(viewerUser));