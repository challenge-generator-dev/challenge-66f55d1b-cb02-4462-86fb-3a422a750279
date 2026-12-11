/**
 * Puerto para codificar y decodificar cursores opacos usados en paginación.
 * Los cursores incluyen información sobre el filtro y el orden de la consulta.
 */
export interface CursorCodec {
    /**
     * Codifica un payload de cursor a una cadena opaca.
     * @param payload Payload del cursor (ej: ExclusiveStartKey y filtro).
     * @returns Cursor codificado como string.
     */
    encode(payload: CursorPayload): string;

    /**
     * Decodifica un cursor opaco a su payload original.
     * @param cursor Cursor codificado.
     * @returns Payload del cursor.
     * @throws {InvalidOrderCursorError} Si el cursor es inválido o corrupto.
     */
    decode(cursor: string): CursorPayload;
}

/**
 * Payload de un cursor, usado para paginación en DynamoDB.
 */
export interface CursorPayload {
    readonly exclusiveStartKey: Record<string, any>;
    readonly filterHash: string;
}