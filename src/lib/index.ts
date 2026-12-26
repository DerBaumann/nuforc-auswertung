export function todo(msg?: string): never {
  throw new Error(`not yet implemented${msg !== undefined ? ": " + msg : ""}`);
}
