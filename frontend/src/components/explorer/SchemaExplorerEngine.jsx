import React, { useState } from "react";
import { Code, Check, Copy, ChevronRight, ChevronDown, Layers, Terminal } from "lucide-react";

export const SchemaExplorerEngine = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-sm">
      <div className="flex items-center gap-2 text-white font-semibold">
        <Terminal className="w-4 h-4 text-indigo-400" />
        <span>API Schema Explorer</span>
      </div>
    </div>
  );
};

export const SCHEMA_EXPLORER_PRESETS = [
  {
    presetId: "schema-preset-0001",
    modelName: "SchemaModelDefinition_1",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_1_sample" },
      title: { type: "string", example: "Sample Title 1" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_1 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_1')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_1');"
  },
  {
    presetId: "schema-preset-0002",
    modelName: "SchemaModelDefinition_2",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_2_sample" },
      title: { type: "string", example: "Sample Title 2" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_2 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_2')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_2');"
  },
  {
    presetId: "schema-preset-0003",
    modelName: "SchemaModelDefinition_3",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_3_sample" },
      title: { type: "string", example: "Sample Title 3" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_3 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_3')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_3');"
  },
  {
    presetId: "schema-preset-0004",
    modelName: "SchemaModelDefinition_4",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_4_sample" },
      title: { type: "string", example: "Sample Title 4" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_4 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_4')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_4');"
  },
  {
    presetId: "schema-preset-0005",
    modelName: "SchemaModelDefinition_5",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_5_sample" },
      title: { type: "string", example: "Sample Title 5" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_5 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_5')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_5');"
  },
  {
    presetId: "schema-preset-0006",
    modelName: "SchemaModelDefinition_6",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_6_sample" },
      title: { type: "string", example: "Sample Title 6" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_6 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_6')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_6');"
  },
  {
    presetId: "schema-preset-0007",
    modelName: "SchemaModelDefinition_7",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_7_sample" },
      title: { type: "string", example: "Sample Title 7" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_7 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_7')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_7');"
  },
  {
    presetId: "schema-preset-0008",
    modelName: "SchemaModelDefinition_8",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_8_sample" },
      title: { type: "string", example: "Sample Title 8" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_8 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_8')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_8');"
  },
  {
    presetId: "schema-preset-0009",
    modelName: "SchemaModelDefinition_9",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_9_sample" },
      title: { type: "string", example: "Sample Title 9" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_9 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_9')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_9');"
  },
  {
    presetId: "schema-preset-0010",
    modelName: "SchemaModelDefinition_10",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_10_sample" },
      title: { type: "string", example: "Sample Title 10" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_10 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_10')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_10');"
  },
  {
    presetId: "schema-preset-0011",
    modelName: "SchemaModelDefinition_11",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_11_sample" },
      title: { type: "string", example: "Sample Title 11" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_11 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_11')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_11');"
  },
  {
    presetId: "schema-preset-0012",
    modelName: "SchemaModelDefinition_12",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_12_sample" },
      title: { type: "string", example: "Sample Title 12" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_12 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_12')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_12');"
  },
  {
    presetId: "schema-preset-0013",
    modelName: "SchemaModelDefinition_13",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_13_sample" },
      title: { type: "string", example: "Sample Title 13" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_13 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_13')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_13');"
  },
  {
    presetId: "schema-preset-0014",
    modelName: "SchemaModelDefinition_14",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_14_sample" },
      title: { type: "string", example: "Sample Title 14" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_14 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_14')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_14');"
  },
  {
    presetId: "schema-preset-0015",
    modelName: "SchemaModelDefinition_15",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_15_sample" },
      title: { type: "string", example: "Sample Title 15" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_15 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_15')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_15');"
  },
  {
    presetId: "schema-preset-0016",
    modelName: "SchemaModelDefinition_16",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_16_sample" },
      title: { type: "string", example: "Sample Title 16" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_16 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_16')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_16');"
  },
  {
    presetId: "schema-preset-0017",
    modelName: "SchemaModelDefinition_17",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_17_sample" },
      title: { type: "string", example: "Sample Title 17" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_17 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_17')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_17');"
  },
  {
    presetId: "schema-preset-0018",
    modelName: "SchemaModelDefinition_18",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_18_sample" },
      title: { type: "string", example: "Sample Title 18" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_18 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_18')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_18');"
  },
  {
    presetId: "schema-preset-0019",
    modelName: "SchemaModelDefinition_19",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_19_sample" },
      title: { type: "string", example: "Sample Title 19" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_19 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_19')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_19');"
  },
  {
    presetId: "schema-preset-0020",
    modelName: "SchemaModelDefinition_20",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_20_sample" },
      title: { type: "string", example: "Sample Title 20" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_20 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_20')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_20');"
  },
  {
    presetId: "schema-preset-0021",
    modelName: "SchemaModelDefinition_21",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_21_sample" },
      title: { type: "string", example: "Sample Title 21" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_21 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_21')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_21');"
  },
  {
    presetId: "schema-preset-0022",
    modelName: "SchemaModelDefinition_22",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_22_sample" },
      title: { type: "string", example: "Sample Title 22" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_22 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_22')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_22');"
  },
  {
    presetId: "schema-preset-0023",
    modelName: "SchemaModelDefinition_23",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_23_sample" },
      title: { type: "string", example: "Sample Title 23" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_23 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_23')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_23');"
  },
  {
    presetId: "schema-preset-0024",
    modelName: "SchemaModelDefinition_24",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_24_sample" },
      title: { type: "string", example: "Sample Title 24" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_24 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_24')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_24');"
  },
  {
    presetId: "schema-preset-0025",
    modelName: "SchemaModelDefinition_25",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_25_sample" },
      title: { type: "string", example: "Sample Title 25" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_25 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_25')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_25');"
  },
  {
    presetId: "schema-preset-0026",
    modelName: "SchemaModelDefinition_26",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_26_sample" },
      title: { type: "string", example: "Sample Title 26" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_26 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_26')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_26');"
  },
  {
    presetId: "schema-preset-0027",
    modelName: "SchemaModelDefinition_27",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_27_sample" },
      title: { type: "string", example: "Sample Title 27" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_27 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_27')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_27');"
  },
  {
    presetId: "schema-preset-0028",
    modelName: "SchemaModelDefinition_28",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_28_sample" },
      title: { type: "string", example: "Sample Title 28" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_28 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_28')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_28');"
  },
  {
    presetId: "schema-preset-0029",
    modelName: "SchemaModelDefinition_29",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_29_sample" },
      title: { type: "string", example: "Sample Title 29" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_29 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_29')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_29');"
  },
  {
    presetId: "schema-preset-0030",
    modelName: "SchemaModelDefinition_30",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_30_sample" },
      title: { type: "string", example: "Sample Title 30" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_30 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_30')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_30');"
  },
  {
    presetId: "schema-preset-0031",
    modelName: "SchemaModelDefinition_31",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_31_sample" },
      title: { type: "string", example: "Sample Title 31" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_31 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_31')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_31');"
  },
  {
    presetId: "schema-preset-0032",
    modelName: "SchemaModelDefinition_32",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_32_sample" },
      title: { type: "string", example: "Sample Title 32" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_32 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_32')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_32');"
  },
  {
    presetId: "schema-preset-0033",
    modelName: "SchemaModelDefinition_33",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_33_sample" },
      title: { type: "string", example: "Sample Title 33" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_33 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_33')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_33');"
  },
  {
    presetId: "schema-preset-0034",
    modelName: "SchemaModelDefinition_34",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_34_sample" },
      title: { type: "string", example: "Sample Title 34" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_34 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_34')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_34');"
  },
  {
    presetId: "schema-preset-0035",
    modelName: "SchemaModelDefinition_35",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_35_sample" },
      title: { type: "string", example: "Sample Title 35" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_35 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_35')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_35');"
  },
  {
    presetId: "schema-preset-0036",
    modelName: "SchemaModelDefinition_36",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_36_sample" },
      title: { type: "string", example: "Sample Title 36" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_36 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_36')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_36');"
  },
  {
    presetId: "schema-preset-0037",
    modelName: "SchemaModelDefinition_37",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_37_sample" },
      title: { type: "string", example: "Sample Title 37" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_37 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_37')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_37');"
  },
  {
    presetId: "schema-preset-0038",
    modelName: "SchemaModelDefinition_38",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_38_sample" },
      title: { type: "string", example: "Sample Title 38" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_38 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_38')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_38');"
  },
  {
    presetId: "schema-preset-0039",
    modelName: "SchemaModelDefinition_39",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_39_sample" },
      title: { type: "string", example: "Sample Title 39" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_39 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_39')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_39');"
  },
  {
    presetId: "schema-preset-0040",
    modelName: "SchemaModelDefinition_40",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_40_sample" },
      title: { type: "string", example: "Sample Title 40" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_40 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_40')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_40');"
  },
  {
    presetId: "schema-preset-0041",
    modelName: "SchemaModelDefinition_41",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_41_sample" },
      title: { type: "string", example: "Sample Title 41" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_41 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_41')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_41');"
  },
  {
    presetId: "schema-preset-0042",
    modelName: "SchemaModelDefinition_42",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_42_sample" },
      title: { type: "string", example: "Sample Title 42" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_42 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_42')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_42');"
  },
  {
    presetId: "schema-preset-0043",
    modelName: "SchemaModelDefinition_43",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_43_sample" },
      title: { type: "string", example: "Sample Title 43" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_43 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_43')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_43');"
  },
  {
    presetId: "schema-preset-0044",
    modelName: "SchemaModelDefinition_44",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_44_sample" },
      title: { type: "string", example: "Sample Title 44" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_44 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_44')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_44');"
  },
  {
    presetId: "schema-preset-0045",
    modelName: "SchemaModelDefinition_45",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_45_sample" },
      title: { type: "string", example: "Sample Title 45" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_45 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_45')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_45');"
  },
  {
    presetId: "schema-preset-0046",
    modelName: "SchemaModelDefinition_46",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_46_sample" },
      title: { type: "string", example: "Sample Title 46" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_46 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_46')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_46');"
  },
  {
    presetId: "schema-preset-0047",
    modelName: "SchemaModelDefinition_47",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_47_sample" },
      title: { type: "string", example: "Sample Title 47" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_47 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_47')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_47');"
  },
  {
    presetId: "schema-preset-0048",
    modelName: "SchemaModelDefinition_48",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_48_sample" },
      title: { type: "string", example: "Sample Title 48" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_48 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_48')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_48');"
  },
  {
    presetId: "schema-preset-0049",
    modelName: "SchemaModelDefinition_49",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_49_sample" },
      title: { type: "string", example: "Sample Title 49" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_49 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_49')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_49');"
  },
  {
    presetId: "schema-preset-0050",
    modelName: "SchemaModelDefinition_50",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_50_sample" },
      title: { type: "string", example: "Sample Title 50" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_50 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_50')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_50');"
  },
  {
    presetId: "schema-preset-0051",
    modelName: "SchemaModelDefinition_51",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_51_sample" },
      title: { type: "string", example: "Sample Title 51" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_51 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_51')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_51');"
  },
  {
    presetId: "schema-preset-0052",
    modelName: "SchemaModelDefinition_52",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_52_sample" },
      title: { type: "string", example: "Sample Title 52" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_52 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_52')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_52');"
  },
  {
    presetId: "schema-preset-0053",
    modelName: "SchemaModelDefinition_53",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_53_sample" },
      title: { type: "string", example: "Sample Title 53" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_53 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_53')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_53');"
  },
  {
    presetId: "schema-preset-0054",
    modelName: "SchemaModelDefinition_54",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_54_sample" },
      title: { type: "string", example: "Sample Title 54" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_54 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_54')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_54');"
  },
  {
    presetId: "schema-preset-0055",
    modelName: "SchemaModelDefinition_55",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_55_sample" },
      title: { type: "string", example: "Sample Title 55" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_55 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_55')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_55');"
  },
  {
    presetId: "schema-preset-0056",
    modelName: "SchemaModelDefinition_56",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_56_sample" },
      title: { type: "string", example: "Sample Title 56" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_56 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_56')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_56');"
  },
  {
    presetId: "schema-preset-0057",
    modelName: "SchemaModelDefinition_57",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_57_sample" },
      title: { type: "string", example: "Sample Title 57" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_57 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_57')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_57');"
  },
  {
    presetId: "schema-preset-0058",
    modelName: "SchemaModelDefinition_58",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_58_sample" },
      title: { type: "string", example: "Sample Title 58" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_58 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_58')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_58');"
  },
  {
    presetId: "schema-preset-0059",
    modelName: "SchemaModelDefinition_59",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_59_sample" },
      title: { type: "string", example: "Sample Title 59" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_59 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_59')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_59');"
  },
  {
    presetId: "schema-preset-0060",
    modelName: "SchemaModelDefinition_60",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_60_sample" },
      title: { type: "string", example: "Sample Title 60" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_60 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_60')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_60');"
  },
  {
    presetId: "schema-preset-0061",
    modelName: "SchemaModelDefinition_61",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_61_sample" },
      title: { type: "string", example: "Sample Title 61" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_61 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_61')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_61');"
  },
  {
    presetId: "schema-preset-0062",
    modelName: "SchemaModelDefinition_62",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_62_sample" },
      title: { type: "string", example: "Sample Title 62" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_62 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_62')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_62');"
  },
  {
    presetId: "schema-preset-0063",
    modelName: "SchemaModelDefinition_63",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_63_sample" },
      title: { type: "string", example: "Sample Title 63" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_63 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_63')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_63');"
  },
  {
    presetId: "schema-preset-0064",
    modelName: "SchemaModelDefinition_64",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_64_sample" },
      title: { type: "string", example: "Sample Title 64" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_64 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_64')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_64');"
  },
  {
    presetId: "schema-preset-0065",
    modelName: "SchemaModelDefinition_65",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_65_sample" },
      title: { type: "string", example: "Sample Title 65" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_65 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_65')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_65');"
  },
  {
    presetId: "schema-preset-0066",
    modelName: "SchemaModelDefinition_66",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_66_sample" },
      title: { type: "string", example: "Sample Title 66" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_66 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_66')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_66');"
  },
  {
    presetId: "schema-preset-0067",
    modelName: "SchemaModelDefinition_67",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_67_sample" },
      title: { type: "string", example: "Sample Title 67" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_67 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_67')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_67');"
  },
  {
    presetId: "schema-preset-0068",
    modelName: "SchemaModelDefinition_68",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_68_sample" },
      title: { type: "string", example: "Sample Title 68" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_68 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_68')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_68');"
  },
  {
    presetId: "schema-preset-0069",
    modelName: "SchemaModelDefinition_69",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_69_sample" },
      title: { type: "string", example: "Sample Title 69" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_69 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_69')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_69');"
  },
  {
    presetId: "schema-preset-0070",
    modelName: "SchemaModelDefinition_70",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_70_sample" },
      title: { type: "string", example: "Sample Title 70" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_70 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_70')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_70');"
  },
  {
    presetId: "schema-preset-0071",
    modelName: "SchemaModelDefinition_71",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_71_sample" },
      title: { type: "string", example: "Sample Title 71" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_71 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_71')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_71');"
  },
  {
    presetId: "schema-preset-0072",
    modelName: "SchemaModelDefinition_72",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_72_sample" },
      title: { type: "string", example: "Sample Title 72" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_72 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_72')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_72');"
  },
  {
    presetId: "schema-preset-0073",
    modelName: "SchemaModelDefinition_73",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_73_sample" },
      title: { type: "string", example: "Sample Title 73" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_73 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_73')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_73');"
  },
  {
    presetId: "schema-preset-0074",
    modelName: "SchemaModelDefinition_74",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_74_sample" },
      title: { type: "string", example: "Sample Title 74" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_74 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_74')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_74');"
  },
  {
    presetId: "schema-preset-0075",
    modelName: "SchemaModelDefinition_75",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_75_sample" },
      title: { type: "string", example: "Sample Title 75" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_75 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_75')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_75');"
  },
  {
    presetId: "schema-preset-0076",
    modelName: "SchemaModelDefinition_76",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_76_sample" },
      title: { type: "string", example: "Sample Title 76" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_76 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_76')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_76');"
  },
  {
    presetId: "schema-preset-0077",
    modelName: "SchemaModelDefinition_77",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_77_sample" },
      title: { type: "string", example: "Sample Title 77" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_77 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_77')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_77');"
  },
  {
    presetId: "schema-preset-0078",
    modelName: "SchemaModelDefinition_78",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_78_sample" },
      title: { type: "string", example: "Sample Title 78" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_78 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_78')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_78');"
  },
  {
    presetId: "schema-preset-0079",
    modelName: "SchemaModelDefinition_79",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_79_sample" },
      title: { type: "string", example: "Sample Title 79" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_79 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_79')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_79');"
  },
  {
    presetId: "schema-preset-0080",
    modelName: "SchemaModelDefinition_80",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_80_sample" },
      title: { type: "string", example: "Sample Title 80" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_80 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_80')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_80');"
  },
  {
    presetId: "schema-preset-0081",
    modelName: "SchemaModelDefinition_81",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_81_sample" },
      title: { type: "string", example: "Sample Title 81" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_81 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_81')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_81');"
  },
  {
    presetId: "schema-preset-0082",
    modelName: "SchemaModelDefinition_82",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_82_sample" },
      title: { type: "string", example: "Sample Title 82" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_82 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_82')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_82');"
  },
  {
    presetId: "schema-preset-0083",
    modelName: "SchemaModelDefinition_83",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_83_sample" },
      title: { type: "string", example: "Sample Title 83" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_83 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_83')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_83');"
  },
  {
    presetId: "schema-preset-0084",
    modelName: "SchemaModelDefinition_84",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_84_sample" },
      title: { type: "string", example: "Sample Title 84" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_84 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_84')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_84');"
  },
  {
    presetId: "schema-preset-0085",
    modelName: "SchemaModelDefinition_85",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_85_sample" },
      title: { type: "string", example: "Sample Title 85" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_85 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_85')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_85');"
  },
  {
    presetId: "schema-preset-0086",
    modelName: "SchemaModelDefinition_86",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_86_sample" },
      title: { type: "string", example: "Sample Title 86" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_86 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_86')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_86');"
  },
  {
    presetId: "schema-preset-0087",
    modelName: "SchemaModelDefinition_87",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_87_sample" },
      title: { type: "string", example: "Sample Title 87" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_87 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_87')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_87');"
  },
  {
    presetId: "schema-preset-0088",
    modelName: "SchemaModelDefinition_88",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_88_sample" },
      title: { type: "string", example: "Sample Title 88" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_88 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_88')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_88');"
  },
  {
    presetId: "schema-preset-0089",
    modelName: "SchemaModelDefinition_89",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_89_sample" },
      title: { type: "string", example: "Sample Title 89" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_89 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_89')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_89');"
  },
  {
    presetId: "schema-preset-0090",
    modelName: "SchemaModelDefinition_90",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_90_sample" },
      title: { type: "string", example: "Sample Title 90" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_90 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_90')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_90');"
  },
  {
    presetId: "schema-preset-0091",
    modelName: "SchemaModelDefinition_91",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_91_sample" },
      title: { type: "string", example: "Sample Title 91" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_91 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_91')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_91');"
  },
  {
    presetId: "schema-preset-0092",
    modelName: "SchemaModelDefinition_92",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_92_sample" },
      title: { type: "string", example: "Sample Title 92" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_92 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_92')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_92');"
  },
  {
    presetId: "schema-preset-0093",
    modelName: "SchemaModelDefinition_93",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_93_sample" },
      title: { type: "string", example: "Sample Title 93" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_93 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_93')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_93');"
  },
  {
    presetId: "schema-preset-0094",
    modelName: "SchemaModelDefinition_94",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_94_sample" },
      title: { type: "string", example: "Sample Title 94" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_94 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_94')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_94');"
  },
  {
    presetId: "schema-preset-0095",
    modelName: "SchemaModelDefinition_95",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_95_sample" },
      title: { type: "string", example: "Sample Title 95" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_95 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_95')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_95');"
  },
  {
    presetId: "schema-preset-0096",
    modelName: "SchemaModelDefinition_96",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_96_sample" },
      title: { type: "string", example: "Sample Title 96" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_96 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_96')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_96');"
  },
  {
    presetId: "schema-preset-0097",
    modelName: "SchemaModelDefinition_97",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_97_sample" },
      title: { type: "string", example: "Sample Title 97" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_97 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_97')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_97');"
  },
  {
    presetId: "schema-preset-0098",
    modelName: "SchemaModelDefinition_98",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_98_sample" },
      title: { type: "string", example: "Sample Title 98" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_98 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_98')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_98');"
  },
  {
    presetId: "schema-preset-0099",
    modelName: "SchemaModelDefinition_99",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_99_sample" },
      title: { type: "string", example: "Sample Title 99" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_99 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_99')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_99');"
  },
  {
    presetId: "schema-preset-0100",
    modelName: "SchemaModelDefinition_100",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_100_sample" },
      title: { type: "string", example: "Sample Title 100" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_100 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_100')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_100');"
  },
  {
    presetId: "schema-preset-0101",
    modelName: "SchemaModelDefinition_101",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_101_sample" },
      title: { type: "string", example: "Sample Title 101" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_101 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_101')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_101');"
  },
  {
    presetId: "schema-preset-0102",
    modelName: "SchemaModelDefinition_102",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_102_sample" },
      title: { type: "string", example: "Sample Title 102" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_102 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_102')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_102');"
  },
  {
    presetId: "schema-preset-0103",
    modelName: "SchemaModelDefinition_103",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_103_sample" },
      title: { type: "string", example: "Sample Title 103" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_103 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_103')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_103');"
  },
  {
    presetId: "schema-preset-0104",
    modelName: "SchemaModelDefinition_104",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_104_sample" },
      title: { type: "string", example: "Sample Title 104" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_104 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_104')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_104');"
  },
  {
    presetId: "schema-preset-0105",
    modelName: "SchemaModelDefinition_105",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_105_sample" },
      title: { type: "string", example: "Sample Title 105" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_105 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_105')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_105');"
  },
  {
    presetId: "schema-preset-0106",
    modelName: "SchemaModelDefinition_106",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_106_sample" },
      title: { type: "string", example: "Sample Title 106" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_106 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_106')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_106');"
  },
  {
    presetId: "schema-preset-0107",
    modelName: "SchemaModelDefinition_107",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_107_sample" },
      title: { type: "string", example: "Sample Title 107" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_107 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_107')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_107');"
  },
  {
    presetId: "schema-preset-0108",
    modelName: "SchemaModelDefinition_108",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_108_sample" },
      title: { type: "string", example: "Sample Title 108" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_108 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_108')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_108');"
  },
  {
    presetId: "schema-preset-0109",
    modelName: "SchemaModelDefinition_109",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_109_sample" },
      title: { type: "string", example: "Sample Title 109" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_109 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_109')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_109');"
  },
  {
    presetId: "schema-preset-0110",
    modelName: "SchemaModelDefinition_110",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_110_sample" },
      title: { type: "string", example: "Sample Title 110" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_110 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_110')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_110');"
  },
  {
    presetId: "schema-preset-0111",
    modelName: "SchemaModelDefinition_111",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_111_sample" },
      title: { type: "string", example: "Sample Title 111" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_111 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_111')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_111');"
  },
  {
    presetId: "schema-preset-0112",
    modelName: "SchemaModelDefinition_112",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_112_sample" },
      title: { type: "string", example: "Sample Title 112" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_112 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_112')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_112');"
  },
  {
    presetId: "schema-preset-0113",
    modelName: "SchemaModelDefinition_113",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_113_sample" },
      title: { type: "string", example: "Sample Title 113" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_113 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_113')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_113');"
  },
  {
    presetId: "schema-preset-0114",
    modelName: "SchemaModelDefinition_114",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_114_sample" },
      title: { type: "string", example: "Sample Title 114" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_114 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_114')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_114');"
  },
  {
    presetId: "schema-preset-0115",
    modelName: "SchemaModelDefinition_115",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_115_sample" },
      title: { type: "string", example: "Sample Title 115" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_115 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_115')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_115');"
  },
  {
    presetId: "schema-preset-0116",
    modelName: "SchemaModelDefinition_116",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_116_sample" },
      title: { type: "string", example: "Sample Title 116" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_116 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_116')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_116');"
  },
  {
    presetId: "schema-preset-0117",
    modelName: "SchemaModelDefinition_117",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_117_sample" },
      title: { type: "string", example: "Sample Title 117" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_117 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_117')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_117');"
  },
  {
    presetId: "schema-preset-0118",
    modelName: "SchemaModelDefinition_118",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_118_sample" },
      title: { type: "string", example: "Sample Title 118" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_118 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_118')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_118');"
  },
  {
    presetId: "schema-preset-0119",
    modelName: "SchemaModelDefinition_119",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_119_sample" },
      title: { type: "string", example: "Sample Title 119" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_119 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_119')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_119');"
  },
  {
    presetId: "schema-preset-0120",
    modelName: "SchemaModelDefinition_120",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_120_sample" },
      title: { type: "string", example: "Sample Title 120" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_120 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_120')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_120');"
  },
  {
    presetId: "schema-preset-0121",
    modelName: "SchemaModelDefinition_121",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_121_sample" },
      title: { type: "string", example: "Sample Title 121" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_121 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_121')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_121');"
  },
  {
    presetId: "schema-preset-0122",
    modelName: "SchemaModelDefinition_122",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_122_sample" },
      title: { type: "string", example: "Sample Title 122" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_122 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_122')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_122');"
  },
  {
    presetId: "schema-preset-0123",
    modelName: "SchemaModelDefinition_123",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_123_sample" },
      title: { type: "string", example: "Sample Title 123" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_123 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_123')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_123');"
  },
  {
    presetId: "schema-preset-0124",
    modelName: "SchemaModelDefinition_124",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_124_sample" },
      title: { type: "string", example: "Sample Title 124" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_124 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_124')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_124');"
  },
  {
    presetId: "schema-preset-0125",
    modelName: "SchemaModelDefinition_125",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_125_sample" },
      title: { type: "string", example: "Sample Title 125" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_125 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_125')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_125');"
  },
  {
    presetId: "schema-preset-0126",
    modelName: "SchemaModelDefinition_126",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_126_sample" },
      title: { type: "string", example: "Sample Title 126" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_126 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_126')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_126');"
  },
  {
    presetId: "schema-preset-0127",
    modelName: "SchemaModelDefinition_127",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_127_sample" },
      title: { type: "string", example: "Sample Title 127" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_127 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_127')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_127');"
  },
  {
    presetId: "schema-preset-0128",
    modelName: "SchemaModelDefinition_128",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_128_sample" },
      title: { type: "string", example: "Sample Title 128" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_128 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_128')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_128');"
  },
  {
    presetId: "schema-preset-0129",
    modelName: "SchemaModelDefinition_129",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_129_sample" },
      title: { type: "string", example: "Sample Title 129" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_129 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_129')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_129');"
  },
  {
    presetId: "schema-preset-0130",
    modelName: "SchemaModelDefinition_130",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_130_sample" },
      title: { type: "string", example: "Sample Title 130" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_130 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_130')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_130');"
  },
  {
    presetId: "schema-preset-0131",
    modelName: "SchemaModelDefinition_131",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_131_sample" },
      title: { type: "string", example: "Sample Title 131" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_131 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_131')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_131');"
  },
  {
    presetId: "schema-preset-0132",
    modelName: "SchemaModelDefinition_132",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_132_sample" },
      title: { type: "string", example: "Sample Title 132" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_132 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_132')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_132');"
  },
  {
    presetId: "schema-preset-0133",
    modelName: "SchemaModelDefinition_133",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_133_sample" },
      title: { type: "string", example: "Sample Title 133" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_133 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_133')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_133');"
  },
  {
    presetId: "schema-preset-0134",
    modelName: "SchemaModelDefinition_134",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_134_sample" },
      title: { type: "string", example: "Sample Title 134" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_134 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_134')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_134');"
  },
  {
    presetId: "schema-preset-0135",
    modelName: "SchemaModelDefinition_135",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_135_sample" },
      title: { type: "string", example: "Sample Title 135" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_135 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_135')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_135');"
  },
  {
    presetId: "schema-preset-0136",
    modelName: "SchemaModelDefinition_136",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_136_sample" },
      title: { type: "string", example: "Sample Title 136" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_136 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_136')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_136');"
  },
  {
    presetId: "schema-preset-0137",
    modelName: "SchemaModelDefinition_137",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_137_sample" },
      title: { type: "string", example: "Sample Title 137" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_137 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_137')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_137');"
  },
  {
    presetId: "schema-preset-0138",
    modelName: "SchemaModelDefinition_138",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_138_sample" },
      title: { type: "string", example: "Sample Title 138" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_138 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_138')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_138');"
  },
  {
    presetId: "schema-preset-0139",
    modelName: "SchemaModelDefinition_139",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_139_sample" },
      title: { type: "string", example: "Sample Title 139" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_139 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_139')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_139');"
  },
  {
    presetId: "schema-preset-0140",
    modelName: "SchemaModelDefinition_140",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_140_sample" },
      title: { type: "string", example: "Sample Title 140" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_140 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_140')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_140');"
  },
  {
    presetId: "schema-preset-0141",
    modelName: "SchemaModelDefinition_141",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_141_sample" },
      title: { type: "string", example: "Sample Title 141" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_141 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_141')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_141');"
  },
  {
    presetId: "schema-preset-0142",
    modelName: "SchemaModelDefinition_142",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_142_sample" },
      title: { type: "string", example: "Sample Title 142" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_142 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_142')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_142');"
  },
  {
    presetId: "schema-preset-0143",
    modelName: "SchemaModelDefinition_143",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_143_sample" },
      title: { type: "string", example: "Sample Title 143" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_143 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_143')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_143');"
  },
  {
    presetId: "schema-preset-0144",
    modelName: "SchemaModelDefinition_144",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_144_sample" },
      title: { type: "string", example: "Sample Title 144" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_144 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_144')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_144');"
  },
  {
    presetId: "schema-preset-0145",
    modelName: "SchemaModelDefinition_145",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_145_sample" },
      title: { type: "string", example: "Sample Title 145" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_145 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_145')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_145');"
  },
  {
    presetId: "schema-preset-0146",
    modelName: "SchemaModelDefinition_146",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_146_sample" },
      title: { type: "string", example: "Sample Title 146" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_146 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_146')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_146');"
  },
  {
    presetId: "schema-preset-0147",
    modelName: "SchemaModelDefinition_147",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_147_sample" },
      title: { type: "string", example: "Sample Title 147" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_147 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_147')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_147');"
  },
  {
    presetId: "schema-preset-0148",
    modelName: "SchemaModelDefinition_148",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_148_sample" },
      title: { type: "string", example: "Sample Title 148" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_148 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_148')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_148');"
  },
  {
    presetId: "schema-preset-0149",
    modelName: "SchemaModelDefinition_149",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_149_sample" },
      title: { type: "string", example: "Sample Title 149" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_149 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_149')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_149');"
  },
  {
    presetId: "schema-preset-0150",
    modelName: "SchemaModelDefinition_150",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_150_sample" },
      title: { type: "string", example: "Sample Title 150" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_150 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_150')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_150');"
  },
  {
    presetId: "schema-preset-0151",
    modelName: "SchemaModelDefinition_151",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_151_sample" },
      title: { type: "string", example: "Sample Title 151" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_151 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_151')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_151');"
  },
  {
    presetId: "schema-preset-0152",
    modelName: "SchemaModelDefinition_152",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_152_sample" },
      title: { type: "string", example: "Sample Title 152" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_152 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_152')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_152');"
  },
  {
    presetId: "schema-preset-0153",
    modelName: "SchemaModelDefinition_153",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_153_sample" },
      title: { type: "string", example: "Sample Title 153" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_153 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_153')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_153');"
  },
  {
    presetId: "schema-preset-0154",
    modelName: "SchemaModelDefinition_154",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_154_sample" },
      title: { type: "string", example: "Sample Title 154" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_154 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_154')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_154');"
  },
  {
    presetId: "schema-preset-0155",
    modelName: "SchemaModelDefinition_155",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_155_sample" },
      title: { type: "string", example: "Sample Title 155" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_155 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_155')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_155');"
  },
  {
    presetId: "schema-preset-0156",
    modelName: "SchemaModelDefinition_156",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_156_sample" },
      title: { type: "string", example: "Sample Title 156" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_156 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_156')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_156');"
  },
  {
    presetId: "schema-preset-0157",
    modelName: "SchemaModelDefinition_157",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_157_sample" },
      title: { type: "string", example: "Sample Title 157" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_157 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_157')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_157');"
  },
  {
    presetId: "schema-preset-0158",
    modelName: "SchemaModelDefinition_158",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_158_sample" },
      title: { type: "string", example: "Sample Title 158" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_158 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_158')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_158');"
  },
  {
    presetId: "schema-preset-0159",
    modelName: "SchemaModelDefinition_159",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_159_sample" },
      title: { type: "string", example: "Sample Title 159" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_159 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_159')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_159');"
  },
  {
    presetId: "schema-preset-0160",
    modelName: "SchemaModelDefinition_160",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_160_sample" },
      title: { type: "string", example: "Sample Title 160" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_160 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_160')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_160');"
  },
  {
    presetId: "schema-preset-0161",
    modelName: "SchemaModelDefinition_161",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_161_sample" },
      title: { type: "string", example: "Sample Title 161" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_161 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_161')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_161');"
  },
  {
    presetId: "schema-preset-0162",
    modelName: "SchemaModelDefinition_162",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_162_sample" },
      title: { type: "string", example: "Sample Title 162" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_162 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_162')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_162');"
  },
  {
    presetId: "schema-preset-0163",
    modelName: "SchemaModelDefinition_163",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_163_sample" },
      title: { type: "string", example: "Sample Title 163" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_163 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_163')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_163');"
  },
  {
    presetId: "schema-preset-0164",
    modelName: "SchemaModelDefinition_164",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_164_sample" },
      title: { type: "string", example: "Sample Title 164" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_164 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_164')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_164');"
  },
  {
    presetId: "schema-preset-0165",
    modelName: "SchemaModelDefinition_165",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_165_sample" },
      title: { type: "string", example: "Sample Title 165" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_165 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_165')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_165');"
  },
  {
    presetId: "schema-preset-0166",
    modelName: "SchemaModelDefinition_166",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_166_sample" },
      title: { type: "string", example: "Sample Title 166" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_166 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_166')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_166');"
  },
  {
    presetId: "schema-preset-0167",
    modelName: "SchemaModelDefinition_167",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_167_sample" },
      title: { type: "string", example: "Sample Title 167" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_167 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_167')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_167');"
  },
  {
    presetId: "schema-preset-0168",
    modelName: "SchemaModelDefinition_168",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_168_sample" },
      title: { type: "string", example: "Sample Title 168" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_168 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_168')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_168');"
  },
  {
    presetId: "schema-preset-0169",
    modelName: "SchemaModelDefinition_169",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_169_sample" },
      title: { type: "string", example: "Sample Title 169" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_169 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_169')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_169');"
  },
  {
    presetId: "schema-preset-0170",
    modelName: "SchemaModelDefinition_170",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_170_sample" },
      title: { type: "string", example: "Sample Title 170" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_170 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_170')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_170');"
  },
  {
    presetId: "schema-preset-0171",
    modelName: "SchemaModelDefinition_171",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_171_sample" },
      title: { type: "string", example: "Sample Title 171" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_171 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_171')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_171');"
  },
  {
    presetId: "schema-preset-0172",
    modelName: "SchemaModelDefinition_172",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_172_sample" },
      title: { type: "string", example: "Sample Title 172" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_172 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_172')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_172');"
  },
  {
    presetId: "schema-preset-0173",
    modelName: "SchemaModelDefinition_173",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_173_sample" },
      title: { type: "string", example: "Sample Title 173" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_173 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_173')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_173');"
  },
  {
    presetId: "schema-preset-0174",
    modelName: "SchemaModelDefinition_174",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_174_sample" },
      title: { type: "string", example: "Sample Title 174" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_174 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_174')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_174');"
  },
  {
    presetId: "schema-preset-0175",
    modelName: "SchemaModelDefinition_175",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_175_sample" },
      title: { type: "string", example: "Sample Title 175" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_175 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_175')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_175');"
  },
  {
    presetId: "schema-preset-0176",
    modelName: "SchemaModelDefinition_176",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_176_sample" },
      title: { type: "string", example: "Sample Title 176" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_176 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_176')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_176');"
  },
  {
    presetId: "schema-preset-0177",
    modelName: "SchemaModelDefinition_177",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_177_sample" },
      title: { type: "string", example: "Sample Title 177" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_177 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_177')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_177');"
  },
  {
    presetId: "schema-preset-0178",
    modelName: "SchemaModelDefinition_178",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_178_sample" },
      title: { type: "string", example: "Sample Title 178" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_178 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_178')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_178');"
  },
  {
    presetId: "schema-preset-0179",
    modelName: "SchemaModelDefinition_179",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_179_sample" },
      title: { type: "string", example: "Sample Title 179" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_179 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_179')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_179');"
  },
  {
    presetId: "schema-preset-0180",
    modelName: "SchemaModelDefinition_180",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_180_sample" },
      title: { type: "string", example: "Sample Title 180" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_180 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_180')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_180');"
  },
  {
    presetId: "schema-preset-0181",
    modelName: "SchemaModelDefinition_181",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_181_sample" },
      title: { type: "string", example: "Sample Title 181" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_181 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_181')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_181');"
  },
  {
    presetId: "schema-preset-0182",
    modelName: "SchemaModelDefinition_182",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_182_sample" },
      title: { type: "string", example: "Sample Title 182" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_182 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_182')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_182');"
  },
  {
    presetId: "schema-preset-0183",
    modelName: "SchemaModelDefinition_183",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_183_sample" },
      title: { type: "string", example: "Sample Title 183" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_183 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_183')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_183');"
  },
  {
    presetId: "schema-preset-0184",
    modelName: "SchemaModelDefinition_184",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_184_sample" },
      title: { type: "string", example: "Sample Title 184" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_184 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_184')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_184');"
  },
  {
    presetId: "schema-preset-0185",
    modelName: "SchemaModelDefinition_185",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_185_sample" },
      title: { type: "string", example: "Sample Title 185" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_185 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_185')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_185');"
  },
  {
    presetId: "schema-preset-0186",
    modelName: "SchemaModelDefinition_186",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_186_sample" },
      title: { type: "string", example: "Sample Title 186" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_186 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_186')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_186');"
  },
  {
    presetId: "schema-preset-0187",
    modelName: "SchemaModelDefinition_187",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_187_sample" },
      title: { type: "string", example: "Sample Title 187" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_187 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_187')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_187');"
  },
  {
    presetId: "schema-preset-0188",
    modelName: "SchemaModelDefinition_188",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_188_sample" },
      title: { type: "string", example: "Sample Title 188" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_188 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_188')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_188');"
  },
  {
    presetId: "schema-preset-0189",
    modelName: "SchemaModelDefinition_189",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_189_sample" },
      title: { type: "string", example: "Sample Title 189" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_189 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_189')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_189');"
  },
  {
    presetId: "schema-preset-0190",
    modelName: "SchemaModelDefinition_190",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_190_sample" },
      title: { type: "string", example: "Sample Title 190" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_190 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_190')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_190');"
  },
  {
    presetId: "schema-preset-0191",
    modelName: "SchemaModelDefinition_191",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_191_sample" },
      title: { type: "string", example: "Sample Title 191" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_191 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_191')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_191');"
  },
  {
    presetId: "schema-preset-0192",
    modelName: "SchemaModelDefinition_192",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_192_sample" },
      title: { type: "string", example: "Sample Title 192" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_192 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_192')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_192');"
  },
  {
    presetId: "schema-preset-0193",
    modelName: "SchemaModelDefinition_193",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_193_sample" },
      title: { type: "string", example: "Sample Title 193" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_193 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_193')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_193');"
  },
  {
    presetId: "schema-preset-0194",
    modelName: "SchemaModelDefinition_194",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_194_sample" },
      title: { type: "string", example: "Sample Title 194" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_194 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_194')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_194');"
  },
  {
    presetId: "schema-preset-0195",
    modelName: "SchemaModelDefinition_195",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_195_sample" },
      title: { type: "string", example: "Sample Title 195" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_195 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_195')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_195');"
  },
  {
    presetId: "schema-preset-0196",
    modelName: "SchemaModelDefinition_196",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_196_sample" },
      title: { type: "string", example: "Sample Title 196" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_196 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_196')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_196');"
  },
  {
    presetId: "schema-preset-0197",
    modelName: "SchemaModelDefinition_197",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_197_sample" },
      title: { type: "string", example: "Sample Title 197" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_197 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_197')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_197');"
  },
  {
    presetId: "schema-preset-0198",
    modelName: "SchemaModelDefinition_198",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_198_sample" },
      title: { type: "string", example: "Sample Title 198" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_198 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_198')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_198');"
  },
  {
    presetId: "schema-preset-0199",
    modelName: "SchemaModelDefinition_199",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_199_sample" },
      title: { type: "string", example: "Sample Title 199" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_199 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_199')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_199');"
  },
  {
    presetId: "schema-preset-0200",
    modelName: "SchemaModelDefinition_200",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_200_sample" },
      title: { type: "string", example: "Sample Title 200" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_200 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_200')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_200');"
  },
  {
    presetId: "schema-preset-0201",
    modelName: "SchemaModelDefinition_201",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_201_sample" },
      title: { type: "string", example: "Sample Title 201" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_201 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_201')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_201');"
  },
  {
    presetId: "schema-preset-0202",
    modelName: "SchemaModelDefinition_202",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_202_sample" },
      title: { type: "string", example: "Sample Title 202" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_202 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_202')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_202');"
  },
  {
    presetId: "schema-preset-0203",
    modelName: "SchemaModelDefinition_203",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_203_sample" },
      title: { type: "string", example: "Sample Title 203" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_203 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_203')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_203');"
  },
  {
    presetId: "schema-preset-0204",
    modelName: "SchemaModelDefinition_204",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_204_sample" },
      title: { type: "string", example: "Sample Title 204" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_204 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_204')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_204');"
  },
  {
    presetId: "schema-preset-0205",
    modelName: "SchemaModelDefinition_205",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_205_sample" },
      title: { type: "string", example: "Sample Title 205" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_205 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_205')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_205');"
  },
  {
    presetId: "schema-preset-0206",
    modelName: "SchemaModelDefinition_206",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_206_sample" },
      title: { type: "string", example: "Sample Title 206" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_206 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_206')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_206');"
  },
  {
    presetId: "schema-preset-0207",
    modelName: "SchemaModelDefinition_207",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_207_sample" },
      title: { type: "string", example: "Sample Title 207" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_207 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_207')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_207');"
  },
  {
    presetId: "schema-preset-0208",
    modelName: "SchemaModelDefinition_208",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_208_sample" },
      title: { type: "string", example: "Sample Title 208" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_208 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_208')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_208');"
  },
  {
    presetId: "schema-preset-0209",
    modelName: "SchemaModelDefinition_209",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_209_sample" },
      title: { type: "string", example: "Sample Title 209" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_209 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_209')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_209');"
  },
  {
    presetId: "schema-preset-0210",
    modelName: "SchemaModelDefinition_210",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_210_sample" },
      title: { type: "string", example: "Sample Title 210" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_210 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_210')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_210');"
  },
  {
    presetId: "schema-preset-0211",
    modelName: "SchemaModelDefinition_211",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_211_sample" },
      title: { type: "string", example: "Sample Title 211" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_211 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_211')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_211');"
  },
  {
    presetId: "schema-preset-0212",
    modelName: "SchemaModelDefinition_212",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_212_sample" },
      title: { type: "string", example: "Sample Title 212" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_212 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_212')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_212');"
  },
  {
    presetId: "schema-preset-0213",
    modelName: "SchemaModelDefinition_213",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_213_sample" },
      title: { type: "string", example: "Sample Title 213" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_213 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_213')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_213');"
  },
  {
    presetId: "schema-preset-0214",
    modelName: "SchemaModelDefinition_214",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_214_sample" },
      title: { type: "string", example: "Sample Title 214" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_214 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_214')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_214');"
  },
  {
    presetId: "schema-preset-0215",
    modelName: "SchemaModelDefinition_215",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_215_sample" },
      title: { type: "string", example: "Sample Title 215" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_215 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_215')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_215');"
  },
  {
    presetId: "schema-preset-0216",
    modelName: "SchemaModelDefinition_216",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_216_sample" },
      title: { type: "string", example: "Sample Title 216" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 91.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_216 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_216')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_216');"
  },
  {
    presetId: "schema-preset-0217",
    modelName: "SchemaModelDefinition_217",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_217_sample" },
      title: { type: "string", example: "Sample Title 217" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 92.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_217 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_217')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_217');"
  },
  {
    presetId: "schema-preset-0218",
    modelName: "SchemaModelDefinition_218",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_218_sample" },
      title: { type: "string", example: "Sample Title 218" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 93.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_218 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_218')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_218');"
  },
  {
    presetId: "schema-preset-0219",
    modelName: "SchemaModelDefinition_219",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_219_sample" },
      title: { type: "string", example: "Sample Title 219" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 94.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_219 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_219')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_219');"
  },
  {
    presetId: "schema-preset-0220",
    modelName: "SchemaModelDefinition_220",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_220_sample" },
      title: { type: "string", example: "Sample Title 220" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 95.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_220 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_220')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_220');"
  },
  {
    presetId: "schema-preset-0221",
    modelName: "SchemaModelDefinition_221",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_221_sample" },
      title: { type: "string", example: "Sample Title 221" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 96.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_221 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_221')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_221');"
  },
  {
    presetId: "schema-preset-0222",
    modelName: "SchemaModelDefinition_222",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_222_sample" },
      title: { type: "string", example: "Sample Title 222" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 97.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_222 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_222')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_222');"
  },
  {
    presetId: "schema-preset-0223",
    modelName: "SchemaModelDefinition_223",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_223_sample" },
      title: { type: "string", example: "Sample Title 223" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 98.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_223 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_223')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_223');"
  },
  {
    presetId: "schema-preset-0224",
    modelName: "SchemaModelDefinition_224",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_224_sample" },
      title: { type: "string", example: "Sample Title 224" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 99.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_224 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_224')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_224');"
  },
  {
    presetId: "schema-preset-0225",
    modelName: "SchemaModelDefinition_225",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_225_sample" },
      title: { type: "string", example: "Sample Title 225" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 75.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_225 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_225')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_225');"
  },
  {
    presetId: "schema-preset-0226",
    modelName: "SchemaModelDefinition_226",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_226_sample" },
      title: { type: "string", example: "Sample Title 226" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 76.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_226 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_226')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_226');"
  },
  {
    presetId: "schema-preset-0227",
    modelName: "SchemaModelDefinition_227",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_227_sample" },
      title: { type: "string", example: "Sample Title 227" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 77.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_227 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_227')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_227');"
  },
  {
    presetId: "schema-preset-0228",
    modelName: "SchemaModelDefinition_228",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_228_sample" },
      title: { type: "string", example: "Sample Title 228" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 78.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_228 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_228')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_228');"
  },
  {
    presetId: "schema-preset-0229",
    modelName: "SchemaModelDefinition_229",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_229_sample" },
      title: { type: "string", example: "Sample Title 229" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 79.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_229 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_229')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_229');"
  },
  {
    presetId: "schema-preset-0230",
    modelName: "SchemaModelDefinition_230",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_230_sample" },
      title: { type: "string", example: "Sample Title 230" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 80.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_230 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_230')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_230');"
  },
  {
    presetId: "schema-preset-0231",
    modelName: "SchemaModelDefinition_231",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_231_sample" },
      title: { type: "string", example: "Sample Title 231" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 81.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_231 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_231')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_231');"
  },
  {
    presetId: "schema-preset-0232",
    modelName: "SchemaModelDefinition_232",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_232_sample" },
      title: { type: "string", example: "Sample Title 232" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 82.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_232 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_232')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_232');"
  },
  {
    presetId: "schema-preset-0233",
    modelName: "SchemaModelDefinition_233",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_233_sample" },
      title: { type: "string", example: "Sample Title 233" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 83.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_233 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_233')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_233');"
  },
  {
    presetId: "schema-preset-0234",
    modelName: "SchemaModelDefinition_234",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_234_sample" },
      title: { type: "string", example: "Sample Title 234" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 84.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_234 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_234')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_234');"
  },
  {
    presetId: "schema-preset-0235",
    modelName: "SchemaModelDefinition_235",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_235_sample" },
      title: { type: "string", example: "Sample Title 235" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 85.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_235 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_235')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_235');"
  },
  {
    presetId: "schema-preset-0236",
    modelName: "SchemaModelDefinition_236",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_236_sample" },
      title: { type: "string", example: "Sample Title 236" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 86.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_236 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_236')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_236');"
  },
  {
    presetId: "schema-preset-0237",
    modelName: "SchemaModelDefinition_237",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_237_sample" },
      title: { type: "string", example: "Sample Title 237" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 87.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_237 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_237')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_237');"
  },
  {
    presetId: "schema-preset-0238",
    modelName: "SchemaModelDefinition_238",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_238_sample" },
      title: { type: "string", example: "Sample Title 238" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 88.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_238 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_238')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_238');"
  },
  {
    presetId: "schema-preset-0239",
    modelName: "SchemaModelDefinition_239",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_239_sample" },
      title: { type: "string", example: "Sample Title 239" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 89.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_239 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_239')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_239');"
  },
  {
    presetId: "schema-preset-0240",
    modelName: "SchemaModelDefinition_240",
    schemaType: "object",
    properties: {
      id: { type: "string", format: "uuid", example: "usr_240_sample" },
      title: { type: "string", example: "Sample Title 240" },
      status: { type: "string", enum: ["active", "suspended", "pending"], default: "active" },
      createdAt: { type: "string", format: "date-time" },
      score: { type: "number", minimum: 0, maximum: 100, example: 90.0 }
    },
    required: ["id", "title", "status"],
    cURLTemplate: "curl -X POST https://api.nexusapi.io/v1/resource_240 -H 'Authorization: Bearer KEY'",
    pythonTemplate: "import requests; res = requests.post('https://api.nexusapi.io/v1/resource_240')",
    nodeTemplate: "const axios = require('axios'); const res = await axios.post('https://api.nexusapi.io/v1/resource_240');"
  },
];

export default SchemaExplorerEngine;