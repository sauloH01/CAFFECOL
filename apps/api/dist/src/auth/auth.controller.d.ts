import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            firstName: string;
            lastName: string;
            avatarUrl: string | null;
            role: import("@prisma/client").$Enums.UserRole;
            authProvider: import("@prisma/client").$Enums.AuthProvider;
            isVerified: boolean;
            flavorProfile: import("@prisma/client/runtime/library").JsonValue | null;
        };
        accessToken: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        user: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string;
            firstName: string;
            lastName: string;
            avatarUrl: string | null;
            role: import("@prisma/client").$Enums.UserRole;
            authProvider: import("@prisma/client").$Enums.AuthProvider;
            isVerified: boolean;
            flavorProfile: import("@prisma/client/runtime/library").JsonValue | null;
        };
        accessToken: string;
    }>;
    getProfile(user: any): any;
}
