import {
  defineConnector,
  defineOperation,
  type ConnectorContext,
} from '@imrabo/connector-sdk';

const STATUS_ENDPOINT = 'https://api.example.com/v1/status';

const statusOperation = defineOperation({
  id: 'status.get',
  name: 'Get provider status',
  description: 'Fetches the provider status through the host-managed HTTP client.',
  inputSchema: {
    type: 'object',
    properties: {},
    additionalProperties: false,
  },
  permissions: ['status.read'],
  async execute(_input, context) {
    context.logger.info('Requesting provider status', {
      accountId: context.account.id,
    });
    return context.http.request<{ status: string; checkedAt: string }>({
      method: 'GET',
      url: STATUS_ENDPOINT,
      accountId: context.account.id,
      ...(context.signal ? { signal: context.signal } : {}),
    });
  },
});

export const connector = defineConnector({
  manifest: {
    manifestVersion: 1,
    id: 'com.imrabo.sample.status',
    name: 'Sample Status Connector',
    version: '0.1.0',
    description: 'A starter connector demonstrating host-mediated credentials and HTTP.',
    provider: {
      id: 'example-status',
      name: 'Example Status Provider',
      website: 'https://example.com',
    },
    authentication: { methods: ['api-key'] },
    capabilities: ['status.read'],
    operations: ['status.get'],
    permissions: ['status.read', 'network:https://api.example.com'],
  },
  lifecycle: {
    async initialize(context: ConnectorContext) {
      context.logger.info('Sample connector initialized');
    },
    async connect(context: ConnectorContext) {
      return context.auth.requestCredential({
        providerId: 'example-status',
        method: 'api-key',
        label: 'Example Status API key',
      });
    },
    async disconnect(accountId: string, context: ConnectorContext) {
      context.logger.info('Sample connector disconnected', { accountId });
    },
    getOperations() {
      return [statusOperation];
    },
    async dispose() {
      // Release connector-owned resources here when a real provider requires them.
    },
  },
});

export default connector;
