export interface PropertyAgent {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreatePropertyAgentDto {
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
}

export interface UpdatePropertyAgentDto {
    firstName?: string;
    lastName?: string;
    email?: string;
    mobileNumber?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    errors?: string[];
}

export enum NoteType {
    MAINTENANCE = 'MAINTENANCE',
    PEST_CONTROL = 'PEST_CONTROL',
    REMINDER = 'REMINDER',
    OTHER = 'OTHER'
}

export interface Property {
    id: string;
    agentId: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    rentAmount: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface Tenant {
    id: string;
    propertyId: string;
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    familyName: string;
    isPrimary: boolean;
    leaseStartDate: Date;
    leaseEndDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface Note {
    id: string;
    agentId: string;
    propertyId?: string;
    title: string;
    description?: string;
    noteType: NoteType;
    dueDate?: Date;
    isCompleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
