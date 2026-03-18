import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateFlavorProfileDto } from './dto/update-flavor-profile.dto';
import { CreateAddressDto } from './dto/create-address.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getMe(user: {
        id: string;
    }): Promise<{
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
    updateMe(user: {
        id: string;
    }, dto: UpdateUserDto): Promise<{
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
    updateFlavorProfile(user: {
        id: string;
    }, dto: UpdateFlavorProfileDto): Promise<{
        id: string;
        flavorProfile: import("@prisma/client/runtime/library").JsonValue;
    }>;
    getAddresses(user: {
        id: string;
    }): Promise<{
        id: string;
        userId: string;
        country: string;
        street: string;
        city: string;
        state: string;
        postalCode: string;
        isDefault: boolean;
    }[]>;
    addAddress(user: {
        id: string;
    }, dto: CreateAddressDto): Promise<{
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
