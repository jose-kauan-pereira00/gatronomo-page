import OrderDataAcess from '../dataAccess/orders.js';
import { ok, serverError } from '../helpers/httpResponse.js';

export default class OrdersControllers {
    constructor() {
        this.dataAccess = new OrderDataAcess();
    }

    async getOrders() {
        try {
            const plates = await this.dataAccess.getOrders();
            return ok(plates);
        } catch (err) {
            return serverError(err);
        }
    }

    async getAvailableOrders() {
        try {
            const plates = await this.dataAccess.getAvalibleOrders();
            return ok(plates);
        } catch (err) {
            return serverError(err);
        }
    }

    async deleteOrder(plateId) {
        try {
            const result = await this.dataAccess.deleteOrder(plateId);
            return ok(result);
        } catch (err) {
            return serverError(err);
        }
    }

    async addOrder(plateData) {
        try {
            const result = await this.dataAccess.addOrder(plateData);
            return ok(result);
        } catch (err) {
            return serverError(err);
        }
    }

    async updateOrder(plateId, plateData) {
        try {
            const result = await this.dataAccess.updateOrder(
                plateId,
                plateData,
            );
            return ok(result);
        } catch (err) {
            return serverError(err);
        }
    }
}
