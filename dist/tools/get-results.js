"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getResults = getResults;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
function getResults(reportPath) {
    const defaultPath = path.join(process.cwd(), 'test-results', 'results.json');
    const filePath = reportPath || defaultPath;
    if (!fs.existsSync(filePath)) {
        throw new Error(`No test results found at ${filePath}. Run tests first.`);
    }
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const result = {
        total: raw.stats?.expected || 0,
        passed: raw.stats?.expected - raw.stats?.unexpected || 0,
        failed: raw.stats?.unexpected || 0,
        skipped: raw.stats?.skipped || 0,
        duration: raw.stats?.duration || 0,
        failures: []
    };
    // Extract failure details
    if (raw.suites) {
        extractFailures(raw.suites, result.failures);
    }
    return result;
}
function extractFailures(suites, failures) {
    for (const suite of suites) {
        for (const spec of suite.specs || []) {
            for (const test of spec.tests || []) {
                if (test.status === 'unexpected') {
                    failures.push({
                        test: spec.title,
                        file: suite.file || 'unknown',
                        error: test.results?.[0]?.error?.message || 'Unknown error'
                    });
                }
            }
        }
        if (suite.suites) {
            extractFailures(suite.suites, failures);
        }
    }
}
