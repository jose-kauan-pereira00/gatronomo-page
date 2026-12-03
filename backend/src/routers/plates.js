import express from 'express';
import PlatesControllers from '../controllers/plates.js';

const platesRouter = express.Router();
const platesControllers = new PlatesControllers();

platesRouter.get('/', async (req, res) => {
    const { success, statusCode, body } = await platesControllers.getPlates();

    res.status(statusCode).send({ success, statusCode, body });
});

platesRouter.delete('/:id', async (req, res) => {
    const { success, statusCode, body } = await platesControllers.deleteUser(
        req.params.id,
    );

    res.status(statusCode).send({ success, statusCode, body });
});

platesRouter.put('/:id', async (req, res) => {
    const { success, statusCode, body } = await platesControllers.updateUser(
        req.params.id,
        req.body,
    );

    res.status(statusCode).send({ success, statusCode, body });
});

export default platesRouter;
