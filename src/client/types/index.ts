export interface PropertyAgent {
    id: string
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    createdAt: string
    updatedAt: string
}

export interface CreatePropertyAgentDto {
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
}

export interface UpdatePropertyAgentDto {
    firstName?: string
    lastName?: string
    email?: string
    mobileNumber?: string
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    message?: string
    errors?: string[]
}
