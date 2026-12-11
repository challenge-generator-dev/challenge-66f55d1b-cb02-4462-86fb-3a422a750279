// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RandomUuidSource } from "../../application/ports/RandomUuidSource";
import { OrderIdGenerationError } from "../../domain/errors/OrderIdGenerationError";

export class CryptoRandomUuidSource implements RandomUuidSource {
    async generate(): Promise<string> {
      throw new Error('TODO(reto): generate');
    }
}