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
exports.listTests = listTests;
const glob_1 = require("glob");
const path = __importStar(require("path"));
async function listTests(testDir) {
    const dir = testDir || process.cwd();
    const patterns = [
        '**/*.spec.ts',
        '**/*.spec.js',
        '**/*.test.ts',
        '**/*.test.js'
    ];
    const files = [];
    for (const pattern of patterns) {
        const found = await (0, glob_1.glob)(pattern, {
            cwd: dir,
            ignore: ['**/node_modules/**', '**/dist/**']
        });
        // Explicit type added to 'f' to guarantee resolution of TS7006
        files.push(...found.map((f) => path.join(dir, f)));
    }
    return [...new Set(files)]; // deduplicate
}
