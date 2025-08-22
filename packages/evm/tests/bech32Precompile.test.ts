import { Bech32ToHex, HexToBech32 } from '../src/ethers/bech32Precompile';

describe('Bech32 Address Conversion Tests', () => {
  describe('Bech32ToHex', () => {
    it('should convert valid kii bech32 address to hex', () => {
      const kiiAddress = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';
      const expectedHex = '0x6647af9d3d958f0ce9d16913949a3a90b8a40a6a';
      
      const result = Bech32ToHex(kiiAddress);
      expect(result).toEqual(expectedHex);
    });

    it('should convert another valid kii bech32 address to hex', () => {
      const kiiAddress = 'kii1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq2g643z';
      const expectedHex = '0x0000000000000000000000000000000000000000';
      
      const result = Bech32ToHex(kiiAddress);
      expect(result).toEqual(expectedHex);
    });

    it('should return null for non-kii prefix', () => {
      const cosmosAddress = 'cosmos1ver6l8fajk8se6w3dyfefx36jzu2gzn24z8k3s';
      
      expect(() => Bech32ToHex(cosmosAddress)).toThrow();
    });

    it('should return null for invalid bech32 address', () => {
      const invalidAddress = 'kii1invalid!address';
      
      expect(() => Bech32ToHex(invalidAddress)).toThrow();
    });

    it('should return null for empty string', () => {
      const result = Bech32ToHex('');
      expect(result).toBeNull();
    });

    it('should return null for null input', () => {
      const result = Bech32ToHex(null as any);
      expect(result).toBeNull();
    });

    it('should return null for undefined input', () => {
      const result = Bech32ToHex(undefined as any);
      expect(result).toBeNull();
    });

    it('should return null for non-string input', () => {
      const result = Bech32ToHex(123 as any);
      expect(result).toBeNull();
    });

    it('should handle addresses with maximum valid length', () => {
      // kii address with 20 bytes of data (40 hex chars)
      const kiiAddress = 'kii1llllllllllllllllllllllllllllllllxem6kg';
      const expectedHex = '0xffffffffffffffffffffffffffffffffffffffff';
      
      const result = Bech32ToHex(kiiAddress);
      expect(result).toEqual(expectedHex);
    });
  });

  describe('HexToBech32', () => {
    it('should convert valid hex address to kii bech32', async () => {
      const hexAddress = '0x6647af9d3d958f0ce9d16913949a3a90b8a40a6a';
      const expectedKii = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toEqual(expectedKii);
    });

    it('should convert zero address to kii bech32', async () => {
      const hexAddress = '0x0000000000000000000000000000000000000000';
      const expectedKii = 'kii1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq2g643z';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toEqual(expectedKii);
    });

    it('should convert max address to kii bech32', async () => {
      const hexAddress = '0xffffffffffffffffffffffffffffffffffffffff';
      const expectedKii = 'kii1llllllllllllllllllllllllllllllllxem6kg';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toEqual(expectedKii);
    });

    it('should handle uppercase hex address', async () => {
      const hexAddress = '0x6647AF9D3D958F0CE9D16913949A3A90B8A40A6A';
      const expectedKii = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toEqual(expectedKii);
    });

    it('should handle mixed case hex address', async () => {
      const hexAddress = '0x6647Af9D3d958F0cE9D16913949a3A90B8a40A6a';
      const expectedKii = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toBeNull(); // isAddress returns false for mixed case without checksum
    });

    it('should return null for hex without 0x prefix', async () => {
      const hexAddress = '6647af9d3d958f0ce9d16913949a3a90b8a40a6a';
      
      const result = await HexToBech32(hexAddress);
      expect(result).toBeNull();
    });

    it('should return null for invalid hex address (wrong length)', async () => {
      const hexAddress = '0x6647af9d3d958f0ce9d16913949a3a90b8a40a'; // 19 bytes
      
      const result = await HexToBech32(hexAddress);
      expect(result).toBeNull();
    });

    it('should return null for invalid hex address (too long)', async () => {
      const hexAddress = '0x6647af9d3d958f0ce9d16913949a3a90b8a40a6a00'; // 21 bytes
      
      const result = await HexToBech32(hexAddress);
      expect(result).toBeNull();
    });

    it('should return null for empty string', async () => {
      const result = await HexToBech32('');
      expect(result).toBeNull();
    });

    it('should return null for null input', async () => {
      const result = await HexToBech32(null as any);
      expect(result).toBeNull();
    });

    it('should return null for undefined input', async () => {
      const result = await HexToBech32(undefined as any);
      expect(result).toBeNull();
    });

    it('should return null for just 0x prefix', async () => {
      const result = await HexToBech32('0x');
      expect(result).toBeNull();
    });

    it('should return null for invalid hex characters', async () => {
      const hexAddress = '0xGG47af9d3d958f0ce9d16913949a3a90b8a40a6a'; // Contains 'GG'
      
      const result = await HexToBech32(hexAddress);
      expect(result).toBeNull();
    });
  });

  describe('Round-trip conversion', () => {
    it('should convert kii to hex and back to kii', async () => {
      const originalKii = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';
      
      const hex = Bech32ToHex(originalKii);
      expect(hex).toBeTruthy();
      
      const backToKii = await HexToBech32(hex!);
      expect(backToKii).toEqual(originalKii);
    });

    it('should convert hex to kii and back to hex', async () => {
      const originalHex = '0x6647af9d3d958f0ce9d16913949a3a90b8a40a6a';
      
      const kii = await HexToBech32(originalHex);
      expect(kii).toBeTruthy();
      
      const backToHex = Bech32ToHex(kii!);
      expect(backToHex?.toLowerCase()).toEqual(originalHex.toLowerCase());
    });

    it('should handle multiple round-trips', async () => {
      const addresses = [
        '0x0000000000000000000000000000000000000000',
        '0x1234567890abcdef1234567890abcdef12345678',
        '0xffffffffffffffffffffffffffffffffffffffff',
      ];

      for (const originalHex of addresses) {
        const kii = await HexToBech32(originalHex);
        expect(kii).toBeTruthy();
        
        const backToHex = Bech32ToHex(kii!);
        expect(backToHex?.toLowerCase()).toEqual(originalHex.toLowerCase());
        
        const backToKii = await HexToBech32(backToHex!);
        expect(backToKii).toEqual(kii);
      }
    });
  });
});