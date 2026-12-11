import { OrderItemInput } from "./OrderItemInput";
import { ValidationError } from "../errors/ValidationError";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Datos de entrada para crear una orden. Valida el identificador opcional
 * y la lista de ítems antes de que el caso de uso intente persistir nada.
 */
export class OrderInput {
    readonly orderId?: string;
    readonly items: OrderItemInput[];

    constructor(orderId: string | undefined, items: OrderItemInput[]) {
        if (orderId !== undefined && !UUID_PATTERN.test(orderId)) {
            throw new ValidationError("Invalid orderId");
        }
        if (!Array.isArray(items) || items.length === 0) {
            throw new ValidationError("Invalid items");
        }
        if (items.some((item) => !(item instanceof OrderItemInput))) {
            throw new ValidationError("Invalid items");
        }

        this.orderId = orderId;
        this.items = items;
    }
}