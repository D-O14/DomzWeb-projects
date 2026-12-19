/* IndexedDB */

export function getStore(db, storeName, mode) {
    const transaction = db.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    return { transaction, store };
}

/* LocalStorage */

export function save(storeName, data) {
    localStorage.setItem(storeName,
        JSON.stringify(data instanceof Set ? [...data] : data))
};

export function read(storeName, placeholder = []) {
    const data = JSON.parse(localStorage.getItem(storeName));
    
    if (data === null) return placeholder;
    if (placeholder instanceof Set) return new Set(data);

    return data;
};