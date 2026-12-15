import { describe, expect, it } from 'vitest';
import connector from '../src/index.js';

describe('sample connector', () => {
  it('exports a valid ImRabo connector manifest', () => {
    expect(connector.manifest.id).toBe('com.imrabo.sample.status');
    expect(connector.manifest.provider.id).toBe('example-status');
    expect(connector.manifest.operations).toContain('status.get');
  });

  it('exposes the operation declared by its manifest', () => {
    expect(connector.lifecycle.getOperations().map((operation) => operation.id)).toEqual([
      'status.get',
    ]);
  });

  it('declares host-mediated API-key authentication', () => {
    expect(connector.manifest.authentication.methods).toContain('api-key');
    expect(connector.lifecycle.connect).toBeTypeOf('function');
  });
});
