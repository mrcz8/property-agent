import type { PropertyAgent, CreatePropertyAgentDto, UpdatePropertyAgentDto, ApiResponse } from '../types'

const API_BASE = '/api/property-agents'

export const getAllAgents = async (): Promise<ApiResponse<PropertyAgent[]>> => {
    const response = await fetch(API_BASE)
    return response.json()
}

export const getAgentById = async (id: string): Promise<ApiResponse<PropertyAgent>> => {
    const response = await fetch(`${API_BASE}/${id}`)
    return response.json()
}

export const createAgent = async (data: CreatePropertyAgentDto): Promise<ApiResponse<PropertyAgent>> => {
    const response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    return response.json()
}

export const updateAgent = async (id: string, data: UpdatePropertyAgentDto): Promise<ApiResponse<PropertyAgent>> => {
    const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    return response.json()
}

export const deleteAgent = async (id: string): Promise<ApiResponse<null>> => {
    const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE'
    })
    return response.json()
}
