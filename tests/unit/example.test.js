/**
 * Example Unit Test
 * Tests demonstrate testing patterns and best practices
 */

describe('Example Unit Tests', () => {
  describe('Basic Assertions', () => {
    it('should equal expected value', () => {
      expect(1 + 1).toBe(2);
    });

    it('should be truthy', () => {
      expect(true).toBeTruthy();
    });

    it('should match string', () => {
      expect('hello world').toMatch(/world/);
    });
  });

  describe('Array Tests', () => {
    it('should contain item in array', () => {
      const array = [1, 2, 3];
      expect(array).toContain(2);
    });

    it('should have correct length', () => {
      const array = [1, 2, 3];
      expect(array).toHaveLength(3);
    });
  });

  describe('Object Tests', () => {
    it('should have property', () => {
      const obj = { name: 'test', value: 123 };
      expect(obj).toHaveProperty('name');
      expect(obj).toHaveProperty('value', 123);
    });

    it('should match object structure', () => {
      const obj = { name: 'test', age: 30 };
      expect(obj).toEqual({
        name: 'test',
        age: 30,
      });
    });
  });

  describe('Exception Tests', () => {
    it('should throw error', () => {
      const throwError = () => {
        throw new Error('Test error');
      };
      expect(throwError).toThrow('Test error');
    });

    it('should not throw error', () => {
      const noError = () => {
        return true;
      };
      expect(noError).not.toThrow();
    });
  });
});
