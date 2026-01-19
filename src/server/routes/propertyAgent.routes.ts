import { Router } from 'express';
import {
    getAllPropertyAgents,
    getPropertyAgentById,
    createPropertyAgent,
    updatePropertyAgent,
    deletePropertyAgent
} from '../controllers/propertyAgent.controller.js';

const router = Router();

router.get('/', getAllPropertyAgents);

router.get('/:id', getPropertyAgentById);

router.post('/', createPropertyAgent);

router.put('/:id', updatePropertyAgent);

router.delete('/:id', deletePropertyAgent);

export default router;
