const TABLE: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
export function arrayBufferToBase64(buffer: ArrayBuffer): string {
    const bytes = new Uint8Array(buffer);
    let output = '';
    let index = 0;
    while (index < bytes.length) {
        const b1 = bytes[index++];
        const b2 = index < bytes.length ? bytes[index++] : Number.NaN;
        const b3 = index < bytes.length ? bytes[index++] : Number.NaN;
        output += TABLE.charAt(b1 >> 2);
        if (Number.isNaN(b2)) {
            output += TABLE.charAt((b1 & 0x03) << 4);
            output += '==';
        }
        else if (Number.isNaN(b3)) {
            output += TABLE.charAt(((b1 & 0x03) << 4) | (b2 >> 4));
            output += TABLE.charAt((b2 & 0x0F) << 2);
            output += '=';
        }
        else {
            output += TABLE.charAt(((b1 & 0x03) << 4) | (b2 >> 4));
            output += TABLE.charAt(((b2 & 0x0F) << 2) | (b3 >> 6));
            output += TABLE.charAt(b3 & 0x3F);
        }
    }
    return output;
}
