import ejemplo from './ejemplo.routes.js';
import { Router } from 'express';
const routesIndx = Router();

routesIndx.use('/ejemplo', ejemplo);

export default routesIndx;