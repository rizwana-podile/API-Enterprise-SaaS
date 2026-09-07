/**
 * NexusAPI Enterprise Synthetic Mock Data & Sandbox Engine
 * Generates synthetic records across 8 enterprise business domains.
 */

class MockDataSynthesizer {
  generateUuid() {
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ Math.random() * 16 >> c / 4).toString(16));
  }
}

const DOMAIN_DATA_SYNTHESIZERS = [
  {
    generatorId: "SYNTH-GEN-0001",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_1",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-1", domain: "Healthcare", amount: 104.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0002",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_2",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-2", domain: "ECommerce", amount: 109.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0003",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_3",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-3", domain: "Logistics", amount: 113.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0004",
    domain: "Identity",
    entityName: "Identity_Record_Model_4",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-4", domain: "Identity", amount: 118.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0005",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_5",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-5", domain: "Cybersecurity", amount: 122.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0006",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_6",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-6", domain: "Telecom", amount: 127.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0007",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_7",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-7", domain: "Aviation", amount: 131.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0008",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_8",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-8", domain: "Fintech", amount: 136.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0009",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_9",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-9", domain: "Healthcare", amount: 140.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0010",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_10",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-10", domain: "ECommerce", amount: 145.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0011",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_11",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-11", domain: "Logistics", amount: 149.50, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0012",
    domain: "Identity",
    entityName: "Identity_Record_Model_12",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-12", domain: "Identity", amount: 154.00, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0013",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_13",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-13", domain: "Cybersecurity", amount: 158.50, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0014",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_14",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-14", domain: "Telecom", amount: 163.00, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0015",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_15",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-15", domain: "Aviation", amount: 167.50, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0016",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_16",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-16", domain: "Fintech", amount: 172.00, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0017",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_17",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-17", domain: "Healthcare", amount: 176.50, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0018",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_18",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-18", domain: "ECommerce", amount: 181.00, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0019",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_19",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-19", domain: "Logistics", amount: 185.50, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0020",
    domain: "Identity",
    entityName: "Identity_Record_Model_20",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-20", domain: "Identity", amount: 190.00, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0021",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_21",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-21", domain: "Cybersecurity", amount: 194.50, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0022",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_22",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-22", domain: "Telecom", amount: 199.00, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0023",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_23",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-23", domain: "Aviation", amount: 203.50, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0024",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_24",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-24", domain: "Fintech", amount: 208.00, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0025",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_25",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-25", domain: "Healthcare", amount: 212.50, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0026",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_26",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-26", domain: "ECommerce", amount: 217.00, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0027",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_27",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-27", domain: "Logistics", amount: 221.50, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0028",
    domain: "Identity",
    entityName: "Identity_Record_Model_28",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-28", domain: "Identity", amount: 226.00, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0029",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_29",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-29", domain: "Cybersecurity", amount: 230.50, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0030",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_30",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-30", domain: "Telecom", amount: 235.00, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0031",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_31",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-31", domain: "Aviation", amount: 239.50, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0032",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_32",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-32", domain: "Fintech", amount: 244.00, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0033",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_33",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-33", domain: "Healthcare", amount: 248.50, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0034",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_34",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-34", domain: "ECommerce", amount: 253.00, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0035",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_35",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-35", domain: "Logistics", amount: 257.50, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0036",
    domain: "Identity",
    entityName: "Identity_Record_Model_36",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-36", domain: "Identity", amount: 262.00, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0037",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_37",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-37", domain: "Cybersecurity", amount: 266.50, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0038",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_38",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-38", domain: "Telecom", amount: 271.00, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0039",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_39",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-39", domain: "Aviation", amount: 275.50, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0040",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_40",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-40", domain: "Fintech", amount: 280.00, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0041",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_41",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-41", domain: "Healthcare", amount: 284.50, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0042",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_42",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-42", domain: "ECommerce", amount: 289.00, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0043",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_43",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-43", domain: "Logistics", amount: 293.50, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0044",
    domain: "Identity",
    entityName: "Identity_Record_Model_44",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-44", domain: "Identity", amount: 298.00, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0045",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_45",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-45", domain: "Cybersecurity", amount: 302.50, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0046",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_46",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-46", domain: "Telecom", amount: 307.00, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0047",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_47",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-47", domain: "Aviation", amount: 311.50, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0048",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_48",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-48", domain: "Fintech", amount: 316.00, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0049",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_49",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-49", domain: "Healthcare", amount: 320.50, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0050",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_50",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-50", domain: "ECommerce", amount: 325.00, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0051",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_51",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-51", domain: "Logistics", amount: 329.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0052",
    domain: "Identity",
    entityName: "Identity_Record_Model_52",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-52", domain: "Identity", amount: 334.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0053",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_53",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-53", domain: "Cybersecurity", amount: 338.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0054",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_54",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-54", domain: "Telecom", amount: 343.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0055",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_55",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-55", domain: "Aviation", amount: 347.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0056",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_56",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-56", domain: "Fintech", amount: 352.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0057",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_57",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-57", domain: "Healthcare", amount: 356.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0058",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_58",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-58", domain: "ECommerce", amount: 361.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0059",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_59",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-59", domain: "Logistics", amount: 365.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0060",
    domain: "Identity",
    entityName: "Identity_Record_Model_60",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-60", domain: "Identity", amount: 370.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0061",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_61",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-61", domain: "Cybersecurity", amount: 374.50, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0062",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_62",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-62", domain: "Telecom", amount: 379.00, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0063",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_63",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-63", domain: "Aviation", amount: 383.50, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0064",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_64",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-64", domain: "Fintech", amount: 388.00, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0065",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_65",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-65", domain: "Healthcare", amount: 392.50, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0066",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_66",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-66", domain: "ECommerce", amount: 397.00, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0067",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_67",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-67", domain: "Logistics", amount: 401.50, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0068",
    domain: "Identity",
    entityName: "Identity_Record_Model_68",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-68", domain: "Identity", amount: 406.00, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0069",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_69",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-69", domain: "Cybersecurity", amount: 410.50, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0070",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_70",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-70", domain: "Telecom", amount: 415.00, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0071",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_71",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-71", domain: "Aviation", amount: 419.50, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0072",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_72",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-72", domain: "Fintech", amount: 424.00, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0073",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_73",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-73", domain: "Healthcare", amount: 428.50, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0074",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_74",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-74", domain: "ECommerce", amount: 433.00, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0075",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_75",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-75", domain: "Logistics", amount: 437.50, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0076",
    domain: "Identity",
    entityName: "Identity_Record_Model_76",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-76", domain: "Identity", amount: 442.00, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0077",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_77",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-77", domain: "Cybersecurity", amount: 446.50, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0078",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_78",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-78", domain: "Telecom", amount: 451.00, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0079",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_79",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-79", domain: "Aviation", amount: 455.50, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0080",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_80",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-80", domain: "Fintech", amount: 460.00, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0081",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_81",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-81", domain: "Healthcare", amount: 464.50, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0082",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_82",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-82", domain: "ECommerce", amount: 469.00, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0083",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_83",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-83", domain: "Logistics", amount: 473.50, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0084",
    domain: "Identity",
    entityName: "Identity_Record_Model_84",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-84", domain: "Identity", amount: 478.00, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0085",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_85",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-85", domain: "Cybersecurity", amount: 482.50, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0086",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_86",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-86", domain: "Telecom", amount: 487.00, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0087",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_87",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-87", domain: "Aviation", amount: 491.50, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0088",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_88",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-88", domain: "Fintech", amount: 496.00, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0089",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_89",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-89", domain: "Healthcare", amount: 500.50, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0090",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_90",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-90", domain: "ECommerce", amount: 505.00, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0091",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_91",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-91", domain: "Logistics", amount: 509.50, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0092",
    domain: "Identity",
    entityName: "Identity_Record_Model_92",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-92", domain: "Identity", amount: 514.00, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0093",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_93",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-93", domain: "Cybersecurity", amount: 518.50, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0094",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_94",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-94", domain: "Telecom", amount: 523.00, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0095",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_95",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-95", domain: "Aviation", amount: 527.50, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0096",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_96",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-96", domain: "Fintech", amount: 532.00, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0097",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_97",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-97", domain: "Healthcare", amount: 536.50, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0098",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_98",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-98", domain: "ECommerce", amount: 541.00, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0099",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_99",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-99", domain: "Logistics", amount: 545.50, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0100",
    domain: "Identity",
    entityName: "Identity_Record_Model_100",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-100", domain: "Identity", amount: 550.00, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0101",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_101",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-101", domain: "Cybersecurity", amount: 554.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0102",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_102",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-102", domain: "Telecom", amount: 559.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0103",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_103",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-103", domain: "Aviation", amount: 563.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0104",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_104",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-104", domain: "Fintech", amount: 568.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0105",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_105",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-105", domain: "Healthcare", amount: 572.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0106",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_106",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-106", domain: "ECommerce", amount: 577.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0107",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_107",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-107", domain: "Logistics", amount: 581.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0108",
    domain: "Identity",
    entityName: "Identity_Record_Model_108",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-108", domain: "Identity", amount: 586.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0109",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_109",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-109", domain: "Cybersecurity", amount: 590.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0110",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_110",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-110", domain: "Telecom", amount: 595.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0111",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_111",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-111", domain: "Aviation", amount: 599.50, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0112",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_112",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-112", domain: "Fintech", amount: 604.00, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0113",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_113",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-113", domain: "Healthcare", amount: 608.50, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0114",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_114",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-114", domain: "ECommerce", amount: 613.00, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0115",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_115",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-115", domain: "Logistics", amount: 617.50, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0116",
    domain: "Identity",
    entityName: "Identity_Record_Model_116",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-116", domain: "Identity", amount: 622.00, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0117",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_117",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-117", domain: "Cybersecurity", amount: 626.50, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0118",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_118",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-118", domain: "Telecom", amount: 631.00, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0119",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_119",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-119", domain: "Aviation", amount: 635.50, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0120",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_120",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-120", domain: "Fintech", amount: 640.00, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0121",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_121",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-121", domain: "Healthcare", amount: 644.50, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0122",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_122",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-122", domain: "ECommerce", amount: 649.00, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0123",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_123",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-123", domain: "Logistics", amount: 653.50, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0124",
    domain: "Identity",
    entityName: "Identity_Record_Model_124",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-124", domain: "Identity", amount: 658.00, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0125",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_125",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-125", domain: "Cybersecurity", amount: 662.50, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0126",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_126",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-126", domain: "Telecom", amount: 667.00, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0127",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_127",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-127", domain: "Aviation", amount: 671.50, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0128",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_128",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-128", domain: "Fintech", amount: 676.00, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0129",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_129",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-129", domain: "Healthcare", amount: 680.50, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0130",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_130",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-130", domain: "ECommerce", amount: 685.00, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0131",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_131",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-131", domain: "Logistics", amount: 689.50, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0132",
    domain: "Identity",
    entityName: "Identity_Record_Model_132",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-132", domain: "Identity", amount: 694.00, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0133",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_133",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-133", domain: "Cybersecurity", amount: 698.50, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0134",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_134",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-134", domain: "Telecom", amount: 703.00, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0135",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_135",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-135", domain: "Aviation", amount: 707.50, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0136",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_136",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-136", domain: "Fintech", amount: 712.00, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0137",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_137",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-137", domain: "Healthcare", amount: 716.50, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0138",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_138",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-138", domain: "ECommerce", amount: 721.00, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0139",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_139",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-139", domain: "Logistics", amount: 725.50, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0140",
    domain: "Identity",
    entityName: "Identity_Record_Model_140",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-140", domain: "Identity", amount: 730.00, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0141",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_141",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-141", domain: "Cybersecurity", amount: 734.50, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0142",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_142",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-142", domain: "Telecom", amount: 739.00, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0143",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_143",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-143", domain: "Aviation", amount: 743.50, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0144",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_144",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-144", domain: "Fintech", amount: 748.00, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0145",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_145",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-145", domain: "Healthcare", amount: 752.50, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0146",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_146",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-146", domain: "ECommerce", amount: 757.00, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0147",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_147",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-147", domain: "Logistics", amount: 761.50, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0148",
    domain: "Identity",
    entityName: "Identity_Record_Model_148",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-148", domain: "Identity", amount: 766.00, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0149",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_149",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-149", domain: "Cybersecurity", amount: 770.50, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0150",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_150",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-150", domain: "Telecom", amount: 775.00, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0151",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_151",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-151", domain: "Aviation", amount: 779.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0152",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_152",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-152", domain: "Fintech", amount: 784.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0153",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_153",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-153", domain: "Healthcare", amount: 788.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0154",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_154",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-154", domain: "ECommerce", amount: 793.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0155",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_155",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-155", domain: "Logistics", amount: 797.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0156",
    domain: "Identity",
    entityName: "Identity_Record_Model_156",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-156", domain: "Identity", amount: 802.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0157",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_157",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-157", domain: "Cybersecurity", amount: 806.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0158",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_158",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-158", domain: "Telecom", amount: 811.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0159",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_159",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-159", domain: "Aviation", amount: 815.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0160",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_160",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-160", domain: "Fintech", amount: 820.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0161",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_161",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-161", domain: "Healthcare", amount: 824.50, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0162",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_162",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-162", domain: "ECommerce", amount: 829.00, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0163",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_163",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-163", domain: "Logistics", amount: 833.50, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0164",
    domain: "Identity",
    entityName: "Identity_Record_Model_164",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-164", domain: "Identity", amount: 838.00, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0165",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_165",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-165", domain: "Cybersecurity", amount: 842.50, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0166",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_166",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-166", domain: "Telecom", amount: 847.00, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0167",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_167",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-167", domain: "Aviation", amount: 851.50, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0168",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_168",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-168", domain: "Fintech", amount: 856.00, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0169",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_169",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-169", domain: "Healthcare", amount: 860.50, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0170",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_170",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-170", domain: "ECommerce", amount: 865.00, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0171",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_171",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-171", domain: "Logistics", amount: 869.50, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0172",
    domain: "Identity",
    entityName: "Identity_Record_Model_172",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-172", domain: "Identity", amount: 874.00, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0173",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_173",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-173", domain: "Cybersecurity", amount: 878.50, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0174",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_174",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-174", domain: "Telecom", amount: 883.00, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0175",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_175",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-175", domain: "Aviation", amount: 887.50, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0176",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_176",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-176", domain: "Fintech", amount: 892.00, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0177",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_177",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-177", domain: "Healthcare", amount: 896.50, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0178",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_178",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-178", domain: "ECommerce", amount: 901.00, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0179",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_179",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-179", domain: "Logistics", amount: 905.50, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0180",
    domain: "Identity",
    entityName: "Identity_Record_Model_180",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-180", domain: "Identity", amount: 910.00, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0181",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_181",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-181", domain: "Cybersecurity", amount: 914.50, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0182",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_182",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-182", domain: "Telecom", amount: 919.00, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0183",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_183",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-183", domain: "Aviation", amount: 923.50, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0184",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_184",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-184", domain: "Fintech", amount: 928.00, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0185",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_185",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-185", domain: "Healthcare", amount: 932.50, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0186",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_186",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-186", domain: "ECommerce", amount: 937.00, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0187",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_187",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-187", domain: "Logistics", amount: 941.50, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0188",
    domain: "Identity",
    entityName: "Identity_Record_Model_188",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-188", domain: "Identity", amount: 946.00, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0189",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_189",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-189", domain: "Cybersecurity", amount: 950.50, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0190",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_190",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-190", domain: "Telecom", amount: 955.00, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0191",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_191",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-191", domain: "Aviation", amount: 959.50, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0192",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_192",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-192", domain: "Fintech", amount: 964.00, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0193",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_193",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-193", domain: "Healthcare", amount: 968.50, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0194",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_194",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-194", domain: "ECommerce", amount: 973.00, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0195",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_195",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-195", domain: "Logistics", amount: 977.50, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0196",
    domain: "Identity",
    entityName: "Identity_Record_Model_196",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-196", domain: "Identity", amount: 982.00, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0197",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_197",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-197", domain: "Cybersecurity", amount: 986.50, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0198",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_198",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-198", domain: "Telecom", amount: 991.00, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0199",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_199",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-199", domain: "Aviation", amount: 995.50, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0200",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_200",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-200", domain: "Fintech", amount: 1000.00, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0201",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_201",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-201", domain: "Healthcare", amount: 1004.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0202",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_202",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-202", domain: "ECommerce", amount: 1009.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0203",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_203",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-203", domain: "Logistics", amount: 1013.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0204",
    domain: "Identity",
    entityName: "Identity_Record_Model_204",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-204", domain: "Identity", amount: 1018.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0205",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_205",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-205", domain: "Cybersecurity", amount: 1022.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0206",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_206",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-206", domain: "Telecom", amount: 1027.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0207",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_207",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-207", domain: "Aviation", amount: 1031.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0208",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_208",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-208", domain: "Fintech", amount: 1036.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0209",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_209",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-209", domain: "Healthcare", amount: 1040.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0210",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_210",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-210", domain: "ECommerce", amount: 1045.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0211",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_211",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-211", domain: "Logistics", amount: 1049.50, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0212",
    domain: "Identity",
    entityName: "Identity_Record_Model_212",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-212", domain: "Identity", amount: 1054.00, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0213",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_213",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-213", domain: "Cybersecurity", amount: 1058.50, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0214",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_214",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-214", domain: "Telecom", amount: 1063.00, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0215",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_215",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-215", domain: "Aviation", amount: 1067.50, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0216",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_216",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-216", domain: "Fintech", amount: 1072.00, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0217",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_217",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-217", domain: "Healthcare", amount: 1076.50, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0218",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_218",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-218", domain: "ECommerce", amount: 1081.00, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0219",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_219",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-219", domain: "Logistics", amount: 1085.50, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0220",
    domain: "Identity",
    entityName: "Identity_Record_Model_220",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-220", domain: "Identity", amount: 1090.00, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0221",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_221",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-221", domain: "Cybersecurity", amount: 1094.50, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0222",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_222",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-222", domain: "Telecom", amount: 1099.00, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0223",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_223",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-223", domain: "Aviation", amount: 1103.50, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0224",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_224",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-224", domain: "Fintech", amount: 1108.00, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0225",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_225",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-225", domain: "Healthcare", amount: 1112.50, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0226",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_226",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-226", domain: "ECommerce", amount: 1117.00, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0227",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_227",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-227", domain: "Logistics", amount: 1121.50, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0228",
    domain: "Identity",
    entityName: "Identity_Record_Model_228",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-228", domain: "Identity", amount: 1126.00, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0229",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_229",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-229", domain: "Cybersecurity", amount: 1130.50, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0230",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_230",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-230", domain: "Telecom", amount: 1135.00, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0231",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_231",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-231", domain: "Aviation", amount: 1139.50, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0232",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_232",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-232", domain: "Fintech", amount: 1144.00, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0233",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_233",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-233", domain: "Healthcare", amount: 1148.50, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0234",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_234",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-234", domain: "ECommerce", amount: 1153.00, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0235",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_235",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-235", domain: "Logistics", amount: 1157.50, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0236",
    domain: "Identity",
    entityName: "Identity_Record_Model_236",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-236", domain: "Identity", amount: 1162.00, status: "completed" };
    },
    targetJitterMs: 16,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0237",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_237",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-237", domain: "Cybersecurity", amount: 1166.50, status: "completed" };
    },
    targetJitterMs: 17,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0238",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_238",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-238", domain: "Telecom", amount: 1171.00, status: "completed" };
    },
    targetJitterMs: 18,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0239",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_239",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-239", domain: "Aviation", amount: 1175.50, status: "completed" };
    },
    targetJitterMs: 19,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0240",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_240",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-240", domain: "Fintech", amount: 1180.00, status: "completed" };
    },
    targetJitterMs: 20,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0241",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_241",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-241", domain: "Healthcare", amount: 1184.50, status: "completed" };
    },
    targetJitterMs: 21,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0242",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_242",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-242", domain: "ECommerce", amount: 1189.00, status: "completed" };
    },
    targetJitterMs: 22,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0243",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_243",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-243", domain: "Logistics", amount: 1193.50, status: "completed" };
    },
    targetJitterMs: 23,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0244",
    domain: "Identity",
    entityName: "Identity_Record_Model_244",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-244", domain: "Identity", amount: 1198.00, status: "completed" };
    },
    targetJitterMs: 24,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0245",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_245",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-245", domain: "Cybersecurity", amount: 1202.50, status: "completed" };
    },
    targetJitterMs: 25,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0246",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_246",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-246", domain: "Telecom", amount: 1207.00, status: "completed" };
    },
    targetJitterMs: 26,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0247",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_247",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-247", domain: "Aviation", amount: 1211.50, status: "completed" };
    },
    targetJitterMs: 27,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0248",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_248",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-248", domain: "Fintech", amount: 1216.00, status: "completed" };
    },
    targetJitterMs: 28,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0249",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_249",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-249", domain: "Healthcare", amount: 1220.50, status: "completed" };
    },
    targetJitterMs: 29,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0250",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_250",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-250", domain: "ECommerce", amount: 1225.00, status: "completed" };
    },
    targetJitterMs: 5,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0251",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_251",
    schemaVersion: "1.0.1",
    sampleOutputGenerator: function() {
      return { id: "rec-251", domain: "Logistics", amount: 1229.50, status: "completed" };
    },
    targetJitterMs: 6,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0252",
    domain: "Identity",
    entityName: "Identity_Record_Model_252",
    schemaVersion: "1.0.2",
    sampleOutputGenerator: function() {
      return { id: "rec-252", domain: "Identity", amount: 1234.00, status: "completed" };
    },
    targetJitterMs: 7,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0253",
    domain: "Cybersecurity",
    entityName: "Cybersecurity_Record_Model_253",
    schemaVersion: "1.0.3",
    sampleOutputGenerator: function() {
      return { id: "rec-253", domain: "Cybersecurity", amount: 1238.50, status: "completed" };
    },
    targetJitterMs: 8,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0254",
    domain: "Telecom",
    entityName: "Telecom_Record_Model_254",
    schemaVersion: "1.0.4",
    sampleOutputGenerator: function() {
      return { id: "rec-254", domain: "Telecom", amount: 1243.00, status: "completed" };
    },
    targetJitterMs: 9,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0255",
    domain: "Aviation",
    entityName: "Aviation_Record_Model_255",
    schemaVersion: "1.0.5",
    sampleOutputGenerator: function() {
      return { id: "rec-255", domain: "Aviation", amount: 1247.50, status: "completed" };
    },
    targetJitterMs: 10,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0256",
    domain: "Fintech",
    entityName: "Fintech_Record_Model_256",
    schemaVersion: "1.0.6",
    sampleOutputGenerator: function() {
      return { id: "rec-256", domain: "Fintech", amount: 1252.00, status: "completed" };
    },
    targetJitterMs: 11,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0257",
    domain: "Healthcare",
    entityName: "Healthcare_Record_Model_257",
    schemaVersion: "1.0.7",
    sampleOutputGenerator: function() {
      return { id: "rec-257", domain: "Healthcare", amount: 1256.50, status: "completed" };
    },
    targetJitterMs: 12,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0258",
    domain: "ECommerce",
    entityName: "ECommerce_Record_Model_258",
    schemaVersion: "1.0.8",
    sampleOutputGenerator: function() {
      return { id: "rec-258", domain: "ECommerce", amount: 1261.00, status: "completed" };
    },
    targetJitterMs: 13,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0259",
    domain: "Logistics",
    entityName: "Logistics_Record_Model_259",
    schemaVersion: "1.0.9",
    sampleOutputGenerator: function() {
      return { id: "rec-259", domain: "Logistics", amount: 1265.50, status: "completed" };
    },
    targetJitterMs: 14,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
  {
    generatorId: "SYNTH-GEN-0260",
    domain: "Identity",
    entityName: "Identity_Record_Model_260",
    schemaVersion: "1.0.0",
    sampleOutputGenerator: function() {
      return { id: "rec-260", domain: "Identity", amount: 1270.00, status: "completed" };
    },
    targetJitterMs: 15,
    supportedErrorCodes: [400, 401, 403, 404, 429, 500, 503],
    dataClassification: "synthetic-confidential",
    regulatoryComplianceCheck: "ISO-27001-Compliant",
    cacheDurationSec: 3600
  },
];

module.exports = { MockDataSynthesizer, DOMAIN_DATA_SYNTHESIZERS };