import { describe, expect, it } from 'vitest';

import { EthereumProviderError, JsonRpcError } from './classes.js';

describe('JsonRpcError', () => {
  it('throws if the code is not an integer', () => {
    expect(() => new JsonRpcError(1.5, 'foo')).toThrow(
      '"code" must be an integer.',
    );
  });

  it('throws if the message is empty', () => {
    expect(() => new JsonRpcError(-32000, '')).toThrow(
      '"message" must be a non-empty string.',
    );
  });

  it('does not define `data` when no data is passed', () => {
    const error = new JsonRpcError(-32000, 'foo');

    expect(Object.hasOwn(error, 'data')).toBe(false);
    expect(error.serialize()).not.toHaveProperty('data');
  });

  it('sets `cause` from the data', () => {
    const cause = new Error('bar');
    const error = new JsonRpcError(-32000, 'foo', { cause });

    expect(error.cause).toBe(cause);
  });

  describe('toString', () => {
    it('returns the serialized error as a string', () => {
      const error = new JsonRpcError(-32000, 'foo', { bar: 'baz' });

      expect(JSON.parse(error.toString())).toStrictEqual(error.serialize());
    });

    it('omits circular references', () => {
      const data: Record<string, unknown> = { foo: 'bar' };
      data.self = data;
      const error = new JsonRpcError(-32000, 'foo', data);

      expect(JSON.parse(error.toString())).toHaveProperty('data', {
        foo: 'bar',
        cause: null,
      });
    });
  });
});

describe('EthereumProviderError', () => {
  it.each([999, 5000, 1000.5])('throws if the code is %s', (code) => {
    expect(() => new EthereumProviderError(code, 'foo')).toThrow(
      '"code" must be an integer such that: 1000 <= code <= 4999',
    );
  });

  it.each([1000, 4999])('accepts the code %s', (code) => {
    expect(new EthereumProviderError(code, 'foo').code).toBe(code);
  });
});
