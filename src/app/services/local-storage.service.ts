import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  save(key: string, value: any): void {
    if (!this.isBrowser()) return;
    localStorage.setItem(key, JSON.stringify(value));
  }

  get(key: string): any {
    if (!this.isBrowser()) return null;
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }

  clear(key: string): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem(key);
  }
}
