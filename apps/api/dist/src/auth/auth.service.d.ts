import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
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
    login(dto: LoginDto): Promise<{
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
    private generateToken;
}
