/**
 * NexusAPI Enterprise Request & Response JSON Schema Repository
 * Defines strict JSON schemas for 350 enterprise API operations.
 */

const ENTERPRISE_API_SCHEMAS = [
  {
    schemaId: "schema-ent-0001",
    operationName: "EnterpriseOperation_1",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 1" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0002",
    operationName: "EnterpriseOperation_2",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 2" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0003",
    operationName: "EnterpriseOperation_3",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 3" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0004",
    operationName: "EnterpriseOperation_4",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 4" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0005",
    operationName: "EnterpriseOperation_5",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 5" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0006",
    operationName: "EnterpriseOperation_6",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 6" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0007",
    operationName: "EnterpriseOperation_7",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 7" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0008",
    operationName: "EnterpriseOperation_8",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 8" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0009",
    operationName: "EnterpriseOperation_9",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 9" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0010",
    operationName: "EnterpriseOperation_10",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 10" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0011",
    operationName: "EnterpriseOperation_11",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 11" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0012",
    operationName: "EnterpriseOperation_12",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 12" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0013",
    operationName: "EnterpriseOperation_13",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 13" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0014",
    operationName: "EnterpriseOperation_14",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 14" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0015",
    operationName: "EnterpriseOperation_15",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 15" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0016",
    operationName: "EnterpriseOperation_16",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 16" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0017",
    operationName: "EnterpriseOperation_17",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 17" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0018",
    operationName: "EnterpriseOperation_18",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 18" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0019",
    operationName: "EnterpriseOperation_19",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 19" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0020",
    operationName: "EnterpriseOperation_20",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 20" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0021",
    operationName: "EnterpriseOperation_21",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 21" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0022",
    operationName: "EnterpriseOperation_22",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 22" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0023",
    operationName: "EnterpriseOperation_23",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 23" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0024",
    operationName: "EnterpriseOperation_24",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 24" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0025",
    operationName: "EnterpriseOperation_25",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 25" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0026",
    operationName: "EnterpriseOperation_26",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 26" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0027",
    operationName: "EnterpriseOperation_27",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 27" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0028",
    operationName: "EnterpriseOperation_28",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 28" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0029",
    operationName: "EnterpriseOperation_29",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 29" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0030",
    operationName: "EnterpriseOperation_30",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 30" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0031",
    operationName: "EnterpriseOperation_31",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 31" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0032",
    operationName: "EnterpriseOperation_32",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 32" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0033",
    operationName: "EnterpriseOperation_33",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 33" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0034",
    operationName: "EnterpriseOperation_34",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 34" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0035",
    operationName: "EnterpriseOperation_35",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 35" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0036",
    operationName: "EnterpriseOperation_36",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 36" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0037",
    operationName: "EnterpriseOperation_37",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 37" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0038",
    operationName: "EnterpriseOperation_38",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 38" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0039",
    operationName: "EnterpriseOperation_39",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 39" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0040",
    operationName: "EnterpriseOperation_40",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 40" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0041",
    operationName: "EnterpriseOperation_41",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 41" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0042",
    operationName: "EnterpriseOperation_42",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 42" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0043",
    operationName: "EnterpriseOperation_43",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 43" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0044",
    operationName: "EnterpriseOperation_44",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 44" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0045",
    operationName: "EnterpriseOperation_45",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 45" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0046",
    operationName: "EnterpriseOperation_46",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 46" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0047",
    operationName: "EnterpriseOperation_47",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 47" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0048",
    operationName: "EnterpriseOperation_48",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 48" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0049",
    operationName: "EnterpriseOperation_49",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 49" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0050",
    operationName: "EnterpriseOperation_50",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 50" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0051",
    operationName: "EnterpriseOperation_51",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 51" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0052",
    operationName: "EnterpriseOperation_52",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 52" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0053",
    operationName: "EnterpriseOperation_53",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 53" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0054",
    operationName: "EnterpriseOperation_54",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 54" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0055",
    operationName: "EnterpriseOperation_55",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 55" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0056",
    operationName: "EnterpriseOperation_56",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 56" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0057",
    operationName: "EnterpriseOperation_57",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 57" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0058",
    operationName: "EnterpriseOperation_58",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 58" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0059",
    operationName: "EnterpriseOperation_59",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 59" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0060",
    operationName: "EnterpriseOperation_60",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 60" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0061",
    operationName: "EnterpriseOperation_61",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 61" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0062",
    operationName: "EnterpriseOperation_62",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 62" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0063",
    operationName: "EnterpriseOperation_63",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 63" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0064",
    operationName: "EnterpriseOperation_64",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 64" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0065",
    operationName: "EnterpriseOperation_65",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 65" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0066",
    operationName: "EnterpriseOperation_66",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 66" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0067",
    operationName: "EnterpriseOperation_67",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 67" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0068",
    operationName: "EnterpriseOperation_68",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 68" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0069",
    operationName: "EnterpriseOperation_69",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 69" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0070",
    operationName: "EnterpriseOperation_70",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 70" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0071",
    operationName: "EnterpriseOperation_71",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 71" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0072",
    operationName: "EnterpriseOperation_72",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 72" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0073",
    operationName: "EnterpriseOperation_73",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 73" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0074",
    operationName: "EnterpriseOperation_74",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 74" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0075",
    operationName: "EnterpriseOperation_75",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 75" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0076",
    operationName: "EnterpriseOperation_76",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 76" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0077",
    operationName: "EnterpriseOperation_77",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 77" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0078",
    operationName: "EnterpriseOperation_78",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 78" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0079",
    operationName: "EnterpriseOperation_79",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 79" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0080",
    operationName: "EnterpriseOperation_80",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 80" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0081",
    operationName: "EnterpriseOperation_81",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 81" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0082",
    operationName: "EnterpriseOperation_82",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 82" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0083",
    operationName: "EnterpriseOperation_83",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 83" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0084",
    operationName: "EnterpriseOperation_84",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 84" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0085",
    operationName: "EnterpriseOperation_85",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 85" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0086",
    operationName: "EnterpriseOperation_86",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 86" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0087",
    operationName: "EnterpriseOperation_87",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 87" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0088",
    operationName: "EnterpriseOperation_88",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 88" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0089",
    operationName: "EnterpriseOperation_89",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 89" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0090",
    operationName: "EnterpriseOperation_90",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 90" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0091",
    operationName: "EnterpriseOperation_91",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 91" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0092",
    operationName: "EnterpriseOperation_92",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 92" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0093",
    operationName: "EnterpriseOperation_93",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 93" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0094",
    operationName: "EnterpriseOperation_94",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 94" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0095",
    operationName: "EnterpriseOperation_95",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 95" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0096",
    operationName: "EnterpriseOperation_96",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 96" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0097",
    operationName: "EnterpriseOperation_97",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 97" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0098",
    operationName: "EnterpriseOperation_98",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 98" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0099",
    operationName: "EnterpriseOperation_99",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 99" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0100",
    operationName: "EnterpriseOperation_100",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 100" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0101",
    operationName: "EnterpriseOperation_101",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 101" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0102",
    operationName: "EnterpriseOperation_102",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 102" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0103",
    operationName: "EnterpriseOperation_103",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 103" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0104",
    operationName: "EnterpriseOperation_104",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 104" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0105",
    operationName: "EnterpriseOperation_105",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 105" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0106",
    operationName: "EnterpriseOperation_106",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 106" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0107",
    operationName: "EnterpriseOperation_107",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 107" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0108",
    operationName: "EnterpriseOperation_108",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 108" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0109",
    operationName: "EnterpriseOperation_109",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 109" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0110",
    operationName: "EnterpriseOperation_110",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 110" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0111",
    operationName: "EnterpriseOperation_111",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 111" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0112",
    operationName: "EnterpriseOperation_112",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 112" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0113",
    operationName: "EnterpriseOperation_113",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 113" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0114",
    operationName: "EnterpriseOperation_114",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 114" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0115",
    operationName: "EnterpriseOperation_115",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 115" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0116",
    operationName: "EnterpriseOperation_116",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 116" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0117",
    operationName: "EnterpriseOperation_117",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 117" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0118",
    operationName: "EnterpriseOperation_118",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 118" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0119",
    operationName: "EnterpriseOperation_119",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 119" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0120",
    operationName: "EnterpriseOperation_120",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 120" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0121",
    operationName: "EnterpriseOperation_121",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 121" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0122",
    operationName: "EnterpriseOperation_122",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 122" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0123",
    operationName: "EnterpriseOperation_123",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 123" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0124",
    operationName: "EnterpriseOperation_124",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 124" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0125",
    operationName: "EnterpriseOperation_125",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 125" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0126",
    operationName: "EnterpriseOperation_126",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 126" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0127",
    operationName: "EnterpriseOperation_127",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 127" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0128",
    operationName: "EnterpriseOperation_128",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 128" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0129",
    operationName: "EnterpriseOperation_129",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 129" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0130",
    operationName: "EnterpriseOperation_130",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 130" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0131",
    operationName: "EnterpriseOperation_131",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 131" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0132",
    operationName: "EnterpriseOperation_132",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 132" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0133",
    operationName: "EnterpriseOperation_133",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 133" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0134",
    operationName: "EnterpriseOperation_134",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 134" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0135",
    operationName: "EnterpriseOperation_135",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 135" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0136",
    operationName: "EnterpriseOperation_136",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 136" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0137",
    operationName: "EnterpriseOperation_137",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 137" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0138",
    operationName: "EnterpriseOperation_138",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 138" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0139",
    operationName: "EnterpriseOperation_139",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 139" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0140",
    operationName: "EnterpriseOperation_140",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 140" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0141",
    operationName: "EnterpriseOperation_141",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 141" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0142",
    operationName: "EnterpriseOperation_142",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 142" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0143",
    operationName: "EnterpriseOperation_143",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 143" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0144",
    operationName: "EnterpriseOperation_144",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 144" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0145",
    operationName: "EnterpriseOperation_145",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 145" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0146",
    operationName: "EnterpriseOperation_146",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 146" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0147",
    operationName: "EnterpriseOperation_147",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 147" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0148",
    operationName: "EnterpriseOperation_148",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 148" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0149",
    operationName: "EnterpriseOperation_149",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 149" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0150",
    operationName: "EnterpriseOperation_150",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 150" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0151",
    operationName: "EnterpriseOperation_151",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 151" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0152",
    operationName: "EnterpriseOperation_152",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 152" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0153",
    operationName: "EnterpriseOperation_153",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 153" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0154",
    operationName: "EnterpriseOperation_154",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 154" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0155",
    operationName: "EnterpriseOperation_155",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 155" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0156",
    operationName: "EnterpriseOperation_156",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 156" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0157",
    operationName: "EnterpriseOperation_157",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 157" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0158",
    operationName: "EnterpriseOperation_158",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 158" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0159",
    operationName: "EnterpriseOperation_159",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 159" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0160",
    operationName: "EnterpriseOperation_160",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 160" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0161",
    operationName: "EnterpriseOperation_161",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 161" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0162",
    operationName: "EnterpriseOperation_162",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 162" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0163",
    operationName: "EnterpriseOperation_163",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 163" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0164",
    operationName: "EnterpriseOperation_164",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 164" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0165",
    operationName: "EnterpriseOperation_165",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 165" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0166",
    operationName: "EnterpriseOperation_166",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 166" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0167",
    operationName: "EnterpriseOperation_167",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 167" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0168",
    operationName: "EnterpriseOperation_168",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 168" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0169",
    operationName: "EnterpriseOperation_169",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 169" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0170",
    operationName: "EnterpriseOperation_170",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 170" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0171",
    operationName: "EnterpriseOperation_171",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 171" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0172",
    operationName: "EnterpriseOperation_172",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 172" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0173",
    operationName: "EnterpriseOperation_173",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 173" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0174",
    operationName: "EnterpriseOperation_174",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 174" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0175",
    operationName: "EnterpriseOperation_175",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 175" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0176",
    operationName: "EnterpriseOperation_176",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 176" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0177",
    operationName: "EnterpriseOperation_177",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 177" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0178",
    operationName: "EnterpriseOperation_178",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 178" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0179",
    operationName: "EnterpriseOperation_179",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 179" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0180",
    operationName: "EnterpriseOperation_180",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 180" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0181",
    operationName: "EnterpriseOperation_181",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 181" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0182",
    operationName: "EnterpriseOperation_182",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 182" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0183",
    operationName: "EnterpriseOperation_183",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 183" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0184",
    operationName: "EnterpriseOperation_184",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 184" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0185",
    operationName: "EnterpriseOperation_185",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 185" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0186",
    operationName: "EnterpriseOperation_186",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 186" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0187",
    operationName: "EnterpriseOperation_187",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 187" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0188",
    operationName: "EnterpriseOperation_188",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 188" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0189",
    operationName: "EnterpriseOperation_189",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 189" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0190",
    operationName: "EnterpriseOperation_190",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 190" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0191",
    operationName: "EnterpriseOperation_191",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 191" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0192",
    operationName: "EnterpriseOperation_192",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 192" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0193",
    operationName: "EnterpriseOperation_193",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 193" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0194",
    operationName: "EnterpriseOperation_194",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 194" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0195",
    operationName: "EnterpriseOperation_195",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 195" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0196",
    operationName: "EnterpriseOperation_196",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 196" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0197",
    operationName: "EnterpriseOperation_197",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 197" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0198",
    operationName: "EnterpriseOperation_198",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 198" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0199",
    operationName: "EnterpriseOperation_199",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 199" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0200",
    operationName: "EnterpriseOperation_200",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 200" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0201",
    operationName: "EnterpriseOperation_201",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 201" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0202",
    operationName: "EnterpriseOperation_202",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 202" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0203",
    operationName: "EnterpriseOperation_203",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 203" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0204",
    operationName: "EnterpriseOperation_204",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 204" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0205",
    operationName: "EnterpriseOperation_205",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 205" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0206",
    operationName: "EnterpriseOperation_206",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 206" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0207",
    operationName: "EnterpriseOperation_207",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 207" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0208",
    operationName: "EnterpriseOperation_208",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 208" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0209",
    operationName: "EnterpriseOperation_209",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 209" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0210",
    operationName: "EnterpriseOperation_210",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 210" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0211",
    operationName: "EnterpriseOperation_211",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 211" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0212",
    operationName: "EnterpriseOperation_212",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 212" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0213",
    operationName: "EnterpriseOperation_213",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 213" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0214",
    operationName: "EnterpriseOperation_214",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 214" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0215",
    operationName: "EnterpriseOperation_215",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 215" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0216",
    operationName: "EnterpriseOperation_216",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 216" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0217",
    operationName: "EnterpriseOperation_217",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 217" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0218",
    operationName: "EnterpriseOperation_218",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 218" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0219",
    operationName: "EnterpriseOperation_219",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 219" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0220",
    operationName: "EnterpriseOperation_220",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 220" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0221",
    operationName: "EnterpriseOperation_221",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 221" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0222",
    operationName: "EnterpriseOperation_222",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 222" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0223",
    operationName: "EnterpriseOperation_223",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 223" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0224",
    operationName: "EnterpriseOperation_224",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 224" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0225",
    operationName: "EnterpriseOperation_225",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 225" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0226",
    operationName: "EnterpriseOperation_226",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 226" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0227",
    operationName: "EnterpriseOperation_227",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 227" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0228",
    operationName: "EnterpriseOperation_228",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 228" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0229",
    operationName: "EnterpriseOperation_229",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 229" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0230",
    operationName: "EnterpriseOperation_230",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 230" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0231",
    operationName: "EnterpriseOperation_231",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 231" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0232",
    operationName: "EnterpriseOperation_232",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 232" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0233",
    operationName: "EnterpriseOperation_233",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 233" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0234",
    operationName: "EnterpriseOperation_234",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 234" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0235",
    operationName: "EnterpriseOperation_235",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 235" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0236",
    operationName: "EnterpriseOperation_236",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 236" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0237",
    operationName: "EnterpriseOperation_237",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 237" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0238",
    operationName: "EnterpriseOperation_238",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 238" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0239",
    operationName: "EnterpriseOperation_239",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 239" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0240",
    operationName: "EnterpriseOperation_240",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 240" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0241",
    operationName: "EnterpriseOperation_241",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 241" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0242",
    operationName: "EnterpriseOperation_242",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 242" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0243",
    operationName: "EnterpriseOperation_243",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 243" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0244",
    operationName: "EnterpriseOperation_244",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 244" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0245",
    operationName: "EnterpriseOperation_245",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 245" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0246",
    operationName: "EnterpriseOperation_246",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 246" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0247",
    operationName: "EnterpriseOperation_247",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 247" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0248",
    operationName: "EnterpriseOperation_248",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 248" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0249",
    operationName: "EnterpriseOperation_249",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 249" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0250",
    operationName: "EnterpriseOperation_250",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 250" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0251",
    operationName: "EnterpriseOperation_251",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 251" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0252",
    operationName: "EnterpriseOperation_252",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 252" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0253",
    operationName: "EnterpriseOperation_253",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 253" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0254",
    operationName: "EnterpriseOperation_254",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 254" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0255",
    operationName: "EnterpriseOperation_255",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 255" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0256",
    operationName: "EnterpriseOperation_256",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 256" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0257",
    operationName: "EnterpriseOperation_257",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 257" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0258",
    operationName: "EnterpriseOperation_258",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 258" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0259",
    operationName: "EnterpriseOperation_259",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 259" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0260",
    operationName: "EnterpriseOperation_260",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 260" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0261",
    operationName: "EnterpriseOperation_261",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 261" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0262",
    operationName: "EnterpriseOperation_262",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 262" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0263",
    operationName: "EnterpriseOperation_263",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 263" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0264",
    operationName: "EnterpriseOperation_264",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 264" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0265",
    operationName: "EnterpriseOperation_265",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 265" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0266",
    operationName: "EnterpriseOperation_266",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 266" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0267",
    operationName: "EnterpriseOperation_267",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 267" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0268",
    operationName: "EnterpriseOperation_268",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 268" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0269",
    operationName: "EnterpriseOperation_269",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 269" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0270",
    operationName: "EnterpriseOperation_270",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 270" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0271",
    operationName: "EnterpriseOperation_271",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 271" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0272",
    operationName: "EnterpriseOperation_272",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 272" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0273",
    operationName: "EnterpriseOperation_273",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 273" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0274",
    operationName: "EnterpriseOperation_274",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 274" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0275",
    operationName: "EnterpriseOperation_275",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 275" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0276",
    operationName: "EnterpriseOperation_276",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 276" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0277",
    operationName: "EnterpriseOperation_277",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 277" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0278",
    operationName: "EnterpriseOperation_278",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 278" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0279",
    operationName: "EnterpriseOperation_279",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 279" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0280",
    operationName: "EnterpriseOperation_280",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 280" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0281",
    operationName: "EnterpriseOperation_281",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 281" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0282",
    operationName: "EnterpriseOperation_282",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 282" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0283",
    operationName: "EnterpriseOperation_283",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 283" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0284",
    operationName: "EnterpriseOperation_284",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 284" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0285",
    operationName: "EnterpriseOperation_285",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 285" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0286",
    operationName: "EnterpriseOperation_286",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 286" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0287",
    operationName: "EnterpriseOperation_287",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 287" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0288",
    operationName: "EnterpriseOperation_288",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 288" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0289",
    operationName: "EnterpriseOperation_289",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 289" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0290",
    operationName: "EnterpriseOperation_290",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 290" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0291",
    operationName: "EnterpriseOperation_291",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 291" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0292",
    operationName: "EnterpriseOperation_292",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 292" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0293",
    operationName: "EnterpriseOperation_293",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 293" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0294",
    operationName: "EnterpriseOperation_294",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 294" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0295",
    operationName: "EnterpriseOperation_295",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 295" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0296",
    operationName: "EnterpriseOperation_296",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 296" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0297",
    operationName: "EnterpriseOperation_297",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 297" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0298",
    operationName: "EnterpriseOperation_298",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 298" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0299",
    operationName: "EnterpriseOperation_299",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 299" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0300",
    operationName: "EnterpriseOperation_300",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 300" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0301",
    operationName: "EnterpriseOperation_301",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 301" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0302",
    operationName: "EnterpriseOperation_302",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 302" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0303",
    operationName: "EnterpriseOperation_303",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 303" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0304",
    operationName: "EnterpriseOperation_304",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 304" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0305",
    operationName: "EnterpriseOperation_305",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 305" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0306",
    operationName: "EnterpriseOperation_306",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 306" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0307",
    operationName: "EnterpriseOperation_307",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 307" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0308",
    operationName: "EnterpriseOperation_308",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 308" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0309",
    operationName: "EnterpriseOperation_309",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 309" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0310",
    operationName: "EnterpriseOperation_310",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 310" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0311",
    operationName: "EnterpriseOperation_311",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 311" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0312",
    operationName: "EnterpriseOperation_312",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 312" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0313",
    operationName: "EnterpriseOperation_313",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 313" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0314",
    operationName: "EnterpriseOperation_314",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 314" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0315",
    operationName: "EnterpriseOperation_315",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 315" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0316",
    operationName: "EnterpriseOperation_316",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 316" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0317",
    operationName: "EnterpriseOperation_317",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 317" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0318",
    operationName: "EnterpriseOperation_318",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 318" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0319",
    operationName: "EnterpriseOperation_319",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 319" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0320",
    operationName: "EnterpriseOperation_320",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 320" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0321",
    operationName: "EnterpriseOperation_321",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 321" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0322",
    operationName: "EnterpriseOperation_322",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 322" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0323",
    operationName: "EnterpriseOperation_323",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 323" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0324",
    operationName: "EnterpriseOperation_324",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 324" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0325",
    operationName: "EnterpriseOperation_325",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 325" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0326",
    operationName: "EnterpriseOperation_326",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 326" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0327",
    operationName: "EnterpriseOperation_327",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 327" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0328",
    operationName: "EnterpriseOperation_328",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 328" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0329",
    operationName: "EnterpriseOperation_329",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 329" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0330",
    operationName: "EnterpriseOperation_330",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 330" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0331",
    operationName: "EnterpriseOperation_331",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 331" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0332",
    operationName: "EnterpriseOperation_332",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 332" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0333",
    operationName: "EnterpriseOperation_333",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 333" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0334",
    operationName: "EnterpriseOperation_334",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 334" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0335",
    operationName: "EnterpriseOperation_335",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 335" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0336",
    operationName: "EnterpriseOperation_336",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 336" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0337",
    operationName: "EnterpriseOperation_337",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 337" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0338",
    operationName: "EnterpriseOperation_338",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 338" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0339",
    operationName: "EnterpriseOperation_339",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 339" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0340",
    operationName: "EnterpriseOperation_340",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 340" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0341",
    operationName: "EnterpriseOperation_341",
    apiVersion: "2026.1.1",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 341" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0342",
    operationName: "EnterpriseOperation_342",
    apiVersion: "2026.1.2",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 342" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0343",
    operationName: "EnterpriseOperation_343",
    apiVersion: "2026.1.3",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 343" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0344",
    operationName: "EnterpriseOperation_344",
    apiVersion: "2026.1.4",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 344" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0345",
    operationName: "EnterpriseOperation_345",
    apiVersion: "2026.1.5",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 345" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0346",
    operationName: "EnterpriseOperation_346",
    apiVersion: "2026.1.6",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 346" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0347",
    operationName: "EnterpriseOperation_347",
    apiVersion: "2026.1.7",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 347" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0348",
    operationName: "EnterpriseOperation_348",
    apiVersion: "2026.1.8",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 348" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0349",
    operationName: "EnterpriseOperation_349",
    apiVersion: "2026.1.9",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 349" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
  {
    schemaId: "schema-ent-0350",
    operationName: "EnterpriseOperation_350",
    apiVersion: "2026.1.0",
    requestSchema: {
      type: "object",
      required: ["transactionId", "payload", "timestamp"],
      properties: {
        transactionId: { type: "string", format: "uuid" },
        payload: {
          type: "object",
          properties: {
            accountNumber: { type: "string", minLength: 8, maxLength: 34 },
            routingCode: { type: "string", pattern: "^[0-9]{9}$" },
            amount: { type: "number", minimum: 0.01 },
            currency: { type: "string", enum: ["USD", "EUR", "GBP", "JPY", "INR"] },
            metadata: { type: "object", additionalProperties: true }
          },
          required: ["accountNumber", "amount", "currency"]
        },
        timestamp: { type: "string", format: "date-time" }
      }
    },
    responseSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["SUCCESS", "FAILED", "PENDING"] },
        referenceCode: { type: "string" },
        executionLatencyMs: { type: "integer" },
        auditLogId: { type: "string" }
      }
    },
    errorResponses: [
      { code: 400, description: "Validation schema constraint violation for schema 350" },
      { code: 401, description: "Unauthorized access token or revoked credentials" },
      { code: 403, description: "Insufficient tier subscription permissions" },
      { code: 429, description: "Sliding window rate limit quota exceeded" },
      { code: 500, description: "Upstream provider processing exception" }
    ],
    isStrictDraft07Compliant: true,
    createdTimestamp: "2026-09-04T12:00:00.000Z"
  },
];

module.exports = { ENTERPRISE_API_SCHEMAS };