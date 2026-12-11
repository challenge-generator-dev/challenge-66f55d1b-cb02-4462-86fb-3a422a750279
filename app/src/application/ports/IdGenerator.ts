export interface IdGenerator {
    generate(): string;
    isValid(value: string): boolean;
}