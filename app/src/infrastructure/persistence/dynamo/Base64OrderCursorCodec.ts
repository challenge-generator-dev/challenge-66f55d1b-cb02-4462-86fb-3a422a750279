import { CursorCodec, CursorPayload } from "../../../application/ports/CursorCodec";
import { InvalidOrderCursorError } from "../../../domain/errors/InvalidOrderCursorError";

/**
 * Codifica y decodifica cursores opacos de paginación en base64.
 * El cursor es opaco para el cliente: solo el planificador decide si el filtro coincide.
 */
export class Base64OrderCursorCodec implements CursorCodec {
    encode(payload: CursorPayload): string {
        try {
            const jsonString = JSON.stringify(payload);
            return Buffer.from(jsonString, "utf-8").toString("base64");
        } catch (error) {
            throw new InvalidOrderCursorError("No se pudo codificar el cursor de paginación");
        }
    }

    decode(encoded: string): CursorPayload {
        if (typeof encoded !== "string" || encoded.length === 0) {
            throw new InvalidOrderCursorError("El cursor de paginación está vacío");
        }

        let parsed: unknown;
        try {
            const jsonString = Buffer.from(encoded, "base64").toString("utf-8");
            parsed = JSON.parse(jsonString);
        } catch (error) {
            throw new InvalidOrderCursorError("El cursor de paginación está corrupto");
        }

        if (!this.isCursorPayload(parsed)) {
            throw new InvalidOrderCursorError("El cursor de paginación tiene una estructura inválida");
        }

        return {
            exclusiveStartKey: parsed.exclusiveStartKey,
            filterHash: parsed.filterHash,
        };
    }

    computeFilterHash(statusFilter?: string): string {
        return statusFilter ? `status:${statusFilter}` : "all";
    }

    private isCursorPayload(value: unknown): value is CursorPayload {
        if (typeof value !== "object" || value === null || Array.isArray(value)) {
            return false;
        }
        const candidate = value as Record<string, unknown>;
        const startKey = candidate.exclusiveStartKey;
        const hasValidKey = typeof startKey === "object" && startKey !== null && !Array.isArray(startKey);
        const hasValidHash = typeof candidate.filterHash === "string";
        return hasValidKey && hasValidHash;
    }
}