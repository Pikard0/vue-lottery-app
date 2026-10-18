import { http } from "@/shared/api";
import type { User } from "@/entities/user";

export interface AuthResponse extends User {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  login(username: string, password: string) {
    return http<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password, expiresInMins: 30 }),
    });
  }
}
