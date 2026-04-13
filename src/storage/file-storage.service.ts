import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FileStorageService {
  private dataDir = path.join(process.cwd(), 'data');

  private filePath(collection: string): string {
    return path.join(this.dataDir, `${collection}.json`);
  }

  readAll<T>(collection: string): T[] {
    const file = this.filePath(collection);
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, '[]', 'utf-8');
      return [];
    }
    const raw = fs.readFileSync(file, 'utf-8');
    return JSON.parse(raw) as T[];
  }

  writeAll<T>(collection: string, items: T[]): void {
    const file = this.filePath(collection);
    fs.writeFileSync(file, JSON.stringify(items, null, 2), 'utf-8');
  }

  findById<T extends { id: string }>(collection: string, id: string): T | undefined {
    const items = this.readAll<T>(collection);
    return items.find((item) => item.id === id);
  }

  create<T>(collection: string, item: T): T {
    const items = this.readAll<T>(collection);
    items.push(item);
    this.writeAll(collection, items);
    return item;
  }

  update<T extends { id: string }>(collection: string, id: string, changes: Partial<T>): T | undefined {
    const items = this.readAll<T>(collection);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return undefined;
    items[index] = { ...items[index], ...changes };
    this.writeAll(collection, items);
    return items[index];
  }

  softDelete<T extends { id: string; deletedAt: string | null }>(
    collection: string,
    id: string,
  ): T | undefined {
    return this.update<T>(collection, id, {
      deletedAt: new Date().toISOString(),
    } as Partial<T>);
  }
}
