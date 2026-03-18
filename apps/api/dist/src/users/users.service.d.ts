import { PrismaService } from '../prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateFlavorProfileDto } from './dto/update-flavor-profile.dto';
import { CreateAddressDto } from './dto/create-address.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    getMe(userId: string): Promise<{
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
        flavorProfile: import("@prisma/client/runtime/library").JsonValue;
    }>;
    updateMe(userId: string, data: UpdateUserDto): Promise<{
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
        flavorProfile: import("@prisma/client/runtime/library").JsonValue;
    }>;
    updateFlavorProfile(userId: string, data: UpdateFlavorProfileDto): Promise<{
        id: string;
        flavorProfile: import("@prisma/client/runtime/library").JsonValue;
    }>;
    getAddresses(userId: string): Promise<{
        id: string;
        userId: string;
        country: string;
        street: string;
        city: string;
        state: string;
        postalCode: string;
        isDefault: boolean;
    }[]>;
    addAddress(userId: string, data: CreateAddressDto): Promise<{
        id: string;
        userId: string;
        country: string;
        street: string;
        city: string;
        state: string;
        postalCode: string;
        isDefault: boolean;
    }>;
}
