export const signaturePatterns = [
  'modbus_write_multiple',
  'unauthorized_dnp3',
  'opcua_browse_flood'
];

export function matchesSignature(event: string) {
  return signaturePatterns.some((pattern) => event.includes(pattern));
}
