import type { TestUser } from "./test-user.type";

export const adminUser: TestUser = {
    username: "admin@test.com",
    password: "SecurePass",
    isActive: true,
    role: "admin"
}

export const viewerUser: TestUser = {
    username: "viewer@test.com",
    password: "Viewer123!",
    isActive: false
}

