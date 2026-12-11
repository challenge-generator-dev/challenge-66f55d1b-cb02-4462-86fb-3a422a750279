/**
 * Puerto para la generación de UUIDs aleatorios.
 * Permite inyectar implementaciones que simulen fallos o generen UUIDs deterministas para pruebas.
 */
export interface RandomUuidSource {
    /**
     * Genera un nuevo UUID aleatorio.
     * @returns Promise que resuelve con el UUID generado.
     * @throws {OrderIdGenerationError} Si la generación falla.
     */
    generate(): Promise<string>;
}