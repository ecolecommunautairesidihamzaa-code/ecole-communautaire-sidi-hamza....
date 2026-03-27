// IndexedDB Storage Manager - Unlimited ~100MB+ for videos/images/emails
class SchoolDB {
  constructor() {
    this.dbName = 'SchoolData';
    this.version = 1;
    this.db = null;
    this.init();
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };
request.onupgradeneeded = (e) => {
        this.db = e.target.result;
        if (!this.db.objectStoreNames.contains('videos')) {
          this.db.createObjectStore('videos', { keyPath: 'id', autoIncrement: true });
        }
        if (!this.db.objectStoreNames.contains('photos')) {
          this.db.createObjectStore('photos', { keyPath: 'id', autoIncrement: true });
        }
        if (!this.db.objectStoreNames.contains('messages')) {
          this.db.createObjectStore('messages', { keyPath: 'id', autoIncrement: true });
        }
        if (!this.db.objectStoreNames.contains('photoInteractions')) {
          this.db.createObjectStore('photoInteractions', { keyPath: 'photoId' });
        }
        if (!this.db.objectStoreNames.contains('videoInteractions')) {
          this.db.createObjectStore('videoInteractions', { keyPath: 'videoId' });
        }
      };
    });
  }

  async get(store, key) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readonly');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getAll(store) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readonly');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async add(store, data) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.add(data);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async delete(store, id) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async update(store, data) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.put(data);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async clear(store) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

  async updateInteraction(store, data) {
    return new Promise((resolve, reject) => {
      if (!this.db) return reject('DB not ready');
      const transaction = this.db.transaction([store], 'readwrite');
      const objectStore = transaction.objectStore(store);
      const request = objectStore.put(data);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

// Global instance
window.schoolDB = new SchoolDB();

