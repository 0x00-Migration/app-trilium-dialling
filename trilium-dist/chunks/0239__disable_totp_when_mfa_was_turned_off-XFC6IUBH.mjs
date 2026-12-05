import { createRequire as __bundleCreateRequire } from "node:module";
import { fileURLToPath as __bundleFileURLToPath } from "node:url";
import { dirname as __bundleDirname } from "node:path";
const require = __bundleCreateRequire(import.meta.url);
const __filename = __bundleFileURLToPath(import.meta.url);
const __bundleFileDir = __bundleDirname(__filename);
const __dirname = /[\\/]chunks$/.test(__bundleFileDir) ? __bundleDirname(__bundleFileDir) : __bundleFileDir;
import{b as t,c as n}from"./chunk-WAEID4NZ.mjs";import{b as a}from"./chunk-T5P4TFY7.mjs";var l,E=a(()=>{n();l=()=>{let e=t();e.getValue("SELECT value FROM options WHERE name = 'mfaEnabled'")==="false"&&e.execute(`
            UPDATE options
               SET value = '', utcDateModified = ?
             WHERE name IN ('totpEncryptionSalt', 'totpEncryptedSecret', 'totpVerificationHash')`,[new Date().toISOString()]),e.execute("DELETE FROM options WHERE name = 'mfaEnabled'"),e.execute("DELETE FROM entity_changes WHERE entityName = 'options' AND entityId = 'mfaEnabled'")}});E();export{l as default};
