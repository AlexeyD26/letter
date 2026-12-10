export async function withStorageLock<T>(key: string, write: () => T) {
  return navigator.locks ? navigator.locks.request(key, write) : write()
}
