/**
 * NexusAPI Master Enterprise Public API Catalog & Directory
 * 380 production API definitions across 12 industries with full metadata.
 */

const MASTER_API_CATALOG = [
  {
    id: "cat-api-0001",
    name: "Artificial Intelligence Enterprise Engine 1",
    slug: "api-catalog-service-1",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 2",
    rating: 4.3,
    reviewCount: 18,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-1/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-1/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-1/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-1/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-1",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0002",
    name: "Cloud Infrastructure Enterprise Engine 2",
    slug: "api-catalog-service-2",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 3",
    rating: 4.4,
    reviewCount: 21,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-2/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-2/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-2/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-2/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-2",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0003",
    name: "Healthcare Informatics Enterprise Engine 3",
    slug: "api-catalog-service-3",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 4",
    rating: 4.5,
    reviewCount: 24,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-3/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-3/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-3/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-3/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-3",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0004",
    name: "Geolocation & Mapping Enterprise Engine 4",
    slug: "api-catalog-service-4",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 5",
    rating: 4.6,
    reviewCount: 27,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-4/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-4/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-4/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-4/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-4",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0005",
    name: "Telecom & Messaging Enterprise Engine 5",
    slug: "api-catalog-service-5",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 6",
    rating: 4.7,
    reviewCount: 30,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-5/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-5/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-5/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-5/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-5",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0006",
    name: "E-Commerce & Retail Enterprise Engine 6",
    slug: "api-catalog-service-6",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 7",
    rating: 4.8,
    reviewCount: 33,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-6/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-6/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-6/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-6/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-6",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0007",
    name: "DevOps & CI/CD Enterprise Engine 7",
    slug: "api-catalog-service-7",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 8",
    rating: 4.9,
    reviewCount: 36,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-7/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-7/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-7/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-7/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-7",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0008",
    name: "Cybersecurity Intelligence Enterprise Engine 8",
    slug: "api-catalog-service-8",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 9",
    rating: 4.2,
    reviewCount: 39,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-8/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-8/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-8/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-8/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-8",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0009",
    name: "Blockchain & Web3 Enterprise Engine 9",
    slug: "api-catalog-service-9",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 10",
    rating: 4.3,
    reviewCount: 42,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-9/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-9/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-9/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-9/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-9",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0010",
    name: "IoT & Telematics Enterprise Engine 10",
    slug: "api-catalog-service-10",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 11",
    rating: 4.4,
    reviewCount: 45,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-10/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-10/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-10/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-10/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-10",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0011",
    name: "Media & Video Enterprise Engine 11",
    slug: "api-catalog-service-11",
    category: "Media & Video",
    providerName: "Provider Global Corp 12",
    rating: 4.5,
    reviewCount: 48,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-11/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-11/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-11/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-11/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-11",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0012",
    name: "Financial Markets Enterprise Engine 12",
    slug: "api-catalog-service-12",
    category: "Financial Markets",
    providerName: "Provider Global Corp 13",
    rating: 4.6,
    reviewCount: 51,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-12/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-12/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-12/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-12/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-12",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0013",
    name: "Artificial Intelligence Enterprise Engine 13",
    slug: "api-catalog-service-13",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 14",
    rating: 4.7,
    reviewCount: 54,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-13/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-13/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-13/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-13/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-13",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0014",
    name: "Cloud Infrastructure Enterprise Engine 14",
    slug: "api-catalog-service-14",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 15",
    rating: 4.8,
    reviewCount: 57,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-14/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-14/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-14/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-14/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-14",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0015",
    name: "Healthcare Informatics Enterprise Engine 15",
    slug: "api-catalog-service-15",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 16",
    rating: 4.9,
    reviewCount: 60,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-15/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-15/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-15/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-15/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-15",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0016",
    name: "Geolocation & Mapping Enterprise Engine 16",
    slug: "api-catalog-service-16",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 17",
    rating: 4.2,
    reviewCount: 63,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-16/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-16/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-16/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-16/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-16",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0017",
    name: "Telecom & Messaging Enterprise Engine 17",
    slug: "api-catalog-service-17",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 18",
    rating: 4.3,
    reviewCount: 66,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-17/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-17/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-17/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-17/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-17",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0018",
    name: "E-Commerce & Retail Enterprise Engine 18",
    slug: "api-catalog-service-18",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 19",
    rating: 4.4,
    reviewCount: 69,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-18/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-18/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-18/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-18/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-18",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0019",
    name: "DevOps & CI/CD Enterprise Engine 19",
    slug: "api-catalog-service-19",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 20",
    rating: 4.5,
    reviewCount: 72,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-19/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-19/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-19/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-19/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-19",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0020",
    name: "Cybersecurity Intelligence Enterprise Engine 20",
    slug: "api-catalog-service-20",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 21",
    rating: 4.6,
    reviewCount: 75,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-20/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-20/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-20/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-20/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-20",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0021",
    name: "Blockchain & Web3 Enterprise Engine 21",
    slug: "api-catalog-service-21",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 22",
    rating: 4.7,
    reviewCount: 78,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-21/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-21/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-21/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-21/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-21",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0022",
    name: "IoT & Telematics Enterprise Engine 22",
    slug: "api-catalog-service-22",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 23",
    rating: 4.8,
    reviewCount: 81,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-22/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-22/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-22/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-22/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-22",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0023",
    name: "Media & Video Enterprise Engine 23",
    slug: "api-catalog-service-23",
    category: "Media & Video",
    providerName: "Provider Global Corp 24",
    rating: 4.9,
    reviewCount: 84,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-23/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-23/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-23/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-23/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-23",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0024",
    name: "Financial Markets Enterprise Engine 24",
    slug: "api-catalog-service-24",
    category: "Financial Markets",
    providerName: "Provider Global Corp 25",
    rating: 4.2,
    reviewCount: 87,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-24/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-24/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-24/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-24/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-24",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0025",
    name: "Artificial Intelligence Enterprise Engine 25",
    slug: "api-catalog-service-25",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 1",
    rating: 4.3,
    reviewCount: 90,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-25/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-25/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-25/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-25/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-25",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0026",
    name: "Cloud Infrastructure Enterprise Engine 26",
    slug: "api-catalog-service-26",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 2",
    rating: 4.4,
    reviewCount: 93,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-26/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-26/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-26/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-26/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-26",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0027",
    name: "Healthcare Informatics Enterprise Engine 27",
    slug: "api-catalog-service-27",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 3",
    rating: 4.5,
    reviewCount: 96,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-27/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-27/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-27/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-27/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-27",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0028",
    name: "Geolocation & Mapping Enterprise Engine 28",
    slug: "api-catalog-service-28",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 4",
    rating: 4.6,
    reviewCount: 99,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-28/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-28/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-28/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-28/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-28",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0029",
    name: "Telecom & Messaging Enterprise Engine 29",
    slug: "api-catalog-service-29",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 5",
    rating: 4.7,
    reviewCount: 102,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-29/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-29/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-29/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-29/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-29",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0030",
    name: "E-Commerce & Retail Enterprise Engine 30",
    slug: "api-catalog-service-30",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 6",
    rating: 4.8,
    reviewCount: 105,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-30/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-30/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-30/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-30/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-30",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0031",
    name: "DevOps & CI/CD Enterprise Engine 31",
    slug: "api-catalog-service-31",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 7",
    rating: 4.9,
    reviewCount: 108,
    averageLatencyMs: 49,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-31/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-31/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-31/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-31/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-31",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0032",
    name: "Cybersecurity Intelligence Enterprise Engine 32",
    slug: "api-catalog-service-32",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 8",
    rating: 4.2,
    reviewCount: 111,
    averageLatencyMs: 50,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-32/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-32/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-32/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-32/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-32",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0033",
    name: "Blockchain & Web3 Enterprise Engine 33",
    slug: "api-catalog-service-33",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 9",
    rating: 4.3,
    reviewCount: 114,
    averageLatencyMs: 51,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-33/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-33/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-33/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-33/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-33",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0034",
    name: "IoT & Telematics Enterprise Engine 34",
    slug: "api-catalog-service-34",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 10",
    rating: 4.4,
    reviewCount: 117,
    averageLatencyMs: 52,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-34/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-34/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-34/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-34/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-34",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0035",
    name: "Media & Video Enterprise Engine 35",
    slug: "api-catalog-service-35",
    category: "Media & Video",
    providerName: "Provider Global Corp 11",
    rating: 4.5,
    reviewCount: 120,
    averageLatencyMs: 18,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-35/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-35/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-35/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-35/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-35",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0036",
    name: "Financial Markets Enterprise Engine 36",
    slug: "api-catalog-service-36",
    category: "Financial Markets",
    providerName: "Provider Global Corp 12",
    rating: 4.6,
    reviewCount: 123,
    averageLatencyMs: 19,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-36/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-36/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-36/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-36/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-36",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0037",
    name: "Artificial Intelligence Enterprise Engine 37",
    slug: "api-catalog-service-37",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 13",
    rating: 4.7,
    reviewCount: 126,
    averageLatencyMs: 20,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-37/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-37/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-37/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-37/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-37",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0038",
    name: "Cloud Infrastructure Enterprise Engine 38",
    slug: "api-catalog-service-38",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 14",
    rating: 4.8,
    reviewCount: 129,
    averageLatencyMs: 21,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-38/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-38/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-38/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-38/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-38",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0039",
    name: "Healthcare Informatics Enterprise Engine 39",
    slug: "api-catalog-service-39",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 15",
    rating: 4.9,
    reviewCount: 132,
    averageLatencyMs: 22,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-39/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-39/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-39/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-39/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-39",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0040",
    name: "Geolocation & Mapping Enterprise Engine 40",
    slug: "api-catalog-service-40",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 16",
    rating: 4.2,
    reviewCount: 135,
    averageLatencyMs: 23,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-40/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-40/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-40/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-40/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-40",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0041",
    name: "Telecom & Messaging Enterprise Engine 41",
    slug: "api-catalog-service-41",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 17",
    rating: 4.3,
    reviewCount: 138,
    averageLatencyMs: 24,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-41/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-41/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-41/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-41/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-41",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0042",
    name: "E-Commerce & Retail Enterprise Engine 42",
    slug: "api-catalog-service-42",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 18",
    rating: 4.4,
    reviewCount: 141,
    averageLatencyMs: 25,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-42/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-42/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-42/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-42/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-42",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0043",
    name: "DevOps & CI/CD Enterprise Engine 43",
    slug: "api-catalog-service-43",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 19",
    rating: 4.5,
    reviewCount: 144,
    averageLatencyMs: 26,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-43/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-43/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-43/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-43/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-43",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0044",
    name: "Cybersecurity Intelligence Enterprise Engine 44",
    slug: "api-catalog-service-44",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 20",
    rating: 4.6,
    reviewCount: 147,
    averageLatencyMs: 27,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-44/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-44/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-44/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-44/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-44",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0045",
    name: "Blockchain & Web3 Enterprise Engine 45",
    slug: "api-catalog-service-45",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 21",
    rating: 4.7,
    reviewCount: 150,
    averageLatencyMs: 28,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-45/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-45/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-45/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-45/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-45",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0046",
    name: "IoT & Telematics Enterprise Engine 46",
    slug: "api-catalog-service-46",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 22",
    rating: 4.8,
    reviewCount: 153,
    averageLatencyMs: 29,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-46/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-46/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-46/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-46/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-46",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0047",
    name: "Media & Video Enterprise Engine 47",
    slug: "api-catalog-service-47",
    category: "Media & Video",
    providerName: "Provider Global Corp 23",
    rating: 4.9,
    reviewCount: 156,
    averageLatencyMs: 30,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-47/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-47/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-47/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-47/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-47",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0048",
    name: "Financial Markets Enterprise Engine 48",
    slug: "api-catalog-service-48",
    category: "Financial Markets",
    providerName: "Provider Global Corp 24",
    rating: 4.2,
    reviewCount: 159,
    averageLatencyMs: 31,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-48/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-48/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-48/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-48/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-48",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0049",
    name: "Artificial Intelligence Enterprise Engine 49",
    slug: "api-catalog-service-49",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 25",
    rating: 4.3,
    reviewCount: 162,
    averageLatencyMs: 32,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-49/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-49/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-49/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-49/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-49",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0050",
    name: "Cloud Infrastructure Enterprise Engine 50",
    slug: "api-catalog-service-50",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 1",
    rating: 4.4,
    reviewCount: 165,
    averageLatencyMs: 33,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-50/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-50/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-50/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-50/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-50",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0051",
    name: "Healthcare Informatics Enterprise Engine 51",
    slug: "api-catalog-service-51",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 2",
    rating: 4.5,
    reviewCount: 168,
    averageLatencyMs: 34,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-51/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-51/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-51/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-51/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-51",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0052",
    name: "Geolocation & Mapping Enterprise Engine 52",
    slug: "api-catalog-service-52",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 3",
    rating: 4.6,
    reviewCount: 171,
    averageLatencyMs: 35,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-52/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-52/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-52/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-52/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-52",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0053",
    name: "Telecom & Messaging Enterprise Engine 53",
    slug: "api-catalog-service-53",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 4",
    rating: 4.7,
    reviewCount: 174,
    averageLatencyMs: 36,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-53/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-53/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-53/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-53/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-53",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0054",
    name: "E-Commerce & Retail Enterprise Engine 54",
    slug: "api-catalog-service-54",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 5",
    rating: 4.8,
    reviewCount: 177,
    averageLatencyMs: 37,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-54/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-54/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-54/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-54/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-54",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0055",
    name: "DevOps & CI/CD Enterprise Engine 55",
    slug: "api-catalog-service-55",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 6",
    rating: 4.9,
    reviewCount: 180,
    averageLatencyMs: 38,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-55/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-55/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-55/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-55/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-55",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0056",
    name: "Cybersecurity Intelligence Enterprise Engine 56",
    slug: "api-catalog-service-56",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 7",
    rating: 4.2,
    reviewCount: 183,
    averageLatencyMs: 39,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-56/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-56/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-56/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-56/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-56",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0057",
    name: "Blockchain & Web3 Enterprise Engine 57",
    slug: "api-catalog-service-57",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 8",
    rating: 4.3,
    reviewCount: 186,
    averageLatencyMs: 40,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-57/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-57/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-57/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-57/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-57",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0058",
    name: "IoT & Telematics Enterprise Engine 58",
    slug: "api-catalog-service-58",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 9",
    rating: 4.4,
    reviewCount: 189,
    averageLatencyMs: 41,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-58/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-58/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-58/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-58/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-58",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0059",
    name: "Media & Video Enterprise Engine 59",
    slug: "api-catalog-service-59",
    category: "Media & Video",
    providerName: "Provider Global Corp 10",
    rating: 4.5,
    reviewCount: 192,
    averageLatencyMs: 42,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-59/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-59/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-59/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-59/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-59",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0060",
    name: "Financial Markets Enterprise Engine 60",
    slug: "api-catalog-service-60",
    category: "Financial Markets",
    providerName: "Provider Global Corp 11",
    rating: 4.6,
    reviewCount: 195,
    averageLatencyMs: 43,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-60/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-60/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-60/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-60/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-60",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0061",
    name: "Artificial Intelligence Enterprise Engine 61",
    slug: "api-catalog-service-61",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 12",
    rating: 4.7,
    reviewCount: 198,
    averageLatencyMs: 44,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-61/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-61/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-61/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-61/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-61",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0062",
    name: "Cloud Infrastructure Enterprise Engine 62",
    slug: "api-catalog-service-62",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 13",
    rating: 4.8,
    reviewCount: 201,
    averageLatencyMs: 45,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-62/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-62/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-62/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-62/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-62",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0063",
    name: "Healthcare Informatics Enterprise Engine 63",
    slug: "api-catalog-service-63",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 14",
    rating: 4.9,
    reviewCount: 204,
    averageLatencyMs: 46,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-63/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-63/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-63/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-63/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-63",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0064",
    name: "Geolocation & Mapping Enterprise Engine 64",
    slug: "api-catalog-service-64",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 15",
    rating: 4.2,
    reviewCount: 207,
    averageLatencyMs: 47,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-64/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-64/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-64/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-64/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-64",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0065",
    name: "Telecom & Messaging Enterprise Engine 65",
    slug: "api-catalog-service-65",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 16",
    rating: 4.3,
    reviewCount: 210,
    averageLatencyMs: 48,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-65/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-65/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-65/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-65/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-65",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0066",
    name: "E-Commerce & Retail Enterprise Engine 66",
    slug: "api-catalog-service-66",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 17",
    rating: 4.4,
    reviewCount: 213,
    averageLatencyMs: 49,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-66/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-66/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-66/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-66/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-66",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0067",
    name: "DevOps & CI/CD Enterprise Engine 67",
    slug: "api-catalog-service-67",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 18",
    rating: 4.5,
    reviewCount: 216,
    averageLatencyMs: 50,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-67/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-67/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-67/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-67/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-67",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0068",
    name: "Cybersecurity Intelligence Enterprise Engine 68",
    slug: "api-catalog-service-68",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 19",
    rating: 4.6,
    reviewCount: 219,
    averageLatencyMs: 51,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-68/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-68/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-68/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-68/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-68",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0069",
    name: "Blockchain & Web3 Enterprise Engine 69",
    slug: "api-catalog-service-69",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 20",
    rating: 4.7,
    reviewCount: 222,
    averageLatencyMs: 52,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-69/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-69/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-69/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-69/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-69",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0070",
    name: "IoT & Telematics Enterprise Engine 70",
    slug: "api-catalog-service-70",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 21",
    rating: 4.8,
    reviewCount: 225,
    averageLatencyMs: 18,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-70/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-70/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-70/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-70/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-70",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0071",
    name: "Media & Video Enterprise Engine 71",
    slug: "api-catalog-service-71",
    category: "Media & Video",
    providerName: "Provider Global Corp 22",
    rating: 4.9,
    reviewCount: 228,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-71/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-71/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-71/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-71/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-71",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0072",
    name: "Financial Markets Enterprise Engine 72",
    slug: "api-catalog-service-72",
    category: "Financial Markets",
    providerName: "Provider Global Corp 23",
    rating: 4.2,
    reviewCount: 231,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-72/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-72/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-72/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-72/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-72",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0073",
    name: "Artificial Intelligence Enterprise Engine 73",
    slug: "api-catalog-service-73",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 24",
    rating: 4.3,
    reviewCount: 234,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-73/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-73/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-73/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-73/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-73",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0074",
    name: "Cloud Infrastructure Enterprise Engine 74",
    slug: "api-catalog-service-74",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 25",
    rating: 4.4,
    reviewCount: 237,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-74/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-74/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-74/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-74/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-74",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0075",
    name: "Healthcare Informatics Enterprise Engine 75",
    slug: "api-catalog-service-75",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 1",
    rating: 4.5,
    reviewCount: 240,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-75/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-75/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-75/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-75/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-75",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0076",
    name: "Geolocation & Mapping Enterprise Engine 76",
    slug: "api-catalog-service-76",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 2",
    rating: 4.6,
    reviewCount: 243,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-76/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-76/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-76/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-76/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-76",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0077",
    name: "Telecom & Messaging Enterprise Engine 77",
    slug: "api-catalog-service-77",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 3",
    rating: 4.7,
    reviewCount: 246,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-77/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-77/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-77/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-77/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-77",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0078",
    name: "E-Commerce & Retail Enterprise Engine 78",
    slug: "api-catalog-service-78",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 4",
    rating: 4.8,
    reviewCount: 249,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-78/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-78/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-78/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-78/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-78",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0079",
    name: "DevOps & CI/CD Enterprise Engine 79",
    slug: "api-catalog-service-79",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 5",
    rating: 4.9,
    reviewCount: 252,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-79/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-79/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-79/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-79/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-79",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0080",
    name: "Cybersecurity Intelligence Enterprise Engine 80",
    slug: "api-catalog-service-80",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 6",
    rating: 4.2,
    reviewCount: 255,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-80/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-80/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-80/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-80/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-80",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0081",
    name: "Blockchain & Web3 Enterprise Engine 81",
    slug: "api-catalog-service-81",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 7",
    rating: 4.3,
    reviewCount: 258,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-81/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-81/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-81/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-81/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-81",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0082",
    name: "IoT & Telematics Enterprise Engine 82",
    slug: "api-catalog-service-82",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 8",
    rating: 4.4,
    reviewCount: 261,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-82/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-82/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-82/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-82/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-82",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0083",
    name: "Media & Video Enterprise Engine 83",
    slug: "api-catalog-service-83",
    category: "Media & Video",
    providerName: "Provider Global Corp 9",
    rating: 4.5,
    reviewCount: 264,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-83/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-83/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-83/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-83/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-83",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0084",
    name: "Financial Markets Enterprise Engine 84",
    slug: "api-catalog-service-84",
    category: "Financial Markets",
    providerName: "Provider Global Corp 10",
    rating: 4.6,
    reviewCount: 267,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-84/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-84/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-84/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-84/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-84",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0085",
    name: "Artificial Intelligence Enterprise Engine 85",
    slug: "api-catalog-service-85",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 11",
    rating: 4.7,
    reviewCount: 270,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-85/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-85/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-85/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-85/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-85",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0086",
    name: "Cloud Infrastructure Enterprise Engine 86",
    slug: "api-catalog-service-86",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 12",
    rating: 4.8,
    reviewCount: 273,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-86/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-86/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-86/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-86/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-86",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0087",
    name: "Healthcare Informatics Enterprise Engine 87",
    slug: "api-catalog-service-87",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 13",
    rating: 4.9,
    reviewCount: 276,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-87/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-87/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-87/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-87/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-87",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0088",
    name: "Geolocation & Mapping Enterprise Engine 88",
    slug: "api-catalog-service-88",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 14",
    rating: 4.2,
    reviewCount: 279,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-88/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-88/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-88/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-88/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-88",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0089",
    name: "Telecom & Messaging Enterprise Engine 89",
    slug: "api-catalog-service-89",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 15",
    rating: 4.3,
    reviewCount: 282,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-89/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-89/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-89/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-89/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-89",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0090",
    name: "E-Commerce & Retail Enterprise Engine 90",
    slug: "api-catalog-service-90",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 16",
    rating: 4.4,
    reviewCount: 285,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-90/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-90/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-90/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-90/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-90",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0091",
    name: "DevOps & CI/CD Enterprise Engine 91",
    slug: "api-catalog-service-91",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 17",
    rating: 4.5,
    reviewCount: 288,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-91/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-91/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-91/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-91/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-91",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0092",
    name: "Cybersecurity Intelligence Enterprise Engine 92",
    slug: "api-catalog-service-92",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 18",
    rating: 4.6,
    reviewCount: 291,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-92/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-92/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-92/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-92/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-92",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0093",
    name: "Blockchain & Web3 Enterprise Engine 93",
    slug: "api-catalog-service-93",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 19",
    rating: 4.7,
    reviewCount: 294,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-93/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-93/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-93/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-93/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-93",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0094",
    name: "IoT & Telematics Enterprise Engine 94",
    slug: "api-catalog-service-94",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 20",
    rating: 4.8,
    reviewCount: 297,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-94/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-94/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-94/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-94/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-94",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0095",
    name: "Media & Video Enterprise Engine 95",
    slug: "api-catalog-service-95",
    category: "Media & Video",
    providerName: "Provider Global Corp 21",
    rating: 4.9,
    reviewCount: 300,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-95/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-95/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-95/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-95/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-95",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0096",
    name: "Financial Markets Enterprise Engine 96",
    slug: "api-catalog-service-96",
    category: "Financial Markets",
    providerName: "Provider Global Corp 22",
    rating: 4.2,
    reviewCount: 303,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-96/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-96/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-96/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-96/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-96",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0097",
    name: "Artificial Intelligence Enterprise Engine 97",
    slug: "api-catalog-service-97",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 23",
    rating: 4.3,
    reviewCount: 306,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-97/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-97/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-97/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-97/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-97",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0098",
    name: "Cloud Infrastructure Enterprise Engine 98",
    slug: "api-catalog-service-98",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 24",
    rating: 4.4,
    reviewCount: 309,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-98/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-98/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-98/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-98/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-98",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0099",
    name: "Healthcare Informatics Enterprise Engine 99",
    slug: "api-catalog-service-99",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 25",
    rating: 4.5,
    reviewCount: 312,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-99/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-99/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-99/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-99/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-99",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0100",
    name: "Geolocation & Mapping Enterprise Engine 100",
    slug: "api-catalog-service-100",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 1",
    rating: 4.6,
    reviewCount: 315,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-100/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-100/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-100/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-100/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-100",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0101",
    name: "Telecom & Messaging Enterprise Engine 101",
    slug: "api-catalog-service-101",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 2",
    rating: 4.7,
    reviewCount: 318,
    averageLatencyMs: 49,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-101/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-101/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-101/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-101/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-101",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0102",
    name: "E-Commerce & Retail Enterprise Engine 102",
    slug: "api-catalog-service-102",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 3",
    rating: 4.8,
    reviewCount: 321,
    averageLatencyMs: 50,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-102/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-102/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-102/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-102/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-102",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0103",
    name: "DevOps & CI/CD Enterprise Engine 103",
    slug: "api-catalog-service-103",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 4",
    rating: 4.9,
    reviewCount: 324,
    averageLatencyMs: 51,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-103/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-103/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-103/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-103/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-103",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0104",
    name: "Cybersecurity Intelligence Enterprise Engine 104",
    slug: "api-catalog-service-104",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 5",
    rating: 4.2,
    reviewCount: 327,
    averageLatencyMs: 52,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-104/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-104/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-104/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-104/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-104",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0105",
    name: "Blockchain & Web3 Enterprise Engine 105",
    slug: "api-catalog-service-105",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 6",
    rating: 4.3,
    reviewCount: 330,
    averageLatencyMs: 18,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-105/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-105/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-105/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-105/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-105",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0106",
    name: "IoT & Telematics Enterprise Engine 106",
    slug: "api-catalog-service-106",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 7",
    rating: 4.4,
    reviewCount: 333,
    averageLatencyMs: 19,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-106/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-106/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-106/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-106/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-106",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0107",
    name: "Media & Video Enterprise Engine 107",
    slug: "api-catalog-service-107",
    category: "Media & Video",
    providerName: "Provider Global Corp 8",
    rating: 4.5,
    reviewCount: 336,
    averageLatencyMs: 20,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-107/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-107/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-107/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-107/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-107",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0108",
    name: "Financial Markets Enterprise Engine 108",
    slug: "api-catalog-service-108",
    category: "Financial Markets",
    providerName: "Provider Global Corp 9",
    rating: 4.6,
    reviewCount: 339,
    averageLatencyMs: 21,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-108/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-108/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-108/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-108/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-108",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0109",
    name: "Artificial Intelligence Enterprise Engine 109",
    slug: "api-catalog-service-109",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 10",
    rating: 4.7,
    reviewCount: 342,
    averageLatencyMs: 22,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-109/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-109/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-109/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-109/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-109",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0110",
    name: "Cloud Infrastructure Enterprise Engine 110",
    slug: "api-catalog-service-110",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 11",
    rating: 4.8,
    reviewCount: 345,
    averageLatencyMs: 23,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-110/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-110/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-110/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-110/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-110",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0111",
    name: "Healthcare Informatics Enterprise Engine 111",
    slug: "api-catalog-service-111",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 12",
    rating: 4.9,
    reviewCount: 348,
    averageLatencyMs: 24,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-111/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-111/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-111/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-111/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-111",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0112",
    name: "Geolocation & Mapping Enterprise Engine 112",
    slug: "api-catalog-service-112",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 13",
    rating: 4.2,
    reviewCount: 351,
    averageLatencyMs: 25,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-112/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-112/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-112/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-112/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-112",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0113",
    name: "Telecom & Messaging Enterprise Engine 113",
    slug: "api-catalog-service-113",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 14",
    rating: 4.3,
    reviewCount: 354,
    averageLatencyMs: 26,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-113/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-113/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-113/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-113/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-113",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0114",
    name: "E-Commerce & Retail Enterprise Engine 114",
    slug: "api-catalog-service-114",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 15",
    rating: 4.4,
    reviewCount: 357,
    averageLatencyMs: 27,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-114/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-114/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-114/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-114/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-114",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0115",
    name: "DevOps & CI/CD Enterprise Engine 115",
    slug: "api-catalog-service-115",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 16",
    rating: 4.5,
    reviewCount: 360,
    averageLatencyMs: 28,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-115/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-115/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-115/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-115/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-115",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0116",
    name: "Cybersecurity Intelligence Enterprise Engine 116",
    slug: "api-catalog-service-116",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 17",
    rating: 4.6,
    reviewCount: 363,
    averageLatencyMs: 29,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-116/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-116/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-116/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-116/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-116",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0117",
    name: "Blockchain & Web3 Enterprise Engine 117",
    slug: "api-catalog-service-117",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 18",
    rating: 4.7,
    reviewCount: 366,
    averageLatencyMs: 30,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-117/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-117/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-117/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-117/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-117",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0118",
    name: "IoT & Telematics Enterprise Engine 118",
    slug: "api-catalog-service-118",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 19",
    rating: 4.8,
    reviewCount: 369,
    averageLatencyMs: 31,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-118/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-118/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-118/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-118/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-118",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0119",
    name: "Media & Video Enterprise Engine 119",
    slug: "api-catalog-service-119",
    category: "Media & Video",
    providerName: "Provider Global Corp 20",
    rating: 4.9,
    reviewCount: 372,
    averageLatencyMs: 32,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-119/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-119/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-119/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-119/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-119",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0120",
    name: "Financial Markets Enterprise Engine 120",
    slug: "api-catalog-service-120",
    category: "Financial Markets",
    providerName: "Provider Global Corp 21",
    rating: 4.2,
    reviewCount: 375,
    averageLatencyMs: 33,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-120/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-120/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-120/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-120/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-120",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0121",
    name: "Artificial Intelligence Enterprise Engine 121",
    slug: "api-catalog-service-121",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 22",
    rating: 4.3,
    reviewCount: 378,
    averageLatencyMs: 34,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-121/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-121/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-121/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-121/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-121",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0122",
    name: "Cloud Infrastructure Enterprise Engine 122",
    slug: "api-catalog-service-122",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 23",
    rating: 4.4,
    reviewCount: 381,
    averageLatencyMs: 35,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-122/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-122/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-122/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-122/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-122",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0123",
    name: "Healthcare Informatics Enterprise Engine 123",
    slug: "api-catalog-service-123",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 24",
    rating: 4.5,
    reviewCount: 384,
    averageLatencyMs: 36,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-123/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-123/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-123/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-123/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-123",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0124",
    name: "Geolocation & Mapping Enterprise Engine 124",
    slug: "api-catalog-service-124",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 25",
    rating: 4.6,
    reviewCount: 387,
    averageLatencyMs: 37,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-124/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-124/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-124/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-124/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-124",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0125",
    name: "Telecom & Messaging Enterprise Engine 125",
    slug: "api-catalog-service-125",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 1",
    rating: 4.7,
    reviewCount: 390,
    averageLatencyMs: 38,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-125/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-125/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-125/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-125/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-125",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0126",
    name: "E-Commerce & Retail Enterprise Engine 126",
    slug: "api-catalog-service-126",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 2",
    rating: 4.8,
    reviewCount: 393,
    averageLatencyMs: 39,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-126/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-126/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-126/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-126/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-126",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0127",
    name: "DevOps & CI/CD Enterprise Engine 127",
    slug: "api-catalog-service-127",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 3",
    rating: 4.9,
    reviewCount: 396,
    averageLatencyMs: 40,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-127/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-127/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-127/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-127/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-127",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0128",
    name: "Cybersecurity Intelligence Enterprise Engine 128",
    slug: "api-catalog-service-128",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 4",
    rating: 4.2,
    reviewCount: 399,
    averageLatencyMs: 41,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-128/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-128/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-128/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-128/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-128",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0129",
    name: "Blockchain & Web3 Enterprise Engine 129",
    slug: "api-catalog-service-129",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 5",
    rating: 4.3,
    reviewCount: 402,
    averageLatencyMs: 42,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-129/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-129/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-129/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-129/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-129",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0130",
    name: "IoT & Telematics Enterprise Engine 130",
    slug: "api-catalog-service-130",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 6",
    rating: 4.4,
    reviewCount: 405,
    averageLatencyMs: 43,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-130/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-130/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-130/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-130/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-130",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0131",
    name: "Media & Video Enterprise Engine 131",
    slug: "api-catalog-service-131",
    category: "Media & Video",
    providerName: "Provider Global Corp 7",
    rating: 4.5,
    reviewCount: 408,
    averageLatencyMs: 44,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-131/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-131/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-131/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-131/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-131",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0132",
    name: "Financial Markets Enterprise Engine 132",
    slug: "api-catalog-service-132",
    category: "Financial Markets",
    providerName: "Provider Global Corp 8",
    rating: 4.6,
    reviewCount: 411,
    averageLatencyMs: 45,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-132/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-132/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-132/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-132/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-132",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0133",
    name: "Artificial Intelligence Enterprise Engine 133",
    slug: "api-catalog-service-133",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 9",
    rating: 4.7,
    reviewCount: 414,
    averageLatencyMs: 46,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-133/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-133/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-133/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-133/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-133",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0134",
    name: "Cloud Infrastructure Enterprise Engine 134",
    slug: "api-catalog-service-134",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 10",
    rating: 4.8,
    reviewCount: 417,
    averageLatencyMs: 47,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-134/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-134/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-134/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-134/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-134",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0135",
    name: "Healthcare Informatics Enterprise Engine 135",
    slug: "api-catalog-service-135",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 11",
    rating: 4.9,
    reviewCount: 420,
    averageLatencyMs: 48,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-135/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-135/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-135/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-135/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-135",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0136",
    name: "Geolocation & Mapping Enterprise Engine 136",
    slug: "api-catalog-service-136",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 12",
    rating: 4.2,
    reviewCount: 423,
    averageLatencyMs: 49,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-136/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-136/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-136/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-136/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-136",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0137",
    name: "Telecom & Messaging Enterprise Engine 137",
    slug: "api-catalog-service-137",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 13",
    rating: 4.3,
    reviewCount: 426,
    averageLatencyMs: 50,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-137/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-137/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-137/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-137/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-137",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0138",
    name: "E-Commerce & Retail Enterprise Engine 138",
    slug: "api-catalog-service-138",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 14",
    rating: 4.4,
    reviewCount: 429,
    averageLatencyMs: 51,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-138/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-138/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-138/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-138/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-138",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0139",
    name: "DevOps & CI/CD Enterprise Engine 139",
    slug: "api-catalog-service-139",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 15",
    rating: 4.5,
    reviewCount: 432,
    averageLatencyMs: 52,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-139/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-139/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-139/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-139/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-139",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0140",
    name: "Cybersecurity Intelligence Enterprise Engine 140",
    slug: "api-catalog-service-140",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 16",
    rating: 4.6,
    reviewCount: 435,
    averageLatencyMs: 18,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-140/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-140/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-140/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-140/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-140",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0141",
    name: "Blockchain & Web3 Enterprise Engine 141",
    slug: "api-catalog-service-141",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 17",
    rating: 4.7,
    reviewCount: 438,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-141/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-141/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-141/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-141/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-141",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0142",
    name: "IoT & Telematics Enterprise Engine 142",
    slug: "api-catalog-service-142",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 18",
    rating: 4.8,
    reviewCount: 441,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-142/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-142/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-142/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-142/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-142",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0143",
    name: "Media & Video Enterprise Engine 143",
    slug: "api-catalog-service-143",
    category: "Media & Video",
    providerName: "Provider Global Corp 19",
    rating: 4.9,
    reviewCount: 444,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-143/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-143/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-143/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-143/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-143",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0144",
    name: "Financial Markets Enterprise Engine 144",
    slug: "api-catalog-service-144",
    category: "Financial Markets",
    providerName: "Provider Global Corp 20",
    rating: 4.2,
    reviewCount: 447,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-144/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-144/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-144/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-144/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-144",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0145",
    name: "Artificial Intelligence Enterprise Engine 145",
    slug: "api-catalog-service-145",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 21",
    rating: 4.3,
    reviewCount: 450,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-145/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-145/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-145/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-145/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-145",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0146",
    name: "Cloud Infrastructure Enterprise Engine 146",
    slug: "api-catalog-service-146",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 22",
    rating: 4.4,
    reviewCount: 453,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-146/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-146/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-146/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-146/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-146",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0147",
    name: "Healthcare Informatics Enterprise Engine 147",
    slug: "api-catalog-service-147",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 23",
    rating: 4.5,
    reviewCount: 456,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-147/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-147/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-147/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-147/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-147",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0148",
    name: "Geolocation & Mapping Enterprise Engine 148",
    slug: "api-catalog-service-148",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 24",
    rating: 4.6,
    reviewCount: 459,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-148/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-148/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-148/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-148/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-148",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0149",
    name: "Telecom & Messaging Enterprise Engine 149",
    slug: "api-catalog-service-149",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 25",
    rating: 4.7,
    reviewCount: 462,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-149/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-149/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-149/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-149/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-149",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0150",
    name: "E-Commerce & Retail Enterprise Engine 150",
    slug: "api-catalog-service-150",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 1",
    rating: 4.8,
    reviewCount: 465,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-150/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-150/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-150/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-150/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-150",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0151",
    name: "DevOps & CI/CD Enterprise Engine 151",
    slug: "api-catalog-service-151",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 2",
    rating: 4.9,
    reviewCount: 468,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-151/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-151/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-151/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-151/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-151",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0152",
    name: "Cybersecurity Intelligence Enterprise Engine 152",
    slug: "api-catalog-service-152",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 3",
    rating: 4.2,
    reviewCount: 471,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-152/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-152/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-152/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-152/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-152",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0153",
    name: "Blockchain & Web3 Enterprise Engine 153",
    slug: "api-catalog-service-153",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 4",
    rating: 4.3,
    reviewCount: 474,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-153/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-153/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-153/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-153/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-153",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0154",
    name: "IoT & Telematics Enterprise Engine 154",
    slug: "api-catalog-service-154",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 5",
    rating: 4.4,
    reviewCount: 477,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-154/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-154/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-154/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-154/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-154",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0155",
    name: "Media & Video Enterprise Engine 155",
    slug: "api-catalog-service-155",
    category: "Media & Video",
    providerName: "Provider Global Corp 6",
    rating: 4.5,
    reviewCount: 480,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-155/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-155/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-155/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-155/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-155",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0156",
    name: "Financial Markets Enterprise Engine 156",
    slug: "api-catalog-service-156",
    category: "Financial Markets",
    providerName: "Provider Global Corp 7",
    rating: 4.6,
    reviewCount: 483,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-156/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-156/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-156/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-156/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-156",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0157",
    name: "Artificial Intelligence Enterprise Engine 157",
    slug: "api-catalog-service-157",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 8",
    rating: 4.7,
    reviewCount: 486,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-157/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-157/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-157/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-157/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-157",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0158",
    name: "Cloud Infrastructure Enterprise Engine 158",
    slug: "api-catalog-service-158",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 9",
    rating: 4.8,
    reviewCount: 489,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-158/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-158/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-158/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-158/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-158",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0159",
    name: "Healthcare Informatics Enterprise Engine 159",
    slug: "api-catalog-service-159",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 10",
    rating: 4.9,
    reviewCount: 492,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-159/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-159/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-159/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-159/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-159",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0160",
    name: "Geolocation & Mapping Enterprise Engine 160",
    slug: "api-catalog-service-160",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 11",
    rating: 4.2,
    reviewCount: 495,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-160/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-160/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-160/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-160/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-160",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0161",
    name: "Telecom & Messaging Enterprise Engine 161",
    slug: "api-catalog-service-161",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 12",
    rating: 4.3,
    reviewCount: 498,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-161/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-161/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-161/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-161/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-161",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0162",
    name: "E-Commerce & Retail Enterprise Engine 162",
    slug: "api-catalog-service-162",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 13",
    rating: 4.4,
    reviewCount: 501,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-162/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-162/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-162/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-162/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-162",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0163",
    name: "DevOps & CI/CD Enterprise Engine 163",
    slug: "api-catalog-service-163",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 14",
    rating: 4.5,
    reviewCount: 504,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-163/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-163/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-163/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-163/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-163",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0164",
    name: "Cybersecurity Intelligence Enterprise Engine 164",
    slug: "api-catalog-service-164",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 15",
    rating: 4.6,
    reviewCount: 507,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-164/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-164/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-164/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-164/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-164",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0165",
    name: "Blockchain & Web3 Enterprise Engine 165",
    slug: "api-catalog-service-165",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 16",
    rating: 4.7,
    reviewCount: 510,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-165/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-165/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-165/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-165/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-165",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0166",
    name: "IoT & Telematics Enterprise Engine 166",
    slug: "api-catalog-service-166",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 17",
    rating: 4.8,
    reviewCount: 513,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-166/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-166/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-166/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-166/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-166",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0167",
    name: "Media & Video Enterprise Engine 167",
    slug: "api-catalog-service-167",
    category: "Media & Video",
    providerName: "Provider Global Corp 18",
    rating: 4.9,
    reviewCount: 516,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-167/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-167/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-167/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-167/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-167",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0168",
    name: "Financial Markets Enterprise Engine 168",
    slug: "api-catalog-service-168",
    category: "Financial Markets",
    providerName: "Provider Global Corp 19",
    rating: 4.2,
    reviewCount: 519,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-168/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-168/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-168/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-168/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-168",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0169",
    name: "Artificial Intelligence Enterprise Engine 169",
    slug: "api-catalog-service-169",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 20",
    rating: 4.3,
    reviewCount: 522,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-169/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-169/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-169/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-169/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-169",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0170",
    name: "Cloud Infrastructure Enterprise Engine 170",
    slug: "api-catalog-service-170",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 21",
    rating: 4.4,
    reviewCount: 525,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-170/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-170/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-170/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-170/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-170",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0171",
    name: "Healthcare Informatics Enterprise Engine 171",
    slug: "api-catalog-service-171",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 22",
    rating: 4.5,
    reviewCount: 528,
    averageLatencyMs: 49,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-171/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-171/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-171/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-171/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-171",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0172",
    name: "Geolocation & Mapping Enterprise Engine 172",
    slug: "api-catalog-service-172",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 23",
    rating: 4.6,
    reviewCount: 531,
    averageLatencyMs: 50,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-172/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-172/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-172/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-172/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-172",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0173",
    name: "Telecom & Messaging Enterprise Engine 173",
    slug: "api-catalog-service-173",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 24",
    rating: 4.7,
    reviewCount: 534,
    averageLatencyMs: 51,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-173/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-173/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-173/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-173/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-173",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0174",
    name: "E-Commerce & Retail Enterprise Engine 174",
    slug: "api-catalog-service-174",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 25",
    rating: 4.8,
    reviewCount: 537,
    averageLatencyMs: 52,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-174/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-174/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-174/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-174/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-174",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0175",
    name: "DevOps & CI/CD Enterprise Engine 175",
    slug: "api-catalog-service-175",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 1",
    rating: 4.9,
    reviewCount: 540,
    averageLatencyMs: 18,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-175/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-175/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-175/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-175/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-175",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0176",
    name: "Cybersecurity Intelligence Enterprise Engine 176",
    slug: "api-catalog-service-176",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 2",
    rating: 4.2,
    reviewCount: 543,
    averageLatencyMs: 19,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-176/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-176/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-176/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-176/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-176",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0177",
    name: "Blockchain & Web3 Enterprise Engine 177",
    slug: "api-catalog-service-177",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 3",
    rating: 4.3,
    reviewCount: 546,
    averageLatencyMs: 20,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-177/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-177/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-177/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-177/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-177",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0178",
    name: "IoT & Telematics Enterprise Engine 178",
    slug: "api-catalog-service-178",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 4",
    rating: 4.4,
    reviewCount: 549,
    averageLatencyMs: 21,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-178/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-178/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-178/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-178/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-178",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0179",
    name: "Media & Video Enterprise Engine 179",
    slug: "api-catalog-service-179",
    category: "Media & Video",
    providerName: "Provider Global Corp 5",
    rating: 4.5,
    reviewCount: 552,
    averageLatencyMs: 22,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-179/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-179/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-179/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-179/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-179",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0180",
    name: "Financial Markets Enterprise Engine 180",
    slug: "api-catalog-service-180",
    category: "Financial Markets",
    providerName: "Provider Global Corp 6",
    rating: 4.6,
    reviewCount: 555,
    averageLatencyMs: 23,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-180/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-180/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-180/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-180/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-180",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0181",
    name: "Artificial Intelligence Enterprise Engine 181",
    slug: "api-catalog-service-181",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 7",
    rating: 4.7,
    reviewCount: 558,
    averageLatencyMs: 24,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-181/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-181/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-181/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-181/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-181",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0182",
    name: "Cloud Infrastructure Enterprise Engine 182",
    slug: "api-catalog-service-182",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 8",
    rating: 4.8,
    reviewCount: 561,
    averageLatencyMs: 25,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-182/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-182/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-182/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-182/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-182",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0183",
    name: "Healthcare Informatics Enterprise Engine 183",
    slug: "api-catalog-service-183",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 9",
    rating: 4.9,
    reviewCount: 564,
    averageLatencyMs: 26,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-183/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-183/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-183/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-183/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-183",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0184",
    name: "Geolocation & Mapping Enterprise Engine 184",
    slug: "api-catalog-service-184",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 10",
    rating: 4.2,
    reviewCount: 567,
    averageLatencyMs: 27,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-184/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-184/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-184/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-184/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-184",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0185",
    name: "Telecom & Messaging Enterprise Engine 185",
    slug: "api-catalog-service-185",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 11",
    rating: 4.3,
    reviewCount: 570,
    averageLatencyMs: 28,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-185/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-185/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-185/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-185/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-185",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0186",
    name: "E-Commerce & Retail Enterprise Engine 186",
    slug: "api-catalog-service-186",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 12",
    rating: 4.4,
    reviewCount: 573,
    averageLatencyMs: 29,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-186/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-186/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-186/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-186/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-186",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0187",
    name: "DevOps & CI/CD Enterprise Engine 187",
    slug: "api-catalog-service-187",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 13",
    rating: 4.5,
    reviewCount: 576,
    averageLatencyMs: 30,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-187/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-187/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-187/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-187/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-187",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0188",
    name: "Cybersecurity Intelligence Enterprise Engine 188",
    slug: "api-catalog-service-188",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 14",
    rating: 4.6,
    reviewCount: 579,
    averageLatencyMs: 31,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-188/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-188/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-188/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-188/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-188",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0189",
    name: "Blockchain & Web3 Enterprise Engine 189",
    slug: "api-catalog-service-189",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 15",
    rating: 4.7,
    reviewCount: 582,
    averageLatencyMs: 32,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-189/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-189/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-189/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-189/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-189",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0190",
    name: "IoT & Telematics Enterprise Engine 190",
    slug: "api-catalog-service-190",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 16",
    rating: 4.8,
    reviewCount: 585,
    averageLatencyMs: 33,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-190/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-190/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-190/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-190/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-190",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0191",
    name: "Media & Video Enterprise Engine 191",
    slug: "api-catalog-service-191",
    category: "Media & Video",
    providerName: "Provider Global Corp 17",
    rating: 4.9,
    reviewCount: 588,
    averageLatencyMs: 34,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-191/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-191/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-191/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-191/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-191",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0192",
    name: "Financial Markets Enterprise Engine 192",
    slug: "api-catalog-service-192",
    category: "Financial Markets",
    providerName: "Provider Global Corp 18",
    rating: 4.2,
    reviewCount: 591,
    averageLatencyMs: 35,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-192/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-192/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-192/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-192/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-192",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0193",
    name: "Artificial Intelligence Enterprise Engine 193",
    slug: "api-catalog-service-193",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 19",
    rating: 4.3,
    reviewCount: 594,
    averageLatencyMs: 36,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-193/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-193/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-193/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-193/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-193",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0194",
    name: "Cloud Infrastructure Enterprise Engine 194",
    slug: "api-catalog-service-194",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 20",
    rating: 4.4,
    reviewCount: 597,
    averageLatencyMs: 37,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-194/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-194/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-194/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-194/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-194",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0195",
    name: "Healthcare Informatics Enterprise Engine 195",
    slug: "api-catalog-service-195",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 21",
    rating: 4.5,
    reviewCount: 600,
    averageLatencyMs: 38,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-195/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-195/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-195/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-195/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-195",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0196",
    name: "Geolocation & Mapping Enterprise Engine 196",
    slug: "api-catalog-service-196",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 22",
    rating: 4.6,
    reviewCount: 603,
    averageLatencyMs: 39,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-196/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-196/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-196/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-196/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-196",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0197",
    name: "Telecom & Messaging Enterprise Engine 197",
    slug: "api-catalog-service-197",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 23",
    rating: 4.7,
    reviewCount: 606,
    averageLatencyMs: 40,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-197/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-197/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-197/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-197/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-197",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0198",
    name: "E-Commerce & Retail Enterprise Engine 198",
    slug: "api-catalog-service-198",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 24",
    rating: 4.8,
    reviewCount: 609,
    averageLatencyMs: 41,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-198/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-198/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-198/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-198/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-198",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0199",
    name: "DevOps & CI/CD Enterprise Engine 199",
    slug: "api-catalog-service-199",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 25",
    rating: 4.9,
    reviewCount: 612,
    averageLatencyMs: 42,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-199/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-199/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-199/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-199/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-199",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0200",
    name: "Cybersecurity Intelligence Enterprise Engine 200",
    slug: "api-catalog-service-200",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 1",
    rating: 4.2,
    reviewCount: 615,
    averageLatencyMs: 43,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-200/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-200/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-200/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-200/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-200",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0201",
    name: "Blockchain & Web3 Enterprise Engine 201",
    slug: "api-catalog-service-201",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 2",
    rating: 4.3,
    reviewCount: 618,
    averageLatencyMs: 44,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-201/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-201/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-201/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-201/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-201",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0202",
    name: "IoT & Telematics Enterprise Engine 202",
    slug: "api-catalog-service-202",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 3",
    rating: 4.4,
    reviewCount: 621,
    averageLatencyMs: 45,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-202/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-202/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-202/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-202/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-202",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0203",
    name: "Media & Video Enterprise Engine 203",
    slug: "api-catalog-service-203",
    category: "Media & Video",
    providerName: "Provider Global Corp 4",
    rating: 4.5,
    reviewCount: 624,
    averageLatencyMs: 46,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-203/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-203/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-203/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-203/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-203",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0204",
    name: "Financial Markets Enterprise Engine 204",
    slug: "api-catalog-service-204",
    category: "Financial Markets",
    providerName: "Provider Global Corp 5",
    rating: 4.6,
    reviewCount: 627,
    averageLatencyMs: 47,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-204/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-204/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-204/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-204/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-204",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0205",
    name: "Artificial Intelligence Enterprise Engine 205",
    slug: "api-catalog-service-205",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 6",
    rating: 4.7,
    reviewCount: 630,
    averageLatencyMs: 48,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-205/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-205/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-205/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-205/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-205",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0206",
    name: "Cloud Infrastructure Enterprise Engine 206",
    slug: "api-catalog-service-206",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 7",
    rating: 4.8,
    reviewCount: 633,
    averageLatencyMs: 49,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-206/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-206/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-206/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-206/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-206",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0207",
    name: "Healthcare Informatics Enterprise Engine 207",
    slug: "api-catalog-service-207",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 8",
    rating: 4.9,
    reviewCount: 636,
    averageLatencyMs: 50,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-207/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-207/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-207/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-207/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-207",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0208",
    name: "Geolocation & Mapping Enterprise Engine 208",
    slug: "api-catalog-service-208",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 9",
    rating: 4.2,
    reviewCount: 639,
    averageLatencyMs: 51,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-208/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-208/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-208/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-208/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-208",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0209",
    name: "Telecom & Messaging Enterprise Engine 209",
    slug: "api-catalog-service-209",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 10",
    rating: 4.3,
    reviewCount: 642,
    averageLatencyMs: 52,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-209/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-209/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-209/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-209/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-209",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0210",
    name: "E-Commerce & Retail Enterprise Engine 210",
    slug: "api-catalog-service-210",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 11",
    rating: 4.4,
    reviewCount: 645,
    averageLatencyMs: 18,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-210/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-210/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-210/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-210/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-210",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0211",
    name: "DevOps & CI/CD Enterprise Engine 211",
    slug: "api-catalog-service-211",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 12",
    rating: 4.5,
    reviewCount: 648,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-211/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-211/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-211/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-211/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-211",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0212",
    name: "Cybersecurity Intelligence Enterprise Engine 212",
    slug: "api-catalog-service-212",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 13",
    rating: 4.6,
    reviewCount: 651,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-212/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-212/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-212/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-212/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-212",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0213",
    name: "Blockchain & Web3 Enterprise Engine 213",
    slug: "api-catalog-service-213",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 14",
    rating: 4.7,
    reviewCount: 654,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-213/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-213/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-213/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-213/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-213",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0214",
    name: "IoT & Telematics Enterprise Engine 214",
    slug: "api-catalog-service-214",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 15",
    rating: 4.8,
    reviewCount: 657,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-214/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-214/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-214/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-214/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-214",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0215",
    name: "Media & Video Enterprise Engine 215",
    slug: "api-catalog-service-215",
    category: "Media & Video",
    providerName: "Provider Global Corp 16",
    rating: 4.9,
    reviewCount: 660,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-215/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-215/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-215/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-215/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-215",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0216",
    name: "Financial Markets Enterprise Engine 216",
    slug: "api-catalog-service-216",
    category: "Financial Markets",
    providerName: "Provider Global Corp 17",
    rating: 4.2,
    reviewCount: 663,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-216/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-216/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-216/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-216/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-216",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0217",
    name: "Artificial Intelligence Enterprise Engine 217",
    slug: "api-catalog-service-217",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 18",
    rating: 4.3,
    reviewCount: 666,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-217/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-217/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-217/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-217/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-217",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0218",
    name: "Cloud Infrastructure Enterprise Engine 218",
    slug: "api-catalog-service-218",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 19",
    rating: 4.4,
    reviewCount: 669,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-218/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-218/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-218/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-218/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-218",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0219",
    name: "Healthcare Informatics Enterprise Engine 219",
    slug: "api-catalog-service-219",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 20",
    rating: 4.5,
    reviewCount: 672,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-219/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-219/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-219/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-219/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-219",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0220",
    name: "Geolocation & Mapping Enterprise Engine 220",
    slug: "api-catalog-service-220",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 21",
    rating: 4.6,
    reviewCount: 675,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-220/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-220/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-220/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-220/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-220",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0221",
    name: "Telecom & Messaging Enterprise Engine 221",
    slug: "api-catalog-service-221",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 22",
    rating: 4.7,
    reviewCount: 678,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-221/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-221/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-221/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-221/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-221",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0222",
    name: "E-Commerce & Retail Enterprise Engine 222",
    slug: "api-catalog-service-222",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 23",
    rating: 4.8,
    reviewCount: 681,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-222/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-222/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-222/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-222/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-222",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0223",
    name: "DevOps & CI/CD Enterprise Engine 223",
    slug: "api-catalog-service-223",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 24",
    rating: 4.9,
    reviewCount: 684,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-223/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-223/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-223/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-223/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-223",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0224",
    name: "Cybersecurity Intelligence Enterprise Engine 224",
    slug: "api-catalog-service-224",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 25",
    rating: 4.2,
    reviewCount: 687,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-224/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-224/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-224/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-224/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-224",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0225",
    name: "Blockchain & Web3 Enterprise Engine 225",
    slug: "api-catalog-service-225",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 1",
    rating: 4.3,
    reviewCount: 690,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-225/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-225/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-225/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-225/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-225",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0226",
    name: "IoT & Telematics Enterprise Engine 226",
    slug: "api-catalog-service-226",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 2",
    rating: 4.4,
    reviewCount: 693,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-226/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-226/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-226/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-226/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-226",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0227",
    name: "Media & Video Enterprise Engine 227",
    slug: "api-catalog-service-227",
    category: "Media & Video",
    providerName: "Provider Global Corp 3",
    rating: 4.5,
    reviewCount: 696,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-227/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-227/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-227/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-227/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-227",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0228",
    name: "Financial Markets Enterprise Engine 228",
    slug: "api-catalog-service-228",
    category: "Financial Markets",
    providerName: "Provider Global Corp 4",
    rating: 4.6,
    reviewCount: 699,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-228/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-228/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-228/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-228/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-228",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0229",
    name: "Artificial Intelligence Enterprise Engine 229",
    slug: "api-catalog-service-229",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 5",
    rating: 4.7,
    reviewCount: 702,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-229/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-229/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-229/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-229/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-229",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0230",
    name: "Cloud Infrastructure Enterprise Engine 230",
    slug: "api-catalog-service-230",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 6",
    rating: 4.8,
    reviewCount: 705,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-230/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-230/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-230/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-230/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-230",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0231",
    name: "Healthcare Informatics Enterprise Engine 231",
    slug: "api-catalog-service-231",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 7",
    rating: 4.9,
    reviewCount: 708,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-231/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-231/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-231/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-231/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-231",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0232",
    name: "Geolocation & Mapping Enterprise Engine 232",
    slug: "api-catalog-service-232",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 8",
    rating: 4.2,
    reviewCount: 711,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-232/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-232/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-232/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-232/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-232",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0233",
    name: "Telecom & Messaging Enterprise Engine 233",
    slug: "api-catalog-service-233",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 9",
    rating: 4.3,
    reviewCount: 714,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-233/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-233/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-233/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-233/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-233",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0234",
    name: "E-Commerce & Retail Enterprise Engine 234",
    slug: "api-catalog-service-234",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 10",
    rating: 4.4,
    reviewCount: 717,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-234/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-234/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-234/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-234/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-234",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0235",
    name: "DevOps & CI/CD Enterprise Engine 235",
    slug: "api-catalog-service-235",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 11",
    rating: 4.5,
    reviewCount: 720,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-235/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-235/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-235/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-235/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-235",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0236",
    name: "Cybersecurity Intelligence Enterprise Engine 236",
    slug: "api-catalog-service-236",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 12",
    rating: 4.6,
    reviewCount: 723,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-236/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-236/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-236/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-236/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-236",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0237",
    name: "Blockchain & Web3 Enterprise Engine 237",
    slug: "api-catalog-service-237",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 13",
    rating: 4.7,
    reviewCount: 726,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-237/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-237/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-237/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-237/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-237",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0238",
    name: "IoT & Telematics Enterprise Engine 238",
    slug: "api-catalog-service-238",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 14",
    rating: 4.8,
    reviewCount: 729,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-238/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-238/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-238/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-238/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-238",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0239",
    name: "Media & Video Enterprise Engine 239",
    slug: "api-catalog-service-239",
    category: "Media & Video",
    providerName: "Provider Global Corp 15",
    rating: 4.9,
    reviewCount: 732,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-239/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-239/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-239/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-239/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-239",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0240",
    name: "Financial Markets Enterprise Engine 240",
    slug: "api-catalog-service-240",
    category: "Financial Markets",
    providerName: "Provider Global Corp 16",
    rating: 4.2,
    reviewCount: 735,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-240/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-240/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-240/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-240/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-240",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0241",
    name: "Artificial Intelligence Enterprise Engine 241",
    slug: "api-catalog-service-241",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 17",
    rating: 4.3,
    reviewCount: 738,
    averageLatencyMs: 49,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-241/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-241/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-241/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-241/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-241",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0242",
    name: "Cloud Infrastructure Enterprise Engine 242",
    slug: "api-catalog-service-242",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 18",
    rating: 4.4,
    reviewCount: 741,
    averageLatencyMs: 50,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-242/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-242/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-242/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-242/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-242",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0243",
    name: "Healthcare Informatics Enterprise Engine 243",
    slug: "api-catalog-service-243",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 19",
    rating: 4.5,
    reviewCount: 744,
    averageLatencyMs: 51,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-243/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-243/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-243/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-243/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-243",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0244",
    name: "Geolocation & Mapping Enterprise Engine 244",
    slug: "api-catalog-service-244",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 20",
    rating: 4.6,
    reviewCount: 747,
    averageLatencyMs: 52,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-244/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-244/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-244/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-244/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-244",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0245",
    name: "Telecom & Messaging Enterprise Engine 245",
    slug: "api-catalog-service-245",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 21",
    rating: 4.7,
    reviewCount: 750,
    averageLatencyMs: 18,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-245/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-245/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-245/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-245/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-245",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0246",
    name: "E-Commerce & Retail Enterprise Engine 246",
    slug: "api-catalog-service-246",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 22",
    rating: 4.8,
    reviewCount: 753,
    averageLatencyMs: 19,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-246/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-246/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-246/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-246/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-246",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0247",
    name: "DevOps & CI/CD Enterprise Engine 247",
    slug: "api-catalog-service-247",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 23",
    rating: 4.9,
    reviewCount: 756,
    averageLatencyMs: 20,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-247/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-247/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-247/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-247/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-247",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0248",
    name: "Cybersecurity Intelligence Enterprise Engine 248",
    slug: "api-catalog-service-248",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 24",
    rating: 4.2,
    reviewCount: 759,
    averageLatencyMs: 21,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-248/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-248/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-248/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-248/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-248",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0249",
    name: "Blockchain & Web3 Enterprise Engine 249",
    slug: "api-catalog-service-249",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 25",
    rating: 4.3,
    reviewCount: 762,
    averageLatencyMs: 22,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-249/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-249/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-249/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-249/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-249",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0250",
    name: "IoT & Telematics Enterprise Engine 250",
    slug: "api-catalog-service-250",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 1",
    rating: 4.4,
    reviewCount: 765,
    averageLatencyMs: 23,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-250/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-250/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-250/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-250/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-250",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0251",
    name: "Media & Video Enterprise Engine 251",
    slug: "api-catalog-service-251",
    category: "Media & Video",
    providerName: "Provider Global Corp 2",
    rating: 4.5,
    reviewCount: 768,
    averageLatencyMs: 24,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-251/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-251/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-251/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-251/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-251",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0252",
    name: "Financial Markets Enterprise Engine 252",
    slug: "api-catalog-service-252",
    category: "Financial Markets",
    providerName: "Provider Global Corp 3",
    rating: 4.6,
    reviewCount: 771,
    averageLatencyMs: 25,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-252/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-252/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-252/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-252/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-252",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0253",
    name: "Artificial Intelligence Enterprise Engine 253",
    slug: "api-catalog-service-253",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 4",
    rating: 4.7,
    reviewCount: 774,
    averageLatencyMs: 26,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-253/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-253/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-253/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-253/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-253",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0254",
    name: "Cloud Infrastructure Enterprise Engine 254",
    slug: "api-catalog-service-254",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 5",
    rating: 4.8,
    reviewCount: 777,
    averageLatencyMs: 27,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-254/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-254/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-254/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-254/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-254",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0255",
    name: "Healthcare Informatics Enterprise Engine 255",
    slug: "api-catalog-service-255",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 6",
    rating: 4.9,
    reviewCount: 780,
    averageLatencyMs: 28,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-255/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-255/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-255/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-255/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-255",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0256",
    name: "Geolocation & Mapping Enterprise Engine 256",
    slug: "api-catalog-service-256",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 7",
    rating: 4.2,
    reviewCount: 783,
    averageLatencyMs: 29,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-256/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-256/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-256/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-256/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-256",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0257",
    name: "Telecom & Messaging Enterprise Engine 257",
    slug: "api-catalog-service-257",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 8",
    rating: 4.3,
    reviewCount: 786,
    averageLatencyMs: 30,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-257/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-257/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-257/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-257/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-257",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0258",
    name: "E-Commerce & Retail Enterprise Engine 258",
    slug: "api-catalog-service-258",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 9",
    rating: 4.4,
    reviewCount: 789,
    averageLatencyMs: 31,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-258/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-258/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-258/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-258/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-258",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0259",
    name: "DevOps & CI/CD Enterprise Engine 259",
    slug: "api-catalog-service-259",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 10",
    rating: 4.5,
    reviewCount: 792,
    averageLatencyMs: 32,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-259/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-259/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-259/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-259/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-259",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0260",
    name: "Cybersecurity Intelligence Enterprise Engine 260",
    slug: "api-catalog-service-260",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 11",
    rating: 4.6,
    reviewCount: 795,
    averageLatencyMs: 33,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-260/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-260/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-260/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-260/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-260",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0261",
    name: "Blockchain & Web3 Enterprise Engine 261",
    slug: "api-catalog-service-261",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 12",
    rating: 4.7,
    reviewCount: 798,
    averageLatencyMs: 34,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-261/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-261/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-261/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-261/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-261",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0262",
    name: "IoT & Telematics Enterprise Engine 262",
    slug: "api-catalog-service-262",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 13",
    rating: 4.8,
    reviewCount: 801,
    averageLatencyMs: 35,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-262/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-262/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-262/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-262/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-262",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0263",
    name: "Media & Video Enterprise Engine 263",
    slug: "api-catalog-service-263",
    category: "Media & Video",
    providerName: "Provider Global Corp 14",
    rating: 4.9,
    reviewCount: 804,
    averageLatencyMs: 36,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-263/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-263/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-263/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-263/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-263",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0264",
    name: "Financial Markets Enterprise Engine 264",
    slug: "api-catalog-service-264",
    category: "Financial Markets",
    providerName: "Provider Global Corp 15",
    rating: 4.2,
    reviewCount: 807,
    averageLatencyMs: 37,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-264/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-264/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-264/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-264/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-264",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0265",
    name: "Artificial Intelligence Enterprise Engine 265",
    slug: "api-catalog-service-265",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 16",
    rating: 4.3,
    reviewCount: 810,
    averageLatencyMs: 38,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-265/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-265/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-265/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-265/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-265",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0266",
    name: "Cloud Infrastructure Enterprise Engine 266",
    slug: "api-catalog-service-266",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 17",
    rating: 4.4,
    reviewCount: 813,
    averageLatencyMs: 39,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-266/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-266/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-266/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-266/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-266",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0267",
    name: "Healthcare Informatics Enterprise Engine 267",
    slug: "api-catalog-service-267",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 18",
    rating: 4.5,
    reviewCount: 816,
    averageLatencyMs: 40,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-267/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-267/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-267/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-267/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-267",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0268",
    name: "Geolocation & Mapping Enterprise Engine 268",
    slug: "api-catalog-service-268",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 19",
    rating: 4.6,
    reviewCount: 819,
    averageLatencyMs: 41,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-268/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-268/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-268/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-268/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-268",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0269",
    name: "Telecom & Messaging Enterprise Engine 269",
    slug: "api-catalog-service-269",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 20",
    rating: 4.7,
    reviewCount: 822,
    averageLatencyMs: 42,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-269/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-269/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-269/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-269/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-269",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0270",
    name: "E-Commerce & Retail Enterprise Engine 270",
    slug: "api-catalog-service-270",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 21",
    rating: 4.8,
    reviewCount: 825,
    averageLatencyMs: 43,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-270/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-270/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-270/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-270/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-270",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0271",
    name: "DevOps & CI/CD Enterprise Engine 271",
    slug: "api-catalog-service-271",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 22",
    rating: 4.9,
    reviewCount: 828,
    averageLatencyMs: 44,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-271/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-271/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-271/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-271/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-271",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0272",
    name: "Cybersecurity Intelligence Enterprise Engine 272",
    slug: "api-catalog-service-272",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 23",
    rating: 4.2,
    reviewCount: 831,
    averageLatencyMs: 45,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-272/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-272/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-272/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-272/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-272",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0273",
    name: "Blockchain & Web3 Enterprise Engine 273",
    slug: "api-catalog-service-273",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 24",
    rating: 4.3,
    reviewCount: 834,
    averageLatencyMs: 46,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-273/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-273/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-273/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-273/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-273",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0274",
    name: "IoT & Telematics Enterprise Engine 274",
    slug: "api-catalog-service-274",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 25",
    rating: 4.4,
    reviewCount: 837,
    averageLatencyMs: 47,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-274/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-274/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-274/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-274/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-274",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0275",
    name: "Media & Video Enterprise Engine 275",
    slug: "api-catalog-service-275",
    category: "Media & Video",
    providerName: "Provider Global Corp 1",
    rating: 4.5,
    reviewCount: 840,
    averageLatencyMs: 48,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-275/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-275/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-275/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-275/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-275",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0276",
    name: "Financial Markets Enterprise Engine 276",
    slug: "api-catalog-service-276",
    category: "Financial Markets",
    providerName: "Provider Global Corp 2",
    rating: 4.6,
    reviewCount: 843,
    averageLatencyMs: 49,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-276/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-276/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-276/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-276/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-276",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0277",
    name: "Artificial Intelligence Enterprise Engine 277",
    slug: "api-catalog-service-277",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 3",
    rating: 4.7,
    reviewCount: 846,
    averageLatencyMs: 50,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-277/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-277/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-277/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-277/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-277",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0278",
    name: "Cloud Infrastructure Enterprise Engine 278",
    slug: "api-catalog-service-278",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 4",
    rating: 4.8,
    reviewCount: 849,
    averageLatencyMs: 51,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-278/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-278/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-278/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-278/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-278",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0279",
    name: "Healthcare Informatics Enterprise Engine 279",
    slug: "api-catalog-service-279",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 5",
    rating: 4.9,
    reviewCount: 852,
    averageLatencyMs: 52,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-279/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-279/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-279/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-279/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-279",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0280",
    name: "Geolocation & Mapping Enterprise Engine 280",
    slug: "api-catalog-service-280",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 6",
    rating: 4.2,
    reviewCount: 855,
    averageLatencyMs: 18,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-280/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-280/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-280/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-280/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-280",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0281",
    name: "Telecom & Messaging Enterprise Engine 281",
    slug: "api-catalog-service-281",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 7",
    rating: 4.3,
    reviewCount: 858,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-281/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-281/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-281/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-281/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-281",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0282",
    name: "E-Commerce & Retail Enterprise Engine 282",
    slug: "api-catalog-service-282",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 8",
    rating: 4.4,
    reviewCount: 861,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-282/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-282/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-282/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-282/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-282",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0283",
    name: "DevOps & CI/CD Enterprise Engine 283",
    slug: "api-catalog-service-283",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 9",
    rating: 4.5,
    reviewCount: 864,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-283/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-283/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-283/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-283/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-283",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0284",
    name: "Cybersecurity Intelligence Enterprise Engine 284",
    slug: "api-catalog-service-284",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 10",
    rating: 4.6,
    reviewCount: 867,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-284/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-284/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-284/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-284/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-284",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0285",
    name: "Blockchain & Web3 Enterprise Engine 285",
    slug: "api-catalog-service-285",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 11",
    rating: 4.7,
    reviewCount: 870,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-285/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-285/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-285/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-285/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-285",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0286",
    name: "IoT & Telematics Enterprise Engine 286",
    slug: "api-catalog-service-286",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 12",
    rating: 4.8,
    reviewCount: 873,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-286/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-286/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-286/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-286/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-286",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0287",
    name: "Media & Video Enterprise Engine 287",
    slug: "api-catalog-service-287",
    category: "Media & Video",
    providerName: "Provider Global Corp 13",
    rating: 4.9,
    reviewCount: 876,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-287/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-287/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-287/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-287/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-287",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0288",
    name: "Financial Markets Enterprise Engine 288",
    slug: "api-catalog-service-288",
    category: "Financial Markets",
    providerName: "Provider Global Corp 14",
    rating: 4.2,
    reviewCount: 879,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-288/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-288/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-288/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-288/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-288",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0289",
    name: "Artificial Intelligence Enterprise Engine 289",
    slug: "api-catalog-service-289",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 15",
    rating: 4.3,
    reviewCount: 882,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-289/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-289/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-289/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-289/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-289",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0290",
    name: "Cloud Infrastructure Enterprise Engine 290",
    slug: "api-catalog-service-290",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 16",
    rating: 4.4,
    reviewCount: 885,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-290/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-290/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-290/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-290/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-290",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0291",
    name: "Healthcare Informatics Enterprise Engine 291",
    slug: "api-catalog-service-291",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 17",
    rating: 4.5,
    reviewCount: 888,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-291/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-291/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-291/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-291/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-291",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0292",
    name: "Geolocation & Mapping Enterprise Engine 292",
    slug: "api-catalog-service-292",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 18",
    rating: 4.6,
    reviewCount: 891,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-292/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-292/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-292/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-292/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-292",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0293",
    name: "Telecom & Messaging Enterprise Engine 293",
    slug: "api-catalog-service-293",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 19",
    rating: 4.7,
    reviewCount: 894,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-293/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-293/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-293/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-293/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-293",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0294",
    name: "E-Commerce & Retail Enterprise Engine 294",
    slug: "api-catalog-service-294",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 20",
    rating: 4.8,
    reviewCount: 897,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-294/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-294/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-294/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-294/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-294",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0295",
    name: "DevOps & CI/CD Enterprise Engine 295",
    slug: "api-catalog-service-295",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 21",
    rating: 4.9,
    reviewCount: 900,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-295/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-295/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-295/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-295/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-295",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0296",
    name: "Cybersecurity Intelligence Enterprise Engine 296",
    slug: "api-catalog-service-296",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 22",
    rating: 4.2,
    reviewCount: 903,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-296/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-296/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-296/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-296/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-296",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0297",
    name: "Blockchain & Web3 Enterprise Engine 297",
    slug: "api-catalog-service-297",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 23",
    rating: 4.3,
    reviewCount: 906,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-297/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-297/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-297/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-297/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-297",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0298",
    name: "IoT & Telematics Enterprise Engine 298",
    slug: "api-catalog-service-298",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 24",
    rating: 4.4,
    reviewCount: 909,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-298/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-298/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-298/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-298/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-298",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0299",
    name: "Media & Video Enterprise Engine 299",
    slug: "api-catalog-service-299",
    category: "Media & Video",
    providerName: "Provider Global Corp 25",
    rating: 4.5,
    reviewCount: 912,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-299/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-299/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-299/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-299/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-299",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0300",
    name: "Financial Markets Enterprise Engine 300",
    slug: "api-catalog-service-300",
    category: "Financial Markets",
    providerName: "Provider Global Corp 1",
    rating: 4.6,
    reviewCount: 915,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-300/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-300/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-300/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-300/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-300",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0301",
    name: "Artificial Intelligence Enterprise Engine 301",
    slug: "api-catalog-service-301",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 2",
    rating: 4.7,
    reviewCount: 918,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-301/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-301/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-301/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-301/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-301",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0302",
    name: "Cloud Infrastructure Enterprise Engine 302",
    slug: "api-catalog-service-302",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 3",
    rating: 4.8,
    reviewCount: 921,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-302/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-302/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-302/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-302/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-302",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0303",
    name: "Healthcare Informatics Enterprise Engine 303",
    slug: "api-catalog-service-303",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 4",
    rating: 4.9,
    reviewCount: 924,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-303/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-303/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-303/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-303/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-303",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0304",
    name: "Geolocation & Mapping Enterprise Engine 304",
    slug: "api-catalog-service-304",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 5",
    rating: 4.2,
    reviewCount: 927,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-304/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-304/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-304/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-304/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-304",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0305",
    name: "Telecom & Messaging Enterprise Engine 305",
    slug: "api-catalog-service-305",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 6",
    rating: 4.3,
    reviewCount: 930,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-305/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-305/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-305/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-305/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-305",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0306",
    name: "E-Commerce & Retail Enterprise Engine 306",
    slug: "api-catalog-service-306",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 7",
    rating: 4.4,
    reviewCount: 933,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-306/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-306/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-306/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-306/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-306",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0307",
    name: "DevOps & CI/CD Enterprise Engine 307",
    slug: "api-catalog-service-307",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 8",
    rating: 4.5,
    reviewCount: 936,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-307/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-307/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-307/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-307/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-307",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0308",
    name: "Cybersecurity Intelligence Enterprise Engine 308",
    slug: "api-catalog-service-308",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 9",
    rating: 4.6,
    reviewCount: 939,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-308/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-308/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-308/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-308/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-308",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0309",
    name: "Blockchain & Web3 Enterprise Engine 309",
    slug: "api-catalog-service-309",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 10",
    rating: 4.7,
    reviewCount: 942,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-309/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-309/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-309/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-309/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-309",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0310",
    name: "IoT & Telematics Enterprise Engine 310",
    slug: "api-catalog-service-310",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 11",
    rating: 4.8,
    reviewCount: 945,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-310/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-310/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-310/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-310/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-310",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0311",
    name: "Media & Video Enterprise Engine 311",
    slug: "api-catalog-service-311",
    category: "Media & Video",
    providerName: "Provider Global Corp 12",
    rating: 4.9,
    reviewCount: 948,
    averageLatencyMs: 49,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-311/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-311/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-311/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-311/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-311",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0312",
    name: "Financial Markets Enterprise Engine 312",
    slug: "api-catalog-service-312",
    category: "Financial Markets",
    providerName: "Provider Global Corp 13",
    rating: 4.2,
    reviewCount: 951,
    averageLatencyMs: 50,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-312/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-312/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-312/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-312/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-312",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0313",
    name: "Artificial Intelligence Enterprise Engine 313",
    slug: "api-catalog-service-313",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 14",
    rating: 4.3,
    reviewCount: 954,
    averageLatencyMs: 51,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-313/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-313/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-313/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-313/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-313",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0314",
    name: "Cloud Infrastructure Enterprise Engine 314",
    slug: "api-catalog-service-314",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 15",
    rating: 4.4,
    reviewCount: 957,
    averageLatencyMs: 52,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-314/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-314/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-314/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-314/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-314",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0315",
    name: "Healthcare Informatics Enterprise Engine 315",
    slug: "api-catalog-service-315",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 16",
    rating: 4.5,
    reviewCount: 960,
    averageLatencyMs: 18,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-315/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-315/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-315/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-315/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-315",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0316",
    name: "Geolocation & Mapping Enterprise Engine 316",
    slug: "api-catalog-service-316",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 17",
    rating: 4.6,
    reviewCount: 963,
    averageLatencyMs: 19,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-316/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-316/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-316/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-316/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-316",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0317",
    name: "Telecom & Messaging Enterprise Engine 317",
    slug: "api-catalog-service-317",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 18",
    rating: 4.7,
    reviewCount: 966,
    averageLatencyMs: 20,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-317/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-317/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-317/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-317/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-317",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0318",
    name: "E-Commerce & Retail Enterprise Engine 318",
    slug: "api-catalog-service-318",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 19",
    rating: 4.8,
    reviewCount: 969,
    averageLatencyMs: 21,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-318/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-318/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-318/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-318/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-318",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0319",
    name: "DevOps & CI/CD Enterprise Engine 319",
    slug: "api-catalog-service-319",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 20",
    rating: 4.9,
    reviewCount: 972,
    averageLatencyMs: 22,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-319/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-319/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-319/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-319/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-319",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0320",
    name: "Cybersecurity Intelligence Enterprise Engine 320",
    slug: "api-catalog-service-320",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 21",
    rating: 4.2,
    reviewCount: 975,
    averageLatencyMs: 23,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-320/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-320/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-320/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-320/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-320",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0321",
    name: "Blockchain & Web3 Enterprise Engine 321",
    slug: "api-catalog-service-321",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 22",
    rating: 4.3,
    reviewCount: 978,
    averageLatencyMs: 24,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-321/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-321/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-321/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-321/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-321",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0322",
    name: "IoT & Telematics Enterprise Engine 322",
    slug: "api-catalog-service-322",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 23",
    rating: 4.4,
    reviewCount: 981,
    averageLatencyMs: 25,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-322/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-322/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-322/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-322/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-322",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0323",
    name: "Media & Video Enterprise Engine 323",
    slug: "api-catalog-service-323",
    category: "Media & Video",
    providerName: "Provider Global Corp 24",
    rating: 4.5,
    reviewCount: 984,
    averageLatencyMs: 26,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-323/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-323/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-323/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-323/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-323",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0324",
    name: "Financial Markets Enterprise Engine 324",
    slug: "api-catalog-service-324",
    category: "Financial Markets",
    providerName: "Provider Global Corp 25",
    rating: 4.6,
    reviewCount: 987,
    averageLatencyMs: 27,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-324/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-324/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-324/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-324/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-324",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0325",
    name: "Artificial Intelligence Enterprise Engine 325",
    slug: "api-catalog-service-325",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 1",
    rating: 4.7,
    reviewCount: 990,
    averageLatencyMs: 28,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-325/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-325/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-325/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-325/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-325",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0326",
    name: "Cloud Infrastructure Enterprise Engine 326",
    slug: "api-catalog-service-326",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 2",
    rating: 4.8,
    reviewCount: 993,
    averageLatencyMs: 29,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-326/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-326/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-326/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-326/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-326",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0327",
    name: "Healthcare Informatics Enterprise Engine 327",
    slug: "api-catalog-service-327",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 3",
    rating: 4.9,
    reviewCount: 996,
    averageLatencyMs: 30,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-327/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-327/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-327/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-327/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-327",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0328",
    name: "Geolocation & Mapping Enterprise Engine 328",
    slug: "api-catalog-service-328",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 4",
    rating: 4.2,
    reviewCount: 999,
    averageLatencyMs: 31,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-328/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-328/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-328/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-328/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-328",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0329",
    name: "Telecom & Messaging Enterprise Engine 329",
    slug: "api-catalog-service-329",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 5",
    rating: 4.3,
    reviewCount: 1002,
    averageLatencyMs: 32,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-329/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-329/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-329/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-329/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-329",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0330",
    name: "E-Commerce & Retail Enterprise Engine 330",
    slug: "api-catalog-service-330",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 6",
    rating: 4.4,
    reviewCount: 1005,
    averageLatencyMs: 33,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-330/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-330/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-330/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-330/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-330",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0331",
    name: "DevOps & CI/CD Enterprise Engine 331",
    slug: "api-catalog-service-331",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 7",
    rating: 4.5,
    reviewCount: 1008,
    averageLatencyMs: 34,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-331/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-331/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-331/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-331/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-331",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0332",
    name: "Cybersecurity Intelligence Enterprise Engine 332",
    slug: "api-catalog-service-332",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 8",
    rating: 4.6,
    reviewCount: 1011,
    averageLatencyMs: 35,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-332/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-332/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-332/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-332/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-332",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0333",
    name: "Blockchain & Web3 Enterprise Engine 333",
    slug: "api-catalog-service-333",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 9",
    rating: 4.7,
    reviewCount: 1014,
    averageLatencyMs: 36,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-333/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-333/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-333/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-333/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-333",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0334",
    name: "IoT & Telematics Enterprise Engine 334",
    slug: "api-catalog-service-334",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 10",
    rating: 4.8,
    reviewCount: 1017,
    averageLatencyMs: 37,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-334/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-334/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-334/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-334/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-334",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0335",
    name: "Media & Video Enterprise Engine 335",
    slug: "api-catalog-service-335",
    category: "Media & Video",
    providerName: "Provider Global Corp 11",
    rating: 4.9,
    reviewCount: 1020,
    averageLatencyMs: 38,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-335/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-335/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-335/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-335/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-335",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0336",
    name: "Financial Markets Enterprise Engine 336",
    slug: "api-catalog-service-336",
    category: "Financial Markets",
    providerName: "Provider Global Corp 12",
    rating: 4.2,
    reviewCount: 1023,
    averageLatencyMs: 39,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-336/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-336/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-336/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-336/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-336",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0337",
    name: "Artificial Intelligence Enterprise Engine 337",
    slug: "api-catalog-service-337",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 13",
    rating: 4.3,
    reviewCount: 1026,
    averageLatencyMs: 40,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-337/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-337/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-337/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-337/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-337",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0338",
    name: "Cloud Infrastructure Enterprise Engine 338",
    slug: "api-catalog-service-338",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 14",
    rating: 4.4,
    reviewCount: 1029,
    averageLatencyMs: 41,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-338/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-338/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-338/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-338/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-338",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0339",
    name: "Healthcare Informatics Enterprise Engine 339",
    slug: "api-catalog-service-339",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 15",
    rating: 4.5,
    reviewCount: 1032,
    averageLatencyMs: 42,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-339/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-339/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-339/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-339/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-339",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0340",
    name: "Geolocation & Mapping Enterprise Engine 340",
    slug: "api-catalog-service-340",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 16",
    rating: 4.6,
    reviewCount: 1035,
    averageLatencyMs: 43,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-340/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-340/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-340/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-340/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-340",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0341",
    name: "Telecom & Messaging Enterprise Engine 341",
    slug: "api-catalog-service-341",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 17",
    rating: 4.7,
    reviewCount: 1038,
    averageLatencyMs: 44,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-341/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-341/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-341/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-341/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-341",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0342",
    name: "E-Commerce & Retail Enterprise Engine 342",
    slug: "api-catalog-service-342",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 18",
    rating: 4.8,
    reviewCount: 1041,
    averageLatencyMs: 45,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-342/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-342/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-342/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-342/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-342",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0343",
    name: "DevOps & CI/CD Enterprise Engine 343",
    slug: "api-catalog-service-343",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 19",
    rating: 4.9,
    reviewCount: 1044,
    averageLatencyMs: 46,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-343/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-343/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-343/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-343/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-343",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0344",
    name: "Cybersecurity Intelligence Enterprise Engine 344",
    slug: "api-catalog-service-344",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 20",
    rating: 4.2,
    reviewCount: 1047,
    averageLatencyMs: 47,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-344/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-344/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-344/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-344/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-344",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0345",
    name: "Blockchain & Web3 Enterprise Engine 345",
    slug: "api-catalog-service-345",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 21",
    rating: 4.3,
    reviewCount: 1050,
    averageLatencyMs: 48,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-345/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-345/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-345/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-345/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-345",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0346",
    name: "IoT & Telematics Enterprise Engine 346",
    slug: "api-catalog-service-346",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 22",
    rating: 4.4,
    reviewCount: 1053,
    averageLatencyMs: 49,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-346/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-346/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-346/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-346/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-346",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0347",
    name: "Media & Video Enterprise Engine 347",
    slug: "api-catalog-service-347",
    category: "Media & Video",
    providerName: "Provider Global Corp 23",
    rating: 4.5,
    reviewCount: 1056,
    averageLatencyMs: 50,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-347/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-347/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-347/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-347/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-347",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0348",
    name: "Financial Markets Enterprise Engine 348",
    slug: "api-catalog-service-348",
    category: "Financial Markets",
    providerName: "Provider Global Corp 24",
    rating: 4.6,
    reviewCount: 1059,
    averageLatencyMs: 51,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-348/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-348/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-348/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-348/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-348",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0349",
    name: "Artificial Intelligence Enterprise Engine 349",
    slug: "api-catalog-service-349",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 25",
    rating: 4.7,
    reviewCount: 1062,
    averageLatencyMs: 52,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-349/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-349/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-349/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-349/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-349",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0350",
    name: "Cloud Infrastructure Enterprise Engine 350",
    slug: "api-catalog-service-350",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 1",
    rating: 4.8,
    reviewCount: 1065,
    averageLatencyMs: 18,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-350/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-350/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-350/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-350/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-350",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0351",
    name: "Healthcare Informatics Enterprise Engine 351",
    slug: "api-catalog-service-351",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 2",
    rating: 4.9,
    reviewCount: 1068,
    averageLatencyMs: 19,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-351/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-351/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-351/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-351/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-351",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0352",
    name: "Geolocation & Mapping Enterprise Engine 352",
    slug: "api-catalog-service-352",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 3",
    rating: 4.2,
    reviewCount: 1071,
    averageLatencyMs: 20,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-352/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-352/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-352/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-352/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-352",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0353",
    name: "Telecom & Messaging Enterprise Engine 353",
    slug: "api-catalog-service-353",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 4",
    rating: 4.3,
    reviewCount: 1074,
    averageLatencyMs: 21,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-353/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-353/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-353/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-353/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-353",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0354",
    name: "E-Commerce & Retail Enterprise Engine 354",
    slug: "api-catalog-service-354",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 5",
    rating: 4.4,
    reviewCount: 1077,
    averageLatencyMs: 22,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-354/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-354/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-354/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-354/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-354",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0355",
    name: "DevOps & CI/CD Enterprise Engine 355",
    slug: "api-catalog-service-355",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 6",
    rating: 4.5,
    reviewCount: 1080,
    averageLatencyMs: 23,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-355/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-355/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-355/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-355/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-355",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0356",
    name: "Cybersecurity Intelligence Enterprise Engine 356",
    slug: "api-catalog-service-356",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 7",
    rating: 4.6,
    reviewCount: 1083,
    averageLatencyMs: 24,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-356/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-356/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-356/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-356/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-356",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0357",
    name: "Blockchain & Web3 Enterprise Engine 357",
    slug: "api-catalog-service-357",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 8",
    rating: 4.7,
    reviewCount: 1086,
    averageLatencyMs: 25,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-357/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-357/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-357/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-357/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-357",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0358",
    name: "IoT & Telematics Enterprise Engine 358",
    slug: "api-catalog-service-358",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 9",
    rating: 4.8,
    reviewCount: 1089,
    averageLatencyMs: 26,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-358/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-358/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-358/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-358/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-358",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0359",
    name: "Media & Video Enterprise Engine 359",
    slug: "api-catalog-service-359",
    category: "Media & Video",
    providerName: "Provider Global Corp 10",
    rating: 4.9,
    reviewCount: 1092,
    averageLatencyMs: 27,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-359/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-359/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-359/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-359/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-359",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0360",
    name: "Financial Markets Enterprise Engine 360",
    slug: "api-catalog-service-360",
    category: "Financial Markets",
    providerName: "Provider Global Corp 11",
    rating: 4.2,
    reviewCount: 1095,
    averageLatencyMs: 28,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-360/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-360/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-360/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-360/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-360",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0361",
    name: "Artificial Intelligence Enterprise Engine 361",
    slug: "api-catalog-service-361",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 12",
    rating: 4.3,
    reviewCount: 1098,
    averageLatencyMs: 29,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-361/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-361/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-361/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-361/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-361",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0362",
    name: "Cloud Infrastructure Enterprise Engine 362",
    slug: "api-catalog-service-362",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 13",
    rating: 4.4,
    reviewCount: 1101,
    averageLatencyMs: 30,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-362/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-362/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-362/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-362/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-362",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0363",
    name: "Healthcare Informatics Enterprise Engine 363",
    slug: "api-catalog-service-363",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 14",
    rating: 4.5,
    reviewCount: 1104,
    averageLatencyMs: 31,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-363/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-363/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-363/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-363/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-363",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0364",
    name: "Geolocation & Mapping Enterprise Engine 364",
    slug: "api-catalog-service-364",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 15",
    rating: 4.6,
    reviewCount: 1107,
    averageLatencyMs: 32,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-364/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-364/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-364/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-364/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-364",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0365",
    name: "Telecom & Messaging Enterprise Engine 365",
    slug: "api-catalog-service-365",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 16",
    rating: 4.7,
    reviewCount: 1110,
    averageLatencyMs: 33,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-365/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-365/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-365/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-365/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-365",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0366",
    name: "E-Commerce & Retail Enterprise Engine 366",
    slug: "api-catalog-service-366",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 17",
    rating: 4.8,
    reviewCount: 1113,
    averageLatencyMs: 34,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-366/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-366/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-366/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-366/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-366",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0367",
    name: "DevOps & CI/CD Enterprise Engine 367",
    slug: "api-catalog-service-367",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 18",
    rating: 4.9,
    reviewCount: 1116,
    averageLatencyMs: 35,
    uptimePercent: 99.88,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-367/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-367/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-367/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-367/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-367",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0368",
    name: "Cybersecurity Intelligence Enterprise Engine 368",
    slug: "api-catalog-service-368",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 19",
    rating: 4.2,
    reviewCount: 1119,
    averageLatencyMs: 36,
    uptimePercent: 99.89,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-368/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-368/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-368/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-368/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-368",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0369",
    name: "Blockchain & Web3 Enterprise Engine 369",
    slug: "api-catalog-service-369",
    category: "Blockchain & Web3",
    providerName: "Provider Global Corp 20",
    rating: 4.3,
    reviewCount: 1122,
    averageLatencyMs: 37,
    uptimePercent: 99.90,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-369/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-369/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-369/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-369/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-369",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0370",
    name: "IoT & Telematics Enterprise Engine 370",
    slug: "api-catalog-service-370",
    category: "IoT & Telematics",
    providerName: "Provider Global Corp 21",
    rating: 4.4,
    reviewCount: 1125,
    averageLatencyMs: 38,
    uptimePercent: 99.91,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-370/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-370/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-370/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-370/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-370",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0371",
    name: "Media & Video Enterprise Engine 371",
    slug: "api-catalog-service-371",
    category: "Media & Video",
    providerName: "Provider Global Corp 22",
    rating: 4.5,
    reviewCount: 1128,
    averageLatencyMs: 39,
    uptimePercent: 99.92,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-371/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-371/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-371/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-371/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-371",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0372",
    name: "Financial Markets Enterprise Engine 372",
    slug: "api-catalog-service-372",
    category: "Financial Markets",
    providerName: "Provider Global Corp 23",
    rating: 4.6,
    reviewCount: 1131,
    averageLatencyMs: 40,
    uptimePercent: 99.93,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-372/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-372/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-372/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-372/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-372",
    isFeatured: true,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0373",
    name: "Artificial Intelligence Enterprise Engine 373",
    slug: "api-catalog-service-373",
    category: "Artificial Intelligence",
    providerName: "Provider Global Corp 24",
    rating: 4.7,
    reviewCount: 1134,
    averageLatencyMs: 41,
    uptimePercent: 99.94,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-373/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-373/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-373/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-373/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-373",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0374",
    name: "Cloud Infrastructure Enterprise Engine 374",
    slug: "api-catalog-service-374",
    category: "Cloud Infrastructure",
    providerName: "Provider Global Corp 25",
    rating: 4.8,
    reviewCount: 1137,
    averageLatencyMs: 42,
    uptimePercent: 99.95,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-374/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-374/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-374/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-374/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-374",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0375",
    name: "Healthcare Informatics Enterprise Engine 375",
    slug: "api-catalog-service-375",
    category: "Healthcare Informatics",
    providerName: "Provider Global Corp 1",
    rating: 4.9,
    reviewCount: 1140,
    averageLatencyMs: 43,
    uptimePercent: 99.96,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-375/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-375/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-375/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-375/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-375",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0376",
    name: "Geolocation & Mapping Enterprise Engine 376",
    slug: "api-catalog-service-376",
    category: "Geolocation & Mapping",
    providerName: "Provider Global Corp 2",
    rating: 4.2,
    reviewCount: 1143,
    averageLatencyMs: 44,
    uptimePercent: 99.97,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 39, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 169, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-376/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-376/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-376/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-376/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-376",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0377",
    name: "Telecom & Messaging Enterprise Engine 377",
    slug: "api-catalog-service-377",
    category: "Telecom & Messaging",
    providerName: "Provider Global Corp 3",
    rating: 4.3,
    reviewCount: 1146,
    averageLatencyMs: 45,
    uptimePercent: 99.98,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 49, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 189, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-377/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-377/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-377/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-377/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-377",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0378",
    name: "E-Commerce & Retail Enterprise Engine 378",
    slug: "api-catalog-service-378",
    category: "E-Commerce & Retail",
    providerName: "Provider Global Corp 4",
    rating: 4.4,
    reviewCount: 1149,
    averageLatencyMs: 46,
    uptimePercent: 99.85,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 59, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 209, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-378/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-378/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-378/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-378/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-378",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0379",
    name: "DevOps & CI/CD Enterprise Engine 379",
    slug: "api-catalog-service-379",
    category: "DevOps & CI/CD",
    providerName: "Provider Global Corp 5",
    rating: 4.5,
    reviewCount: 1152,
    averageLatencyMs: 47,
    uptimePercent: 99.86,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 69, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 229, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-379/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-379/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-379/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-379/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-379",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
  {
    id: "cat-api-0380",
    name: "Cybersecurity Intelligence Enterprise Engine 380",
    slug: "api-catalog-service-380",
    category: "Cybersecurity Intelligence",
    providerName: "Provider Global Corp 6",
    rating: 4.6,
    reviewCount: 1155,
    averageLatencyMs: 48,
    uptimePercent: 99.87,
    pricingTiers: [
      { name: "Free", priceMonthly: 0, requestQuota: 1000, rateLimitRps: 5 },
      { name: "Pro", priceMonthly: 29, requestQuota: 50000, rateLimitRps: 50 },
      { name: "Ultra", priceMonthly: 149, requestQuota: 500000, rateLimitRps: 200 }
    ],
    endpoints: [
      { method: "GET", path: "/v1/api-catalog-service-380/status", summary: "Health check and operational telemetry" },
      { method: "POST", path: "/v1/api-catalog-service-380/execute", summary: "Executes primary workload with input parameters" },
      { method: "GET", path: "/v1/api-catalog-service-380/records", summary: "Fetches paginated datasets" },
      { method: "POST", path: "/v1/api-catalog-service-380/webhook", summary: "Registers notification webhook targets" }
    ],
    protocols: ["REST", "HTTPS", "JSON"],
    documentationUrl: "https://docs.nexusapi.io/marketplace/api-catalog-service-380",
    isFeatured: false,
    status: "approved",
    complianceStandards: ["SOC2 Type II", "GDPR", "ISO 27001", "HIPAA Ready"],
    createdAt: "2026-09-04T12:00:00.000Z"
  },
];

module.exports = { MASTER_API_CATALOG };