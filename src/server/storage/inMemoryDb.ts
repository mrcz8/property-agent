import { PropertyAgent, Property, Tenant, Note } from '../types/index.js';

class InMemoryDatabase {
    private propertyAgents: Map<string, PropertyAgent> = new Map();
    private properties: Map<string, Property> = new Map();
    private tenants: Map<string, Tenant> = new Map();
    private notes: Map<string, Note> = new Map();

    getAllPropertyAgents(): PropertyAgent[] {
        return Array.from(this.propertyAgents.values());
    }

    getPropertyAgentById(id: string): PropertyAgent | undefined {
        return this.propertyAgents.get(id);
    }

    getPropertyAgentByEmail(email: string): PropertyAgent | undefined {
        return Array.from(this.propertyAgents.values()).find(
            agent => agent.email.toLowerCase() === email.toLowerCase()
        );
    }

    createPropertyAgent(agent: PropertyAgent): PropertyAgent {
        this.propertyAgents.set(agent.id, agent);
        return agent;
    }

    updatePropertyAgent(id: string, agent: PropertyAgent): PropertyAgent | undefined {
        if (!this.propertyAgents.has(id)) {
            return undefined;
        }
        this.propertyAgents.set(id, agent);
        return agent;
    }

    deletePropertyAgent(id: string): boolean {
        return this.propertyAgents.delete(id);
    }

    emailExists(email: string, excludeId?: string): boolean {
        const existing = this.getPropertyAgentByEmail(email);
        if (!existing) return false;
        if (excludeId && existing.id === excludeId) return false;
        return true;
    }
}

export const db = new InMemoryDatabase();
