const Module = require("node:module");
const path = require("node:path");

const originalResolveFilename = Module._resolveFilename;
const compiledSrcRoot = path.resolve(process.cwd(), ".tmp-test", "src");

Module._resolveFilename = function (request, parent, isMain, options) {
  if (typeof request === "string" && request.startsWith("@/")) {
    const mapped = path.join(compiledSrcRoot, request.slice(2));
    return originalResolveFilename.call(this, mapped, parent, isMain, options);
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};
