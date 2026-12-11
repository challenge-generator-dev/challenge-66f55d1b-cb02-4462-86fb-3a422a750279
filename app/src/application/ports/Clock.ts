/**
 * Puerto para obtener timestamps en formato ISO-8601 UTC.
 * Permite inyectar implementaciones que simulen tiempos fijos para pruebas.
 */
export interface Clock {
    /**
     * Obtiene el timestamp actual en formato ISO-8601 UTC.
     * @returns Promise que resuelve con el timestamp.
     */
    now(): Promise<string>;
}