export class Collection<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

remove(predicate: (item: T) => boolean): boolean {
    const initialLength = this.items.length;

    this.items = this.items.filter(item => !predicate(item));

    return this.items.length < initialLength;
}

    getAll(): T[] {
        return this.items;
    }
}