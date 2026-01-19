import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../storage/inMemoryDb.js';
import {
    PropertyAgent,
    CreatePropertyAgentDto,
    UpdatePropertyAgentDto,
    ApiResponse
} from '../types/index.js';

const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const isValidMobileNumber = (mobile: string): boolean => {
    const mobileRegex = /^[\d\s\-+()]{7,20}$/;
    return mobileRegex.test(mobile);
};

const validateCreateDto = (dto: CreatePropertyAgentDto): string[] => {
    const errors: string[] = [];

    if (!dto.firstName || dto.firstName.trim().length === 0) {
        errors.push('firstName is required');
    }
    if (!dto.lastName || dto.lastName.trim().length === 0) {
        errors.push('lastName is required');
    }
    if (!dto.email || dto.email.trim().length === 0) {
        errors.push('email is required');
    } else if (!isValidEmail(dto.email)) {
        errors.push('email format is invalid');
    }
    if (!dto.mobileNumber || dto.mobileNumber.trim().length === 0) {
        errors.push('mobileNumber is required');
    } else if (!isValidMobileNumber(dto.mobileNumber)) {
        errors.push('mobileNumber format is invalid');
    }

    return errors;
};

const validateUpdateDto = (dto: UpdatePropertyAgentDto): string[] => {
    const errors: string[] = [];

    if (dto.firstName !== undefined && dto.firstName.trim().length === 0) {
        errors.push('firstName cannot be empty');
    }
    if (dto.lastName !== undefined && dto.lastName.trim().length === 0) {
        errors.push('lastName cannot be empty');
    }
    if (dto.email !== undefined) {
        if (dto.email.trim().length === 0) {
            errors.push('email cannot be empty');
        } else if (!isValidEmail(dto.email)) {
            errors.push('email format is invalid');
        }
    }
    if (dto.mobileNumber !== undefined) {
        if (dto.mobileNumber.trim().length === 0) {
            errors.push('mobileNumber cannot be empty');
        } else if (!isValidMobileNumber(dto.mobileNumber)) {
            errors.push('mobileNumber format is invalid');
        }
    }

    return errors;
};

export const getAllPropertyAgents = (req: Request, res: Response): void => {
    const agents = db.getAllPropertyAgents();
    const response: ApiResponse<PropertyAgent[]> = {
        success: true,
        data: agents
    };
    res.json(response);
};

export const getPropertyAgentById = (req: Request, res: Response): void => {
    const { id } = req.params;
    const agent = db.getPropertyAgentById(id);

    if (!agent) {
        const response: ApiResponse<null> = {
            success: false,
            message: `Property agent with id '${id}' not found`
        };
        res.status(404).json(response);
        return;
    }

    const response: ApiResponse<PropertyAgent> = {
        success: true,
        data: agent
    };
    res.json(response);
};

export const createPropertyAgent = (req: Request, res: Response): void => {
    const dto: CreatePropertyAgentDto = req.body;

    const errors = validateCreateDto(dto);
    if (errors.length > 0) {
        const response: ApiResponse<null> = {
            success: false,
            message: 'Validation failed',
            errors
        };
        res.status(400).json(response);
        return;
    }

    if (db.emailExists(dto.email)) {
        const response: ApiResponse<null> = {
            success: false,
            message: 'A property agent with this email already exists'
        };
        res.status(409).json(response);
        return;
    }

    const now = new Date();
    const newAgent: PropertyAgent = {
        id: uuidv4(),
        firstName: dto.firstName.trim(),
        lastName: dto.lastName.trim(),
        email: dto.email.trim().toLowerCase(),
        mobileNumber: dto.mobileNumber.trim(),
        createdAt: now,
        updatedAt: now
    };

    const created = db.createPropertyAgent(newAgent);

    const response: ApiResponse<PropertyAgent> = {
        success: true,
        data: created,
        message: 'Property agent created successfully'
    };
    res.status(201).json(response);
};

export const updatePropertyAgent = (req: Request, res: Response): void => {
    const { id } = req.params;
    const dto: UpdatePropertyAgentDto = req.body;

    const existingAgent = db.getPropertyAgentById(id);
    if (!existingAgent) {
        const response: ApiResponse<null> = {
            success: false,
            message: `Property agent with id '${id}' not found`
        };
        res.status(404).json(response);
        return;
    }

    const errors = validateUpdateDto(dto);
    if (errors.length > 0) {
        const response: ApiResponse<null> = {
            success: false,
            message: 'Validation failed',
            errors
        };
        res.status(400).json(response);
        return;
    }

    if (dto.email && db.emailExists(dto.email, id)) {
        const response: ApiResponse<null> = {
            success: false,
            message: 'A property agent with this email already exists'
        };
        res.status(409).json(response);
        return;
    }

    const updatedAgent: PropertyAgent = {
        ...existingAgent,
        firstName: dto.firstName?.trim() ?? existingAgent.firstName,
        lastName: dto.lastName?.trim() ?? existingAgent.lastName,
        email: dto.email?.trim().toLowerCase() ?? existingAgent.email,
        mobileNumber: dto.mobileNumber?.trim() ?? existingAgent.mobileNumber,
        updatedAt: new Date()
    };

    const updated = db.updatePropertyAgent(id, updatedAgent);

    const response: ApiResponse<PropertyAgent> = {
        success: true,
        data: updated!,
        message: 'Property agent updated successfully'
    };
    res.json(response);
};

export const deletePropertyAgent = (req: Request, res: Response): void => {
    const { id } = req.params;

    const existingAgent = db.getPropertyAgentById(id);
    if (!existingAgent) {
        const response: ApiResponse<null> = {
            success: false,
            message: `Property agent with id '${id}' not found`
        };
        res.status(404).json(response);
        return;
    }

    db.deletePropertyAgent(id);

    const response: ApiResponse<null> = {
        success: true,
        message: 'Property agent deleted successfully'
    };
    res.json(response);
};
