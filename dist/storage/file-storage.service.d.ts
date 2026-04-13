export declare class FileStorageService {
    private dataDir;
    private filePath;
    readAll<T>(collection: string): T[];
    writeAll<T>(collection: string, items: T[]): void;
    findById<T extends {
        id: string;
    }>(collection: string, id: string): T | undefined;
    create<T>(collection: string, item: T): T;
    update<T extends {
        id: string;
    }>(collection: string, id: string, changes: Partial<T>): T | undefined;
    softDelete<T extends {
        id: string;
        deletedAt: string | null;
    }>(collection: string, id: string): T | undefined;
}
