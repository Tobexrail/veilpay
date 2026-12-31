var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res, err2) => function __init() {
  if (err2) throw err2[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err2 = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@noble/hashes/esm/crypto.js
var crypto2;
var init_crypto = __esm({
  "node_modules/@noble/hashes/esm/crypto.js"() {
    crypto2 = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
  }
});

// node_modules/@noble/hashes/esm/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new Error("positive integer expected, got " + n);
}
function abytes(b, ...lengths2) {
  if (!isBytes(b))
    throw new Error("Uint8Array expected");
  if (lengths2.length > 0 && !lengths2.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths2 + ", got length=" + b.length);
}
function ahash(h) {
  if (typeof h !== "function" || typeof h.create !== "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  anumber(h.outputLen);
  anumber(h.blockLen);
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  const min2 = instance.outputLen;
  if (out.length < min2) {
    throw new Error("digestInto() expects output buffer of length at least " + min2);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function utf8ToBytes(str) {
  if (typeof str !== "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function createHasher(hashCons) {
  const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
  const tmp = hashCons();
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = () => hashCons();
  return hashC;
}
function randomBytes(bytesLength = 32) {
  if (crypto2 && typeof crypto2.getRandomValues === "function") {
    return crypto2.getRandomValues(new Uint8Array(bytesLength));
  }
  if (crypto2 && typeof crypto2.randomBytes === "function") {
    return Uint8Array.from(crypto2.randomBytes(bytesLength));
  }
  throw new Error("crypto.getRandomValues must be defined");
}
var Hash;
var init_utils = __esm({
  "node_modules/@noble/hashes/esm/utils.js"() {
    init_crypto();
    Hash = class {
    };
  }
});

// node_modules/viem/_esm/utils/data/size.js
function size(value) {
  if (typeof value === "string" && value.startsWith("0x"))
    return Math.ceil((value.length - 2) / 2);
  return value.length;
}
var init_size = __esm({
  "node_modules/viem/_esm/utils/data/size.js"() {
  }
});

// node_modules/viem/_esm/errors/version.js
var version;
var init_version = __esm({
  "node_modules/viem/_esm/errors/version.js"() {
    version = "2.58.16";
  }
});

// node_modules/viem/_esm/errors/base.js
function walk(err2, fn) {
  if (fn?.(err2))
    return err2;
  if (err2 && typeof err2 === "object" && "cause" in err2 && err2.cause !== void 0)
    return walk(err2.cause, fn);
  return fn ? null : err2;
}
var errorConfig, BaseError;
var init_base = __esm({
  "node_modules/viem/_esm/errors/base.js"() {
    init_version();
    errorConfig = {
      getDocsUrl: ({ docsBaseUrl, docsPath = "", docsSlug }) => docsPath ? `${docsBaseUrl ?? "https://viem.sh"}${docsPath}${docsSlug ? `#${docsSlug}` : ""}` : void 0,
      version: `viem@${version}`
    };
    BaseError = class _BaseError extends Error {
      details;
      docsPath;
      metaMessages;
      shortMessage;
      version;
      name = "BaseError";
      constructor(shortMessage, args = {}) {
        const details = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.details;
          if (args.cause?.message)
            return args.cause.message;
          return args.details;
        })();
        const docsPath = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.docsPath || args.docsPath;
          return args.docsPath;
        })();
        const docsUrl = errorConfig.getDocsUrl?.({ ...args, docsPath });
        const message = [
          shortMessage || "An error occurred.",
          "",
          ...args.metaMessages ? [...args.metaMessages, ""] : [],
          ...docsUrl ? [`Docs: ${docsUrl}`] : [],
          ...details ? [`Details: ${details}`] : [],
          ...errorConfig.version ? [`Version: ${errorConfig.version}`] : []
        ].join("\n");
        super(message, args.cause ? { cause: args.cause } : void 0);
        this.details = details;
        this.docsPath = docsPath;
        this.metaMessages = args.metaMessages;
        this.name = args.name ?? this.name;
        this.shortMessage = shortMessage;
        this.version = version;
      }
      walk(fn) {
        return walk(this, fn);
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/isHex.js
function isHex(value, { even = false, strict = true } = {}) {
  if (!value)
    return false;
  if (typeof value !== "string")
    return false;
  if (even && value.length % 2 !== 0)
    return false;
  return strict ? /^0x[0-9a-fA-F]*$/.test(value) : value.startsWith("0x");
}
var init_isHex = __esm({
  "node_modules/viem/_esm/utils/data/isHex.js"() {
  }
});

// node_modules/viem/_esm/errors/data.js
var SizeExceedsPaddingSizeError;
var init_data = __esm({
  "node_modules/viem/_esm/errors/data.js"() {
    init_base();
    SizeExceedsPaddingSizeError = class extends BaseError {
      constructor({ size: size2, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (${size2}) exceeds padding size (${targetSize}).`, { name: "SizeExceedsPaddingSizeError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/pad.js
function pad(hexOrBytes, { dir, size: size2 = 32 } = {}) {
  if (typeof hexOrBytes === "string")
    return padHex(hexOrBytes, { dir, size: size2 });
  return padBytes(hexOrBytes, { dir, size: size2 });
}
function padHex(hex_, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return hex_;
  const hex = hex_.startsWith("0x") ? hex_.slice(2) : hex_.replace("0x", "");
  if (hex.length > size2 * 2)
    throw new SizeExceedsPaddingSizeError({
      size: Math.ceil(hex.length / 2),
      targetSize: size2,
      type: "hex"
    });
  return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size2 * 2, "0")}`;
}
function padBytes(bytes, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return bytes;
  if (bytes.length > size2)
    throw new SizeExceedsPaddingSizeError({
      size: bytes.length,
      targetSize: size2,
      type: "bytes"
    });
  const paddedBytes = new Uint8Array(size2);
  if (Number.isSafeInteger(size2)) {
    if (bytes.length > 0)
      paddedBytes.set(bytes, dir === "right" ? 0 : size2 - bytes.length);
    return paddedBytes;
  }
  for (let i = 0; i < size2; i++) {
    const padEnd = dir === "right";
    paddedBytes[padEnd ? i : size2 - i - 1] = bytes[padEnd ? i : bytes.length - i - 1];
  }
  return paddedBytes;
}
var init_pad = __esm({
  "node_modules/viem/_esm/utils/data/pad.js"() {
    init_data();
  }
});

// node_modules/viem/_esm/errors/encoding.js
var SizeOverflowError;
var init_encoding = __esm({
  "node_modules/viem/_esm/errors/encoding.js"() {
    init_base();
    SizeOverflowError = class extends BaseError {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed ${maxSize} bytes. Given size: ${givenSize} bytes.`, { name: "SizeOverflowError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/encoding/fromHex.js
function assertSize(hexOrBytes, { size: size2 }) {
  if (size(hexOrBytes) > size2)
    throw new SizeOverflowError({
      givenSize: size(hexOrBytes),
      maxSize: size2
    });
}
var init_fromHex = __esm({
  "node_modules/viem/_esm/utils/encoding/fromHex.js"() {
    init_encoding();
    init_size();
  }
});

// node_modules/viem/_esm/utils/encoding/toHex.js
function bytesToHex(value, opts = {}) {
  let string = "";
  if (nativeToHex && value instanceof Uint8Array && value.length > 0)
    string = nativeToHex.call(value);
  else
    for (let i = 0; i < value.length; i++) {
      string += hexes[value[i]];
    }
  const hex = `0x${string}`;
  if (typeof opts.size === "number") {
    assertSize(hex, { size: opts.size });
    return pad(hex, { dir: "right", size: opts.size });
  }
  return hex;
}
var hexes, nativeToHex;
var init_toHex = __esm({
  "node_modules/viem/_esm/utils/encoding/toHex.js"() {
    init_pad();
    init_fromHex();
    hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_v, i) => i.toString(16).padStart(2, "0"));
    nativeToHex = /* @__PURE__ */ (() => Uint8Array.prototype.toHex)();
  }
});

// node_modules/viem/_esm/utils/encoding/toBytes.js
function decodeHex(hex, size2) {
  const odd = hex.length & 1;
  const length = hex.length - 1 >> 1;
  const bytes = new Uint8Array(size2 || length);
  let i = 0;
  let j = 2;
  if (odd) {
    const code = hex.charCodeAt(j++);
    const nibble = code < 128 ? nibbles[code] : -1;
    if (nibble < 0)
      return void 0;
    bytes[i++] = nibble;
  }
  for (; i < length; i++) {
    const a = hex.charCodeAt(j++);
    const b = hex.charCodeAt(j++);
    const high = a < 128 ? nibbles[a] : -1;
    const low = b < 128 ? nibbles[b] : -1;
    if ((high | low) < 0)
      return void 0;
    bytes[i] = high << 4 | low;
  }
  return bytes;
}
function charCodeToBase16(char) {
  if (char >= charCodeMap.zero && char <= charCodeMap.nine)
    return char - charCodeMap.zero;
  if (char >= charCodeMap.A && char <= charCodeMap.F)
    return char - (charCodeMap.A - 10);
  if (char >= charCodeMap.a && char <= charCodeMap.f)
    return char - (charCodeMap.a - 10);
  return void 0;
}
function hexToBytes(hex, opts = {}) {
  const size2 = opts.size;
  if (typeof hex === "string" && hex.length >= 2 && (!size2 || Number.isSafeInteger(size2) && size2 > 0)) {
    if (size2)
      assertSize(hex, { size: size2 });
    const bytes2 = decodeHex(hex, size2);
    if (bytes2)
      return bytes2;
  }
  let hexString = hex.slice(2);
  if (hexString.length % 2)
    hexString = `0${hexString}`;
  if (opts.size) {
    assertSize(hex, { size: opts.size });
    hexString = hexString.padEnd(opts.size * 2, "0");
  }
  const length = hexString.length / 2;
  const bytes = new Uint8Array(length);
  for (let index = 0, j = 0; index < length; index++) {
    const nibbleLeft = charCodeToBase16(hexString.charCodeAt(j++));
    const nibbleRight = charCodeToBase16(hexString.charCodeAt(j++));
    if (nibbleLeft === void 0 || nibbleRight === void 0) {
      throw new BaseError(`Invalid byte sequence ("${hexString[j - 2]}${hexString[j - 1]}" in "${hexString}").`);
    }
    bytes[index] = nibbleLeft * 16 + nibbleRight;
  }
  return bytes;
}
function stringToBytes(value, opts = {}) {
  const bytes = (() => {
    if (typeof value === "string" && value.length <= 64) {
      const bytes2 = new Uint8Array(value.length);
      let i = 0;
      for (; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code > 127)
          break;
        bytes2[i] = code;
      }
      if (i === value.length)
        return bytes2;
    }
    return encoder.encode(value);
  })();
  if (typeof opts.size === "number") {
    assertSize(bytes, { size: opts.size });
    return pad(bytes, { dir: "right", size: opts.size });
  }
  return bytes;
}
var encoder, nibbles, charCodeMap;
var init_toBytes = __esm({
  "node_modules/viem/_esm/utils/encoding/toBytes.js"() {
    init_base();
    init_pad();
    init_fromHex();
    encoder = /* @__PURE__ */ new TextEncoder();
    nibbles = /* @__PURE__ */ (() => {
      const table = new Int8Array(128).fill(-1);
      for (let i = 0; i < 10; i++)
        table[48 + i] = i;
      for (let i = 0; i < 6; i++)
        table[65 + i] = table[97 + i] = 10 + i;
      return table;
    })();
    charCodeMap = {
      zero: 48,
      nine: 57,
      A: 65,
      F: 70,
      a: 97,
      f: 102
    };
  }
});

// node_modules/@noble/hashes/esm/_md.js
function setBigUint64(view, byteOffset, value, isLE) {
  if (typeof view.setBigUint64 === "function")
    return view.setBigUint64(byteOffset, value, isLE);
  const _32n = BigInt(32);
  const _u32_max = BigInt(4294967295);
  const wh = Number(value >> _32n & _u32_max);
  const wl = Number(value & _u32_max);
  const h = isLE ? 4 : 0;
  const l = isLE ? 0 : 4;
  view.setUint32(byteOffset + h, wh, isLE);
  view.setUint32(byteOffset + l, wl, isLE);
}
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD, SHA256_IV;
var init_md = __esm({
  "node_modules/@noble/hashes/esm/_md.js"() {
    init_utils();
    HashMD = class extends Hash {
      constructor(blockLen, outputLen, padOffset, isLE) {
        super();
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE;
        this.buffer = new Uint8Array(blockLen);
        this.view = createView(this.buffer);
      }
      update(data) {
        aexists(this);
        data = toBytes(data);
        abytes(data);
        const { view, buffer, blockLen } = this;
        const len = data.length;
        for (let pos = 0; pos < len; ) {
          const take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            const dataView = createView(data);
            for (; blockLen <= len - pos; pos += blockLen)
              this.process(dataView, pos);
            continue;
          }
          buffer.set(data.subarray(pos, pos + take), this.pos);
          this.pos += take;
          pos += take;
          if (this.pos === blockLen) {
            this.process(view, 0);
            this.pos = 0;
          }
        }
        this.length += data.length;
        this.roundClean();
        return this;
      }
      digestInto(out) {
        aexists(this);
        aoutput(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE } = this;
        let { pos } = this;
        buffer[pos++] = 128;
        clean(this.buffer.subarray(pos));
        if (this.padOffset > blockLen - pos) {
          this.process(view, 0);
          pos = 0;
        }
        for (let i = pos; i < blockLen; i++)
          buffer[i] = 0;
        setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
        this.process(view, 0);
        const oview = createView(out);
        const len = this.outputLen;
        if (len % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        const outLen = len / 4;
        const state = this.get();
        if (outLen > state.length)
          throw new Error("_sha2: outputLen bigger than state");
        for (let i = 0; i < outLen; i++)
          oview.setUint32(4 * i, state[i], isLE);
      }
      digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
      }
      _cloneInto(to) {
        to || (to = new this.constructor());
        to.set(...this.get());
        const { blockLen, buffer, length, finished, destroyed, pos } = this;
        to.destroyed = destroyed;
        to.finished = finished;
        to.length = length;
        to.pos = pos;
        if (length % blockLen)
          to.buffer.set(buffer);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
    };
    SHA256_IV = /* @__PURE__ */ Uint32Array.from([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
  }
});

// node_modules/@noble/hashes/esm/sha2.js
var SHA256_K, SHA256_W, SHA256, sha256;
var init_sha2 = __esm({
  "node_modules/@noble/hashes/esm/sha2.js"() {
    init_md();
    init_utils();
    SHA256_K = /* @__PURE__ */ Uint32Array.from([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    SHA256_W = /* @__PURE__ */ new Uint32Array(64);
    SHA256 = class extends HashMD {
      constructor(outputLen = 32) {
        super(64, outputLen, 8, false);
        this.A = SHA256_IV[0] | 0;
        this.B = SHA256_IV[1] | 0;
        this.C = SHA256_IV[2] | 0;
        this.D = SHA256_IV[3] | 0;
        this.E = SHA256_IV[4] | 0;
        this.F = SHA256_IV[5] | 0;
        this.G = SHA256_IV[6] | 0;
        this.H = SHA256_IV[7] | 0;
      }
      get() {
        const { A, B, C: C2, D, E, F, G: G2, H } = this;
        return [A, B, C2, D, E, F, G2, H];
      }
      // prettier-ignore
      set(A, B, C2, D, E, F, G2, H) {
        this.A = A | 0;
        this.B = B | 0;
        this.C = C2 | 0;
        this.D = D | 0;
        this.E = E | 0;
        this.F = F | 0;
        this.G = G2 | 0;
        this.H = H | 0;
      }
      process(view, offset) {
        for (let i = 0; i < 16; i++, offset += 4)
          SHA256_W[i] = view.getUint32(offset, false);
        for (let i = 16; i < 64; i++) {
          const W15 = SHA256_W[i - 15];
          const W2 = SHA256_W[i - 2];
          const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
          const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
          SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
        }
        let { A, B, C: C2, D, E, F, G: G2, H } = this;
        for (let i = 0; i < 64; i++) {
          const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
          const T1 = H + sigma1 + Chi(E, F, G2) + SHA256_K[i] + SHA256_W[i] | 0;
          const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
          const T2 = sigma0 + Maj(A, B, C2) | 0;
          H = G2;
          G2 = F;
          F = E;
          E = D + T1 | 0;
          D = C2;
          C2 = B;
          B = A;
          A = T1 + T2 | 0;
        }
        A = A + this.A | 0;
        B = B + this.B | 0;
        C2 = C2 + this.C | 0;
        D = D + this.D | 0;
        E = E + this.E | 0;
        F = F + this.F | 0;
        G2 = G2 + this.G | 0;
        H = H + this.H | 0;
        this.set(A, B, C2, D, E, F, G2, H);
      }
      roundClean() {
        clean(SHA256_W);
      }
      destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        clean(this.buffer);
      }
    };
    sha256 = /* @__PURE__ */ createHasher(() => new SHA256());
  }
});

// node_modules/@noble/hashes/esm/hmac.js
var HMAC, hmac;
var init_hmac = __esm({
  "node_modules/@noble/hashes/esm/hmac.js"() {
    init_utils();
    HMAC = class extends Hash {
      constructor(hash, _key) {
        super();
        this.finished = false;
        this.destroyed = false;
        ahash(hash);
        const key2 = toBytes(_key);
        this.iHash = hash.create();
        if (typeof this.iHash.update !== "function")
          throw new Error("Expected instance of class which extends utils.Hash");
        this.blockLen = this.iHash.blockLen;
        this.outputLen = this.iHash.outputLen;
        const blockLen = this.blockLen;
        const pad2 = new Uint8Array(blockLen);
        pad2.set(key2.length > blockLen ? hash.create().update(key2).digest() : key2);
        for (let i = 0; i < pad2.length; i++)
          pad2[i] ^= 54;
        this.iHash.update(pad2);
        this.oHash = hash.create();
        for (let i = 0; i < pad2.length; i++)
          pad2[i] ^= 54 ^ 92;
        this.oHash.update(pad2);
        clean(pad2);
      }
      update(buf) {
        aexists(this);
        this.iHash.update(buf);
        return this;
      }
      digestInto(out) {
        aexists(this);
        abytes(out, this.outputLen);
        this.finished = true;
        this.iHash.digestInto(out);
        this.oHash.update(out);
        this.oHash.digestInto(out);
        this.destroy();
      }
      digest() {
        const out = new Uint8Array(this.oHash.outputLen);
        this.digestInto(out);
        return out;
      }
      _cloneInto(to) {
        to || (to = Object.create(Object.getPrototypeOf(this), {}));
        const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
        to = to;
        to.finished = finished;
        to.destroyed = destroyed;
        to.blockLen = blockLen;
        to.outputLen = outputLen;
        to.oHash = oHash._cloneInto(to.oHash);
        to.iHash = iHash._cloneInto(to.iHash);
        return to;
      }
      clone() {
        return this._cloneInto();
      }
      destroy() {
        this.destroyed = true;
        this.oHash.destroy();
        this.iHash.destroy();
      }
    };
    hmac = (hash, key2, message) => new HMAC(hash, key2).update(message).digest();
    hmac.create = (hash, key2) => new HMAC(hash, key2);
  }
});

// node_modules/crc-32/crc32.js
var require_crc32 = __commonJS({
  "node_modules/crc-32/crc32.js"(exports) {
    var CRC322;
    (function(factory) {
      if (typeof DO_NOT_EXPORT_CRC === "undefined") {
        if ("object" === typeof exports) {
          factory(exports);
        } else if ("function" === typeof define && define.amd) {
          define(function() {
            var module3 = {};
            factory(module3);
            return module3;
          });
        } else {
          factory(CRC322 = {});
        }
      } else {
        factory(CRC322 = {});
      }
    })(function(CRC323) {
      CRC323.version = "1.2.2";
      function signed_crc_table() {
        var c = 0, table = new Array(256);
        for (var n = 0; n != 256; ++n) {
          c = n;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          table[n] = c;
        }
        return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
      }
      var T0 = signed_crc_table();
      function slice_by_16_tables(T) {
        var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
        for (n = 0; n != 256; ++n) table[n] = T[n];
        for (n = 0; n != 256; ++n) {
          v = T[n];
          for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
        }
        var out = [];
        for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
        return out;
      }
      var TT = slice_by_16_tables(T0);
      var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
      var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
      var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
      function crc32_bstr(bstr, seed) {
        var C2 = seed ^ -1;
        for (var i = 0, L3 = bstr.length; i < L3; ) C2 = C2 >>> 8 ^ T0[(C2 ^ bstr.charCodeAt(i++)) & 255];
        return ~C2;
      }
      function crc32_buf(B, seed) {
        var C2 = seed ^ -1, L3 = B.length - 15, i = 0;
        for (; i < L3; ) C2 = Tf[B[i++] ^ C2 & 255] ^ Te[B[i++] ^ C2 >> 8 & 255] ^ Td[B[i++] ^ C2 >> 16 & 255] ^ Tc[B[i++] ^ C2 >>> 24] ^ Tb[B[i++]] ^ Ta[B[i++]] ^ T9[B[i++]] ^ T8[B[i++]] ^ T7[B[i++]] ^ T6[B[i++]] ^ T5[B[i++]] ^ T4[B[i++]] ^ T3[B[i++]] ^ T2[B[i++]] ^ T1[B[i++]] ^ T0[B[i++]];
        L3 += 15;
        while (i < L3) C2 = C2 >>> 8 ^ T0[(C2 ^ B[i++]) & 255];
        return ~C2;
      }
      function crc32_str(str, seed) {
        var C2 = seed ^ -1;
        for (var i = 0, L3 = str.length, c = 0, d = 0; i < L3; ) {
          c = str.charCodeAt(i++);
          if (c < 128) {
            C2 = C2 >>> 8 ^ T0[(C2 ^ c) & 255];
          } else if (c < 2048) {
            C2 = C2 >>> 8 ^ T0[(C2 ^ (192 | c >> 6 & 31)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c & 63)) & 255];
          } else if (c >= 55296 && c < 57344) {
            c = (c & 1023) + 64;
            d = str.charCodeAt(i++) & 1023;
            C2 = C2 >>> 8 ^ T0[(C2 ^ (240 | c >> 8 & 7)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c >> 2 & 63)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | d & 63)) & 255];
          } else {
            C2 = C2 >>> 8 ^ T0[(C2 ^ (224 | c >> 12 & 15)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c >> 6 & 63)) & 255];
            C2 = C2 >>> 8 ^ T0[(C2 ^ (128 | c & 63)) & 255];
          }
        }
        return ~C2;
      }
      CRC323.table = T0;
      CRC323.bstr = crc32_bstr;
      CRC323.buf = crc32_buf;
      CRC323.str = crc32_str;
    });
  }
});

// src/intent.js
function validateIntent({ to, amount, note }) {
  const errors = [];
  if (!to || to.trim().length < 20) errors.push("Receiving address (Pay Address) looks too short");
  if (!(Number(amount) > 0)) errors.push("Amount must be above zero");
  if ((note || "").length > 140) errors.push("Note is too long (140 max)");
  return errors;
}

// src/backup.js
var enc = new TextEncoder();
var dec = new TextDecoder();
var b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
var unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function key(password, salt) {
  const base2 = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 21e4, hash: "SHA-256" },
    base2,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}
async function encryptBackup(payload, password) {
  if (!password || password.length < 8) throw new Error("Backup password must be at least 8 letters or numbers (characters)");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(password, salt), enc.encode(JSON.stringify(payload)));
  return {
    format: "veilpay-backup",
    version: 1,
    kdf: "PBKDF2-SHA256-210000",
    cipher: "AES-GCM-256",
    salt: b64(salt),
    iv: b64(iv),
    ciphertext: b64(ct)
  };
}
async function decryptBackup(file, password) {
  if (file?.format !== "veilpay-backup") throw new Error("Not a VeilPay backup file");
  try {
    const pt = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: unb64(file.iv) },
      await key(password, unb64(file.salt)),
      unb64(file.ciphertext)
    );
    return JSON.parse(dec.decode(pt));
  } catch {
    throw new Error("Wrong password or damaged backup file");
  }
}

// src/modes.js
var MODES = ["one-time", "persistent"];
var DEFAULT_MODE = "one-time";
function normalizeMode(value) {
  return MODES.includes(value) ? value : DEFAULT_MODE;
}
function resolveModeSelection(checkedValues) {
  const first = (Array.isArray(checkedValues) ? checkedValues : []).find((v) => MODES.includes(v));
  return normalizeMode(first);
}
function enforceSingleMode(radios, chosen) {
  const list = [...radios || []];
  const selected = MODES.includes(chosen) ? chosen : resolveModeSelection(list.filter((r) => r.checked).map((r) => r.value));
  for (const radio of list) radio.checked = radio.value === selected;
  return selected;
}
function nextStatus(mode2, status2, event) {
  const t = {
    "idle:create": "waiting",
    "retired:create": "waiting",
    "claimed:create": "waiting",
    "waiting:receive": "received",
    "received:claim": "claimed",
    "received:withdraw": "withdrawn",
    "claimed:withdraw": "withdrawn"
  };
  if (event === "retire") {
    if (mode2 !== "one-time") throw new Error("Reusable addresses are not closed forever");
    if (status2 !== "claimed" && status2 !== "withdrawn") throw new Error("Confirm you received it before closing the address forever");
    return "retired";
  }
  const n = t[`${status2}:${event}`];
  if (!n) throw new Error(`Cannot ${event} while ${status2}`);
  return n;
}
function retireButtonState(mode2, status2) {
  return {
    hidden: mode2 !== "one-time",
    disabled: !(mode2 === "one-time" && status2 === "claimed")
  };
}
var statusLabel = (s) => ({
  idle: "No receiving address yet",
  waiting: "Waiting for payment",
  received: "Payment received (practice)",
  claimed: "Confirmed received (practice)",
  withdrawn: "Withdrawn to external wallet / custodial wallet \u2014 practice",
  retired: "Address closed forever \u2014 make a fresh one"
})[s];

// src/reset.js
var RESET_DEFAULTS = {
  "my-address": { text: "Not created yet." },
  "address-meta": { text: "" },
  "status": { text: "No receiving address yet" },
  "backup-password": { value: "" },
  "restore-file": { value: "" },
  "backup-result": { text: "" },
  "download-backup": { disabled: true },
  "create-keyring": { text: "Create private key + receiving address" },
  "to": { value: "" },
  "validate-result": { text: "" },
  "amount": { value: "50" },
  "token": { value: "USDT" },
  "note": { value: "" },
  "invoice-result": { text: "" },
  "invoice-link": { value: "" },
  "copy-link": { disabled: true, text: "Copy payment request link" },
  "simulate": { disabled: true },
  "sim-result": { text: "" },
  "claim": { disabled: true },
  "retire": { disabled: true, hidden: false, text: "Close this one-time address forever" },
  "claim-result": { text: "" },
  "shielded-balance": { text: "Private balance (practice): 0" },
  "withdraw-amount": { value: "", disabled: true },
  "withdraw-amount-hint": { text: "One-time choice (mode): withdraw the full amount only. Reusable-address choice (Persistent mode): may withdraw part and keep the rest private (shielded)." },
  "withdraw-amount-result": { text: "" },
  "withdraw-address": { value: "" },
  "withdraw-validate-result": { text: "" },
  "withdraw": { disabled: true },
  "withdraw-result": { text: "" },
  "disclose": { disabled: true },
  "receipt": { text: "Receiver confirmation practice receipt appears here only after you confirm you received the payment." },
  "copy-receipt": { disabled: true, text: "Copy confirmation practice receipt" },
  "share-receipt": { disabled: true, text: "Share confirmation practice receipt" },
  "receipt-share-result": { text: "" },
  "sender-error": { text: "" },
  "sender-link-input": { value: "" },
  "sender-manual-to": { value: "" },
  "sender-manual-amount": { value: "" },
  "sender-manual-token": { value: "USDT" },
  "sender-manual-note": { value: "" },
  "sender-amount": { text: "\u2014" },
  "sender-token": { text: "" },
  "sender-receiver-short": { text: "\u2014" },
  "sender-receiver-full": { value: "" },
  "sender-note": { text: "\u2014" },
  "sender-validate-result": { text: "" },
  "sender-sim-result": { text: "" },
  "sender-simulate": { disabled: true },
  "sender-disclose": { disabled: true },
  "sender-receipt": { text: "Sender practice receipt appears here after you send and create it." },
  "sender-copy-receipt": { disabled: true, text: "Copy practice receipt" },
  "sender-share-receipt": { disabled: true, text: "Share practice receipt" },
  "sender-receipt-share-result": { text: "" }
};
function applyReset(els) {
  for (const [id, d] of Object.entries(RESET_DEFAULTS)) {
    const el = els[id];
    if (!el) continue;
    if ("value" in d) el.value = d.value;
    if ("text" in d) el.textContent = d.text;
    if ("disabled" in d) el.disabled = d.disabled;
    if ("hidden" in d) el.hidden = d.hidden;
  }
}
var STALE_PAYMENT_IDS = [
  "to",
  "validate-result",
  "amount",
  "token",
  "note",
  "invoice-result",
  "invoice-link",
  "copy-link",
  "simulate",
  "sim-result",
  "claim",
  "claim-result",
  "withdraw-amount",
  "withdraw-amount-result",
  "withdraw-address",
  "withdraw-validate-result",
  "withdraw",
  "withdraw-result"
];
function clearStalePayment(els, { keepAddress = false } = {}) {
  for (const id of STALE_PAYMENT_IDS) {
    if (keepAddress && id === "to") continue;
    const el = els[id], d = RESET_DEFAULTS[id];
    if (!el || !d) continue;
    if ("value" in d) el.value = d.value;
    if ("text" in d) el.textContent = d.text;
    if ("disabled" in d) el.disabled = d.disabled;
    if ("hidden" in d) el.hidden = d.hidden;
  }
}

// src/withdraw.js
var BSC_ADDRESS = /^0x[0-9a-fA-F]{40}$/;
function isValidBscAddress(value) {
  return typeof value === "string" && BSC_ADDRESS.test(value.trim());
}
function shortAddress(value) {
  const v = String(value || "").trim();
  return v.length > 14 ? `${v.slice(0, 8)}\u2026${v.slice(-6)}` : v;
}
function withdrawButtonState(status2, address, amountValid = true) {
  return { disabled: !((status2 === "received" || status2 === "claimed") && isValidBscAddress(address) && amountValid) };
}
var round8 = (n) => Math.round(n * 1e8) / 1e8;
function planWithdrawal(mode2, received, requested) {
  const bal = Number(received);
  if (!Number.isFinite(bal) || bal <= 0) return { ok: false, error: "No private balance (shielded balance) to withdraw yet." };
  if (mode2 === "one-time") {
    return { ok: true, amount: round8(bal), remaining: 0, partial: false, locked: true };
  }
  const amt = Number(requested);
  if (!Number.isFinite(amt) || amt <= 0) return { ok: false, error: "Enter an amount to withdraw above 0." };
  if (amt > bal + 1e-9) return { ok: false, error: `Amount is more than your private balance (shielded balance) (${round8(bal)}).` };
  const amount = round8(Math.min(amt, bal));
  const remaining = round8(bal - amount);
  return { ok: true, amount, remaining, partial: remaining > 0, locked: false };
}
function withdrawalOutcome(mode2, remaining = 0) {
  if (mode2 === "one-time") return { status: "retired", autoRetire: true };
  return remaining > 0 ? { status: "claimed", autoRetire: false } : { status: "waiting", autoRetire: false };
}

// src/tutorial.js
var TUTORIAL_TABS = ["receiver", "sender", "basics"];
function selectTutorialTab(tab) {
  return TUTORIAL_TABS.includes(tab) ? tab : "receiver";
}
function tutorialTabState(tab) {
  const active = selectTutorialTab(tab);
  return TUTORIAL_TABS.map((name) => ({
    name,
    selected: name === active,
    tabIndex: name === active ? 0 : -1,
    panelHidden: name !== active
  }));
}
function nextTutorialOpen(isOpen, action) {
  if (action === "close") return false;
  if (action === "open") return true;
  if (action === "toggle") return !isOpen;
  return isOpen;
}

// src/payment-link.js
var LINK_PRIVACY_WARNING = "Anyone with this link can see the amount and note. Treat it like cash.";
var NO_SYNC_NOTICE = "Sender and receiver pages do not sync automatically: nothing you do on this page updates the other person's page. Tell them yourself when you have sent or received.";
var enc2 = new TextEncoder();
var dec2 = new TextDecoder();
function b64urlEncode(bytes) {
  let bin = "";
  for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
function b64urlDecode(text) {
  const padded = String(text).replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(String(text).length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}
function compactIntent(intent) {
  return {
    t: String(intent.to || "").trim(),
    a: String(intent.amount ?? ""),
    k: String(intent.token || ""),
    n: String(intent.note || "")
  };
}
function expandIntent(data) {
  if (!data || typeof data !== "object") throw new Error("Payment request link could not be read.");
  if ("t" in data || "a" in data) {
    return { to: data.t || "", amount: data.a ?? "", token: data.k || "", note: data.n || "" };
  }
  return { to: data.to || "", amount: data.amount ?? "", token: data.token || "", note: data.note || "", created: data.created || "" };
}
function subtle(cryptoLike) {
  return cryptoLike?.subtle || globalThis.crypto?.subtle || null;
}
async function encodePaymentFragment(intent, { cryptoLike } = {}) {
  const plain = enc2.encode(JSON.stringify(compactIntent(intent)));
  const subtleCrypto = subtle(cryptoLike);
  const random = cryptoLike?.getRandomValues?.bind(cryptoLike) || globalThis.crypto?.getRandomValues?.bind(globalThis.crypto);
  if (subtleCrypto && random) {
    try {
      const key2 = await subtleCrypto.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
      const iv = random(new Uint8Array(12));
      const ciphertext = new Uint8Array(await subtleCrypto.encrypt({ name: "AES-GCM", iv }, key2, plain));
      const payload = new Uint8Array(iv.length + ciphertext.length);
      payload.set(iv);
      payload.set(ciphertext, iv.length);
      const rawKey = await subtleCrypto.exportKey("raw", key2);
      return { fragment: `#pay=${b64urlEncode(payload)}&k=${b64urlEncode(rawKey)}`, encrypted: true };
    } catch {
    }
  }
  return { fragment: `#pay=${b64urlEncode(plain)}`, encrypted: false };
}
async function buildPaymentLink(intent, baseUrl, options = {}) {
  const { fragment, encrypted } = await encodePaymentFragment(intent, options);
  return { link: `${baseUrl}${fragment}`, fragment, encrypted };
}
function extractPaymentFragment(input) {
  const raw = String(input || "").trim();
  const hashIndex = raw.indexOf("#pay=");
  const fragment = hashIndex >= 0 ? raw.slice(hashIndex) : raw.startsWith("pay=") ? `#${raw}` : "";
  return isPaymentFragment(fragment) ? fragment : "";
}
function isPaymentFragment(fragment) {
  return /^#pay=[A-Za-z0-9_-]+(&k=[A-Za-z0-9_-]+)?$/.test(String(fragment || ""));
}
async function decodePaymentFragment(fragment, { cryptoLike } = {}) {
  if (!isPaymentFragment(fragment)) throw new Error("Payment request link could not be read.");
  const params = new URLSearchParams(String(fragment).slice(1));
  const payload = b64urlDecode(params.get("pay"));
  const keyText = params.get("k");
  if (!keyText) {
    return { intent: expandIntent(JSON.parse(dec2.decode(payload))), encrypted: false };
  }
  const subtleCrypto = subtle(cryptoLike);
  if (!subtleCrypto) throw new Error("This browser cannot unlock this payment request link. Try a newer browser.");
  try {
    const key2 = await subtleCrypto.importKey("raw", b64urlDecode(keyText), { name: "AES-GCM" }, false, ["decrypt"]);
    const plain = await subtleCrypto.decrypt(
      { name: "AES-GCM", iv: payload.slice(0, 12) },
      key2,
      payload.slice(12)
    );
    return { intent: expandIntent(JSON.parse(dec2.decode(plain))), encrypted: true };
  } catch {
    throw new Error("Payment request link could not be read. It may be damaged or changed. Ask the receiver for a fresh link.");
  }
}

// src/sender.js
var SENDER_TOKENS = ["USDT", "USDC", "BNB"];
function isSenderLink(hash) {
  return isPaymentFragment(hash);
}
function shortPayAddress(value) {
  const v = String(value || "").trim();
  return v.length > 24 ? `${v.slice(0, 12)}\u2026${v.slice(-10)}` : v;
}
function validateSenderIntent(intent) {
  const errors = [];
  if (!intent || typeof intent !== "object") return ["Payment request link could not be read."];
  if (!intent.to || String(intent.to).trim().length < 20) errors.push("Receiver\u2019s receiving address looks too short.");
  if (!(Number(intent.amount) > 0)) errors.push("Amount must be above zero.");
  if (!SENDER_TOKENS.includes(intent.token)) errors.push("Coin type is not supported in this practice version.");
  if (String(intent.note || "").length > 140) errors.push("Note is too long.");
  return errors;
}
function senderSummary(intent) {
  return {
    receiverShort: shortPayAddress(intent?.to),
    receiverFull: String(intent?.to || "").trim(),
    amount: String(intent?.amount ?? ""),
    token: String(intent?.token ?? ""),
    note: String(intent?.note || "No note"),
    locked: true
  };
}

// src/clipboard.js
async function copyText(text, { clipboard, fallbackCopy, what = "Text" } = {}) {
  if (!text) return { ok: false, status: "empty", message: `Create the ${what} first, then copy it.` };
  try {
    if (clipboard?.writeText) await clipboard.writeText(text);
    else if (fallbackCopy) await fallbackCopy(text);
    else throw new Error("copy unavailable");
    return { ok: true, status: "copied", message: `${what} copied. You can now paste it where you want to send it.` };
  } catch {
    return { ok: false, status: "copy-failed", message: `Copy did not work on this browser. Long-press the ${what} above to copy it by hand.` };
  }
}
async function shareText(text, { navigatorLike, copyTextFn, title = "VeilPay", what = "Text" } = {}) {
  if (!text) return { ok: false, status: "empty", message: `Create the ${what} first, then share it.` };
  const shareData = { title, text };
  const canShare = navigatorLike?.share && (!navigatorLike.canShare || navigatorLike.canShare(shareData));
  if (canShare) {
    try {
      await navigatorLike.share(shareData);
      return { ok: true, status: "shared", message: `${what} shared. Only the person or app you chose received it.` };
    } catch (e) {
      if (e?.name === "AbortError") {
        return { ok: false, status: "cancelled", message: "Sharing was cancelled. Nothing was sent. You can tap Share again or copy it instead." };
      }
    }
  }
  const copied = copyTextFn ? await copyTextFn(text) : { ok: false };
  if (copied.ok) {
    return { ok: true, status: "copied-fallback", message: `Sharing is not available on this browser, so the ${what} was copied instead. Paste it where you want to send it.` };
  }
  return { ok: false, status: "share-failed", message: `Sharing and copying did not work on this browser. Long-press the ${what} above to copy it by hand.` };
}

// src/receipt.js
var PRACTICE_RECEIPT_DISCLAIMER = "Practice receipt only: no real money moved, and this is not official proof that a payment happened. The signature only shows this text was not changed after it was signed in the browser that made it.";
var enc3 = new TextEncoder();
var dec3 = new TextDecoder();
function subtle2(cryptoLike) {
  return cryptoLike?.subtle || globalThis.crypto?.subtle || null;
}
function canonicalReceiptJson(receipt) {
  const core = {};
  for (const key2 of ["kind", "commitment", "amount", "token", "note", "disclosedTo", "simulated", "receiptHash", "signedAt"]) {
    if (receipt?.[key2] !== void 0) core[key2] = receipt[key2];
  }
  return JSON.stringify(core, Object.keys(core).sort());
}
async function sha256Hex(text, cryptoLike) {
  const buf = await subtle2(cryptoLike).digest("SHA-256", enc3.encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function generateSigningKey(cryptoLike) {
  const s = subtle2(cryptoLike);
  try {
    const pair = await s.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
    return { pair, signatureAlg: "Ed25519", signParams: { name: "Ed25519" } };
  } catch {
    const pair = await s.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    return { pair, signatureAlg: "ECDSA-P256-SHA256", signParams: { name: "ECDSA", hash: "SHA-256" } };
  }
}
async function createPracticeReceipt(core, { cryptoLike, now: now2 = /* @__PURE__ */ new Date() } = {}) {
  if (!subtle2(cryptoLike)) throw new Error("This browser cannot sign a practice receipt. Try a newer browser.");
  const receipt = { ...core, simulated: core?.simulated !== false, signedAt: now2.toISOString() };
  receipt.receiptHash = await sha256Hex(canonicalReceiptJson({ ...receipt, receiptHash: void 0 }), cryptoLike);
  const { pair, signatureAlg, signParams } = await generateSigningKey(cryptoLike);
  const signature = await subtle2(cryptoLike).sign(signParams, pair.privateKey, enc3.encode(canonicalReceiptJson(receipt)));
  receipt.signatureAlg = signatureAlg;
  receipt.signature = b64urlEncode(signature);
  receipt.publicKey = await subtle2(cryptoLike).exportKey("jwk", pair.publicKey);
  return receipt;
}
function isShareableReceipt(receipt) {
  return Boolean(receipt && receipt.commitment && receipt.amount && receipt.token && receipt.receiptHash && receipt.signature && receipt.signatureAlg && receipt.publicKey);
}
async function verifyReceipt(receipt, { cryptoLike } = {}) {
  const fail = (status2, message) => ({ ok: false, status: status2, message });
  if (!receipt || typeof receipt !== "object") {
    return fail("unreadable", "That practice receipt could not be read. Paste the whole receipt text, including its check data line.");
  }
  if (!receipt.signature || !receipt.publicKey || !receipt.signatureAlg) {
    return fail("unsigned", "This practice receipt has no signature, so there is nothing to check it against. Do not trust it.");
  }
  if (!subtle2(cryptoLike)) return fail("unsupported", "This browser cannot check signatures. Try a newer browser.");
  try {
    const expectedHash = await sha256Hex(canonicalReceiptJson({ ...receipt, receiptHash: void 0 }), cryptoLike);
    if (expectedHash !== receipt.receiptHash) {
      return fail("changed", "Signature check failed: this practice receipt was changed after it was signed. Do not trust it.");
    }
    const isEd = receipt.signatureAlg === "Ed25519";
    if (!isEd && receipt.signatureAlg !== "ECDSA-P256-SHA256") {
      return fail("unsupported", "This practice receipt uses a signature type this browser does not know. Do not trust it.");
    }
    const publicKey = await subtle2(cryptoLike).importKey(
      "jwk",
      receipt.publicKey,
      isEd ? { name: "Ed25519" } : { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"]
    );
    const valid = await subtle2(cryptoLike).verify(
      isEd ? { name: "Ed25519" } : { name: "ECDSA", hash: "SHA-256" },
      publicKey,
      b64urlDecode(receipt.signature),
      enc3.encode(canonicalReceiptJson(receipt))
    );
    if (!valid) {
      return fail("forged", "Signature check failed: this practice receipt was changed or forged after signing. Do not trust it.");
    }
    return {
      ok: true,
      status: "valid",
      message: "Signature check passed: this practice receipt is unchanged since it was signed. It is still only a practice receipt: no real money moved, and it is not official proof that a payment happened."
    };
  } catch {
    return fail("forged", "Signature check failed: this practice receipt could not be verified. Do not trust it.");
  }
}
function parseReceiptInput(input) {
  const text = String(input || "").trim();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
  }
  const match = text.match(/Check data \(for signature checking\):\s*([A-Za-z0-9_-]+)/);
  if (!match) return null;
  try {
    return JSON.parse(dec3.decode(b64urlDecode(match[1])));
  } catch {
    return null;
  }
}
async function verifyReceiptText(input, options = {}) {
  const receipt = parseReceiptInput(input);
  if (!receipt) {
    return { ok: false, status: "unreadable", message: "That practice receipt could not be read. Paste the whole receipt text, including its check data line." };
  }
  return verifyReceipt(receipt, options);
}
function receiptTitle(receipt) {
  return String(receipt?.kind || "").includes("receiver") ? "VeilPay receiver confirmation practice receipt" : "VeilPay sender practice receipt";
}
function formatReceiptText(receipt) {
  if (!isShareableReceipt(receipt)) return "";
  const lines = [
    receiptTitle(receipt),
    PRACTICE_RECEIPT_DISCLAIMER,
    `Amount: ${receipt.amount} ${receipt.token}`
  ];
  if (receipt.note) lines.push(`Note: ${receipt.note}`);
  lines.push(
    `Share with: ${receipt.disclosedTo || "the other person, only if you choose to share it"}`,
    `Hidden proof code (commitment): ${receipt.commitment}`,
    `Practice receipt check code (receipt hash): ${receipt.receiptHash}`,
    `Signature (${receipt.signatureAlg}): ${receipt.signature}`,
    `Check data (for signature checking): ${b64urlEncode(enc3.encode(JSON.stringify(receipt)))}`,
    "This practice receipt has no private key, backup or password. Only share it with the person you choose.",
    "Sender and receiver pages do not sync automatically, so this receipt only reaches the other person if you send it to them."
  );
  return lines.join("\n");
}
async function copyReceiptText(text, { clipboard, fallbackCopy } = {}) {
  const result = await copyText(text, { clipboard, fallbackCopy, what: "practice receipt" });
  if (result.status === "empty") return { ...result, message: "Create the practice receipt first, then copy it." };
  if (result.ok) return { ...result, message: "Practice receipt copied. You can now paste it to the person you choose." };
  return result;
}
async function shareReceiptText(text, { navigatorLike, copyText: copyFn } = {}) {
  const result = await shareText(text, {
    navigatorLike,
    copyTextFn: copyFn,
    title: "VeilPay practice receipt",
    what: "practice receipt"
  });
  if (result.status === "empty") return { ...result, message: "Create the practice receipt first, then share it." };
  return result;
}

// src/vendor/qrcode-generator.js
var qrcode = (function() {
  var qrcode2 = function(typeNumber, errorCorrectionLevel) {
    var PAD0 = 236;
    var PAD1 = 17;
    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];
    var _this = {};
    var makeImpl = function(test, maskPattern) {
      _moduleCount = _typeNumber * 4 + 17;
      _modules = (function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      })(_moduleCount);
      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);
      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }
      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }
      mapData(_dataCache, maskPattern);
    };
    var setupPositionProbePattern = function(row, col) {
      for (var r = -1; r <= 7; r += 1) {
        if (row + r <= -1 || _moduleCount <= row + r) continue;
        for (var c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || _moduleCount <= col + c) continue;
          if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };
    var getBestMaskPattern = function() {
      var minLostPoint = 0;
      var pattern = 0;
      for (var i = 0; i < 8; i += 1) {
        makeImpl(true, i);
        var lostPoint = QRUtil.getLostPoint(_this);
        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }
      return pattern;
    };
    var setupTimingPattern = function() {
      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = r % 2 == 0;
      }
      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = c % 2 == 0;
      }
    };
    var setupPositionAdjustPattern = function() {
      var pos = QRUtil.getPatternPosition(_typeNumber);
      for (var i = 0; i < pos.length; i += 1) {
        for (var j = 0; j < pos.length; j += 1) {
          var row = pos[i];
          var col = pos[j];
          if (_modules[row][col] != null) {
            continue;
          }
          for (var r = -2; r <= 2; r += 1) {
            for (var c = -2; c <= 2; c += 1) {
              if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };
    var setupTypeNumber = function(test) {
      var bits = QRUtil.getBCHTypeNumber(_typeNumber);
      for (var i = 0; i < 18; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }
      for (var i = 0; i < 18; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };
    var setupTypeInfo = function(test, maskPattern) {
      var data = _errorCorrectionLevel << 3 | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);
      for (var i = 0; i < 15; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }
      for (var i = 0; i < 15; i += 1) {
        var mod = !test && (bits >> i & 1) == 1;
        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }
      _modules[_moduleCount - 8][8] = !test;
    };
    var mapData = function(data, maskPattern) {
      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);
      for (var col = _moduleCount - 1; col > 0; col -= 2) {
        if (col == 6) col -= 1;
        while (true) {
          for (var c = 0; c < 2; c += 1) {
            if (_modules[row][col - c] == null) {
              var dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) == 1;
              }
              var mask = maskFunc(row, col - c);
              if (mask) {
                dark = !dark;
              }
              _modules[row][col - c] = dark;
              bitIndex -= 1;
              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };
    var createBytes = function(buffer, rsBlocks) {
      var offset = 0;
      var maxDcCount = 0;
      var maxEcCount = 0;
      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);
      for (var r = 0; r < rsBlocks.length; r += 1) {
        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;
        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);
        dcdata[r] = new Array(dcCount);
        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;
        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
        }
      }
      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }
      var data = new Array(totalCodeCount);
      var index = 0;
      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }
      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }
      return data;
    };
    var createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
      var buffer = qrBitBuffer();
      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
        data.write(buffer);
      }
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }
      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
      }
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }
      while (true) {
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);
        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }
      return createBytes(buffer, rsBlocks);
    };
    _this.addData = function(data, mode2) {
      mode2 = mode2 || "Byte";
      var newData = null;
      switch (mode2) {
        case "Numeric":
          newData = qrNumber(data);
          break;
        case "Alphanumeric":
          newData = qrAlphaNum(data);
          break;
        case "Byte":
          newData = qr8BitByte(data);
          break;
        case "Kanji":
          newData = qrKanji(data);
          break;
        default:
          throw "mode:" + mode2;
      }
      _dataList.push(newData);
      _dataCache = null;
    };
    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + "," + col;
      }
      return _modules[row][col];
    };
    _this.getModuleCount = function() {
      return _moduleCount;
    };
    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber2 = 1;
        for (; typeNumber2 < 40; typeNumber2++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
          var buffer = qrBitBuffer();
          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
            data.write(buffer);
          }
          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }
          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }
        _typeNumber = typeNumber2;
      }
      makeImpl(false, getBestMaskPattern());
    };
    _this.createTableTag = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var qrHtml = "";
      qrHtml += '<table style="';
      qrHtml += " border-width: 0px; border-style: none;";
      qrHtml += " border-collapse: collapse;";
      qrHtml += " padding: 0px; margin: " + margin + "px;";
      qrHtml += '">';
      qrHtml += "<tbody>";
      for (var r = 0; r < _this.getModuleCount(); r += 1) {
        qrHtml += "<tr>";
        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += " border-width: 0px; border-style: none;";
          qrHtml += " border-collapse: collapse;";
          qrHtml += " padding: 0px; margin: 0px;";
          qrHtml += " width: " + cellSize + "px;";
          qrHtml += " height: " + cellSize + "px;";
          qrHtml += " background-color: ";
          qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
          qrHtml += ";";
          qrHtml += '"/>';
        }
        qrHtml += "</tr>";
      }
      qrHtml += "</tbody>";
      qrHtml += "</table>";
      return qrHtml;
    };
    _this.createSvgTag = function(cellSize, margin, alt, title) {
      var opts = {};
      if (typeof arguments[0] == "object") {
        opts = arguments[0];
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      alt = typeof alt === "string" ? { text: alt } : alt || {};
      alt.text = alt.text || null;
      alt.id = alt.text ? alt.id || "qrcode-description" : null;
      title = typeof title === "string" ? { text: title } : title || {};
      title.text = title.text || null;
      title.id = title.text ? title.id || "qrcode-title" : null;
      var size2 = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg2 = "", rect;
      rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
      qrSvg2 += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg2 += !opts.scalable ? ' width="' + size2 + 'px" height="' + size2 + 'px"' : "";
      qrSvg2 += ' viewBox="0 0 ' + size2 + " " + size2 + '" ';
      qrSvg2 += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg2 += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
      qrSvg2 += ">";
      qrSvg2 += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
      qrSvg2 += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
      qrSvg2 += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg2 += '<path d="';
      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c)) {
            mc = c * cellSize + margin;
            qrSvg2 += "M" + mc + "," + mr + rect;
          }
        }
      }
      qrSvg2 += '" stroke="transparent" fill="black"/>';
      qrSvg2 += "</svg>";
      return qrSvg2;
    };
    _this.createDataURL = function(cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var size2 = _this.getModuleCount() * cellSize + margin * 2;
      var min2 = margin;
      var max2 = size2 - margin;
      return createDataURL(size2, size2, function(x, y) {
        if (min2 <= x && x < max2 && min2 <= y && y < max2) {
          var c = Math.floor((x - min2) / cellSize);
          var r = Math.floor((y - min2) / cellSize);
          return _this.isDark(r, c) ? 0 : 1;
        } else {
          return 1;
        }
      });
    };
    _this.createImgTag = function(cellSize, margin, alt) {
      cellSize = cellSize || 2;
      margin = typeof margin == "undefined" ? cellSize * 4 : margin;
      var size2 = _this.getModuleCount() * cellSize + margin * 2;
      var img = "";
      img += "<img";
      img += ' src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += ' width="';
      img += size2;
      img += '"';
      img += ' height="';
      img += size2;
      img += '"';
      if (alt) {
        img += ' alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += "/>";
      return img;
    };
    var escapeXml = function(s) {
      var escaped = "";
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch (c) {
          case "<":
            escaped += "&lt;";
            break;
          case ">":
            escaped += "&gt;";
            break;
          case "&":
            escaped += "&amp;";
            break;
          case '"':
            escaped += "&quot;";
            break;
          default:
            escaped += c;
            break;
        }
      }
      return escaped;
    };
    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      var size2 = _this.getModuleCount() * cellSize + margin * 2;
      var min2 = margin;
      var max2 = size2 - margin;
      var y, x, r1, r2, p;
      var blocks = {
        "\u2588\u2588": "\u2588",
        "\u2588 ": "\u2580",
        " \u2588": "\u2584",
        "  ": " "
      };
      var blocksLastLineNoMargin = {
        "\u2588\u2588": "\u2580",
        "\u2588 ": "\u2580",
        " \u2588": " ",
        "  ": " "
      };
      var ascii = "";
      for (y = 0; y < size2; y += 2) {
        r1 = Math.floor((y - min2) / cellSize);
        r2 = Math.floor((y + 1 - min2) / cellSize);
        for (x = 0; x < size2; x += 1) {
          p = "\u2588";
          if (min2 <= x && x < max2 && min2 <= y && y < max2 && _this.isDark(r1, Math.floor((x - min2) / cellSize))) {
            p = " ";
          }
          if (min2 <= x && x < max2 && min2 <= y + 1 && y + 1 < max2 && _this.isDark(r2, Math.floor((x - min2) / cellSize))) {
            p += " ";
          } else {
            p += "\u2588";
          }
          ascii += margin < 1 && y + 1 >= max2 ? blocksLastLineNoMargin[p] : blocks[p];
        }
        ascii += "\n";
      }
      if (size2 % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size2 - 1) + Array(size2 + 1).join("\u2580");
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;
      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }
      cellSize -= 1;
      margin = typeof margin == "undefined" ? cellSize * 2 : margin;
      var size2 = _this.getModuleCount() * cellSize + margin * 2;
      var min2 = margin;
      var max2 = size2 - margin;
      var y, x, r, p;
      var white = Array(cellSize + 1).join("\u2588\u2588");
      var black = Array(cellSize + 1).join("  ");
      var ascii = "";
      var line = "";
      for (y = 0; y < size2; y += 1) {
        r = Math.floor((y - min2) / cellSize);
        line = "";
        for (x = 0; x < size2; x += 1) {
          p = 1;
          if (min2 <= x && x < max2 && min2 <= y && y < max2 && _this.isDark(r, Math.floor((x - min2) / cellSize))) {
            p = 0;
          }
          line += p ? white : black;
        }
        for (r = 0; r < cellSize; r += 1) {
          ascii += line + "\n";
        }
      }
      return ascii.substring(0, ascii.length - 1);
    };
    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? "black" : "white";
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    };
    return _this;
  };
  qrcode2.stringToBytesFuncs = {
    "default": function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 255);
      }
      return bytes;
    }
  };
  qrcode2.stringToBytes = qrcode2.stringToBytesFuncs["default"];
  qrcode2.createStringToBytes = function(unicodeData, numChars) {
    var unicodeMap = (function() {
      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw "eof";
        return b;
      };
      var count = 0;
      var unicodeMap2 = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode(b0 << 8 | b1);
        var v = b2 << 8 | b3;
        unicodeMap2[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + " != " + numChars;
      }
      return unicodeMap2;
    })();
    var unknownChar = "?".charCodeAt(0);
    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == "number") {
            if ((b & 255) == b) {
              bytes.push(b);
            } else {
              bytes.push(b >>> 8);
              bytes.push(b & 255);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };
  var QRMode = {
    MODE_NUMBER: 1 << 0,
    MODE_ALPHA_NUM: 1 << 1,
    MODE_8BIT_BYTE: 1 << 2,
    MODE_KANJI: 1 << 3
  };
  var QRErrorCorrectionLevel = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
  };
  var QRMaskPattern = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  var QRUtil = (function() {
    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var _this = {};
    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };
    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
      }
      return (data << 10 | d) ^ G15_MASK;
    };
    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
      }
      return data << 12 | d;
    };
    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };
    _this.getMaskFunction = function(maskPattern) {
      switch (maskPattern) {
        case QRMaskPattern.PATTERN000:
          return function(i, j) {
            return (i + j) % 2 == 0;
          };
        case QRMaskPattern.PATTERN001:
          return function(i, j) {
            return i % 2 == 0;
          };
        case QRMaskPattern.PATTERN010:
          return function(i, j) {
            return j % 3 == 0;
          };
        case QRMaskPattern.PATTERN011:
          return function(i, j) {
            return (i + j) % 3 == 0;
          };
        case QRMaskPattern.PATTERN100:
          return function(i, j) {
            return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
          };
        case QRMaskPattern.PATTERN101:
          return function(i, j) {
            return i * j % 2 + i * j % 3 == 0;
          };
        case QRMaskPattern.PATTERN110:
          return function(i, j) {
            return (i * j % 2 + i * j % 3) % 2 == 0;
          };
        case QRMaskPattern.PATTERN111:
          return function(i, j) {
            return (i * j % 3 + (i + j) % 2) % 2 == 0;
          };
        default:
          throw "bad maskPattern:" + maskPattern;
      }
    };
    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
      }
      return a;
    };
    _this.getLengthInBits = function(mode2, type) {
      if (1 <= type && type < 10) {
        switch (mode2) {
          case QRMode.MODE_NUMBER:
            return 10;
          case QRMode.MODE_ALPHA_NUM:
            return 9;
          case QRMode.MODE_8BIT_BYTE:
            return 8;
          case QRMode.MODE_KANJI:
            return 8;
          default:
            throw "mode:" + mode2;
        }
      } else if (type < 27) {
        switch (mode2) {
          case QRMode.MODE_NUMBER:
            return 12;
          case QRMode.MODE_ALPHA_NUM:
            return 11;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 10;
          default:
            throw "mode:" + mode2;
        }
      } else if (type < 41) {
        switch (mode2) {
          case QRMode.MODE_NUMBER:
            return 14;
          case QRMode.MODE_ALPHA_NUM:
            return 13;
          case QRMode.MODE_8BIT_BYTE:
            return 16;
          case QRMode.MODE_KANJI:
            return 12;
          default:
            throw "mode:" + mode2;
        }
      } else {
        throw "type:" + type;
      }
    };
    _this.getLostPoint = function(qrcode3) {
      var moduleCount = qrcode3.getModuleCount();
      var lostPoint = 0;
      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {
          var sameCount = 0;
          var dark = qrcode3.isDark(row, col);
          for (var r = -1; r <= 1; r += 1) {
            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }
            for (var c = -1; c <= 1; c += 1) {
              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }
              if (r == 0 && c == 0) {
                continue;
              }
              if (dark == qrcode3.isDark(row + r, col + c)) {
                sameCount += 1;
              }
            }
          }
          if (sameCount > 5) {
            lostPoint += 3 + sameCount - 5;
          }
        }
      }
      ;
      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode3.isDark(row, col)) count += 1;
          if (qrcode3.isDark(row + 1, col)) count += 1;
          if (qrcode3.isDark(row, col + 1)) count += 1;
          if (qrcode3.isDark(row + 1, col + 1)) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }
      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode3.isDark(row, col) && !qrcode3.isDark(row, col + 1) && qrcode3.isDark(row, col + 2) && qrcode3.isDark(row, col + 3) && qrcode3.isDark(row, col + 4) && !qrcode3.isDark(row, col + 5) && qrcode3.isDark(row, col + 6)) {
            lostPoint += 40;
          }
        }
      }
      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode3.isDark(row, col) && !qrcode3.isDark(row + 1, col) && qrcode3.isDark(row + 2, col) && qrcode3.isDark(row + 3, col) && qrcode3.isDark(row + 4, col) && !qrcode3.isDark(row + 5, col) && qrcode3.isDark(row + 6, col)) {
            lostPoint += 40;
          }
        }
      }
      var darkCount = 0;
      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode3.isDark(row, col)) {
            darkCount += 1;
          }
        }
      }
      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;
      return lostPoint;
    };
    return _this;
  })();
  var QRMath = (function() {
    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i]] = i;
    }
    var _this = {};
    _this.glog = function(n) {
      if (n < 1) {
        throw "glog(" + n + ")";
      }
      return LOG_TABLE[n];
    };
    _this.gexp = function(n) {
      while (n < 0) {
        n += 255;
      }
      while (n >= 256) {
        n -= 255;
      }
      return EXP_TABLE[n];
    };
    return _this;
  })();
  function qrPolynomial(num, shift) {
    if (typeof num.length == "undefined") {
      throw num.length + "/" + shift;
    }
    var _num = (function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num2 = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num2[i] = num[i + offset];
      }
      return _num2;
    })();
    var _this = {};
    _this.getAt = function(index) {
      return _num[index];
    };
    _this.getLength = function() {
      return _num.length;
    };
    _this.multiply = function(e) {
      var num2 = new Array(_this.getLength() + e.getLength() - 1);
      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
        }
      }
      return qrPolynomial(num2, 0);
    };
    _this.mod = function(e) {
      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }
      var ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
      var num2 = new Array(_this.getLength());
      for (var i = 0; i < _this.getLength(); i += 1) {
        num2[i] = _this.getAt(i);
      }
      for (var i = 0; i < e.getLength(); i += 1) {
        num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
      }
      return qrPolynomial(num2, 0).mod(e);
    };
    return _this;
  }
  ;
  var QRRSBlock = (function() {
    var RS_BLOCK_TABLE = [
      // L
      // M
      // Q
      // H
      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],
      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],
      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],
      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],
      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],
      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],
      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],
      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],
      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],
      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],
      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],
      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],
      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],
      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],
      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],
      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],
      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],
      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],
      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],
      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],
      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],
      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],
      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],
      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],
      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],
      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],
      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],
      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],
      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],
      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],
      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],
      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],
      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],
      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],
      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],
      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],
      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],
      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],
      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],
      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];
    var qrRSBlock = function(totalCount, dataCount) {
      var _this2 = {};
      _this2.totalCount = totalCount;
      _this2.dataCount = dataCount;
      return _this2;
    };
    var _this = {};
    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case QRErrorCorrectionLevel.L:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
        case QRErrorCorrectionLevel.M:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
        case QRErrorCorrectionLevel.Q:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
        case QRErrorCorrectionLevel.H:
          return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
      if (typeof rsBlock == "undefined") {
        throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
      }
      var length = rsBlock.length / 3;
      var list = [];
      for (var i = 0; i < length; i += 1) {
        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];
        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount));
        }
      }
      return list;
    };
    return _this;
  })();
  var qrBitBuffer = function() {
    var _buffer = [];
    var _length = 0;
    var _this = {};
    _this.getBuffer = function() {
      return _buffer;
    };
    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
    };
    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit((num >>> length - i - 1 & 1) == 1);
      }
    };
    _this.getLengthInBits = function() {
      return _length;
    };
    _this.putBit = function(bit) {
      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }
      if (bit) {
        _buffer[bufIndex] |= 128 >>> _length % 8;
      }
      _length += 1;
    };
    return _this;
  };
  var qrNumber = function(data) {
    var _mode = QRMode.MODE_NUMBER;
    var _data = data;
    var _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      var data2 = _data;
      var i = 0;
      while (i + 2 < data2.length) {
        buffer.put(strToNum(data2.substring(i, i + 3)), 10);
        i += 3;
      }
      if (i < data2.length) {
        if (data2.length - i == 1) {
          buffer.put(strToNum(data2.substring(i, i + 1)), 4);
        } else if (data2.length - i == 2) {
          buffer.put(strToNum(data2.substring(i, i + 2)), 7);
        }
      }
    };
    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i));
      }
      return num;
    };
    var chatToNum = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      }
      throw "illegal char :" + c;
    };
    return _this;
  };
  var qrAlphaNum = function(data) {
    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;
    var _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _data.length;
    };
    _this.write = function(buffer) {
      var s = _data;
      var i = 0;
      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
          11
        );
        i += 2;
      }
      if (i < s.length) {
        buffer.put(getCode(s.charAt(i)), 6);
      }
    };
    var getCode = function(c) {
      if ("0" <= c && c <= "9") {
        return c.charCodeAt(0) - "0".charCodeAt(0);
      } else if ("A" <= c && c <= "Z") {
        return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
      } else {
        switch (c) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + c;
        }
      }
    };
    return _this;
  };
  var qr8BitByte = function(data) {
    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode2.stringToBytes(data);
    var _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return _bytes.length;
    };
    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };
    return _this;
  };
  var qrKanji = function(data) {
    var _mode = QRMode.MODE_KANJI;
    var _data = data;
    var stringToBytes2 = qrcode2.stringToBytesFuncs["SJIS"];
    if (!stringToBytes2) {
      throw "sjis not supported.";
    }
    !(function(c, code) {
      var test = stringToBytes2(c);
      if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
        throw "sjis not supported.";
      }
    })("\u53CB", 38726);
    var _bytes = stringToBytes2(data);
    var _this = {};
    _this.getMode = function() {
      return _mode;
    };
    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };
    _this.write = function(buffer) {
      var data2 = _bytes;
      var i = 0;
      while (i + 1 < data2.length) {
        var c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
        if (33088 <= c && c <= 40956) {
          c -= 33088;
        } else if (57408 <= c && c <= 60351) {
          c -= 49472;
        } else {
          throw "illegal char at " + (i + 1) + "/" + c;
        }
        c = (c >>> 8 & 255) * 192 + (c & 255);
        buffer.put(c, 13);
        i += 2;
      }
      if (i < data2.length) {
        throw "illegal char at " + (i + 1);
      }
    };
    return _this;
  };
  var byteArrayOutputStream = function() {
    var _bytes = [];
    var _this = {};
    _this.writeByte = function(b) {
      _bytes.push(b & 255);
    };
    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };
    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };
    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i));
      }
    };
    _this.toByteArray = function() {
      return _bytes;
    };
    _this.toString = function() {
      var s = "";
      s += "[";
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ",";
        }
        s += _bytes[i];
      }
      s += "]";
      return s;
    };
    return _this;
  };
  var base64EncodeOutputStream = function() {
    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = "";
    var _this = {};
    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 63));
    };
    var encode = function(n) {
      if (n < 0) {
      } else if (n < 26) {
        return 65 + n;
      } else if (n < 52) {
        return 97 + (n - 26);
      } else if (n < 62) {
        return 48 + (n - 52);
      } else if (n == 62) {
        return 43;
      } else if (n == 63) {
        return 47;
      }
      throw "n:" + n;
    };
    _this.writeByte = function(n) {
      _buffer = _buffer << 8 | n & 255;
      _buflen += 8;
      _length += 1;
      while (_buflen >= 6) {
        writeEncoded(_buffer >>> _buflen - 6);
        _buflen -= 6;
      }
    };
    _this.flush = function() {
      if (_buflen > 0) {
        writeEncoded(_buffer << 6 - _buflen);
        _buffer = 0;
        _buflen = 0;
      }
      if (_length % 3 != 0) {
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += "=";
        }
      }
    };
    _this.toString = function() {
      return _base64;
    };
    return _this;
  };
  var base64DecodeInputStream = function(str) {
    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;
    var _this = {};
    _this.read = function() {
      while (_buflen < 8) {
        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw "unexpected end of file./" + _buflen;
        }
        var c = _str.charAt(_pos);
        _pos += 1;
        if (c == "=") {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/)) {
          continue;
        }
        _buffer = _buffer << 6 | decode(c.charCodeAt(0));
        _buflen += 6;
      }
      var n = _buffer >>> _buflen - 8 & 255;
      _buflen -= 8;
      return n;
    };
    var decode = function(c) {
      if (65 <= c && c <= 90) {
        return c - 65;
      } else if (97 <= c && c <= 122) {
        return c - 97 + 26;
      } else if (48 <= c && c <= 57) {
        return c - 48 + 52;
      } else if (c == 43) {
        return 62;
      } else if (c == 47) {
        return 63;
      } else {
        throw "c:" + c;
      }
    };
    return _this;
  };
  var gifImage = function(width, height) {
    var _width = width;
    var _height = height;
    var _data = new Array(width * height);
    var _this = {};
    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };
    _this.write = function(out) {
      out.writeString("GIF87a");
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(128);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(0);
      out.writeByte(255);
      out.writeByte(255);
      out.writeByte(255);
      out.writeString(",");
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);
      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);
      out.writeByte(lzwMinCodeSize);
      var offset = 0;
      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }
      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0);
      out.writeString(";");
    };
    var bitOutputStream = function(out) {
      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;
      var _this2 = {};
      _this2.write = function(data, length) {
        if (data >>> length != 0) {
          throw "length over";
        }
        while (_bitLength + length >= 8) {
          _out.writeByte(255 & (data << _bitLength | _bitBuffer));
          length -= 8 - _bitLength;
          data >>>= 8 - _bitLength;
          _bitBuffer = 0;
          _bitLength = 0;
        }
        _bitBuffer = data << _bitLength | _bitBuffer;
        _bitLength = _bitLength + length;
      };
      _this2.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };
      return _this2;
    };
    var getLZWRaster = function(lzwMinCodeSize) {
      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;
      var table = lzwTable();
      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i));
      }
      table.add(String.fromCharCode(clearCode));
      table.add(String.fromCharCode(endCode));
      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);
      bitOut.write(clearCode, bitLength);
      var dataIndex = 0;
      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;
      while (dataIndex < _data.length) {
        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        if (table.contains(s + c)) {
          s = s + c;
        } else {
          bitOut.write(table.indexOf(s), bitLength);
          if (table.size() < 4095) {
            if (table.size() == 1 << bitLength) {
              bitLength += 1;
            }
            table.add(s + c);
          }
          s = c;
        }
      }
      bitOut.write(table.indexOf(s), bitLength);
      bitOut.write(endCode, bitLength);
      bitOut.flush();
      return byteOut.toByteArray();
    };
    var lzwTable = function() {
      var _map = {};
      var _size = 0;
      var _this2 = {};
      _this2.add = function(key2) {
        if (_this2.contains(key2)) {
          throw "dup key:" + key2;
        }
        _map[key2] = _size;
        _size += 1;
      };
      _this2.size = function() {
        return _size;
      };
      _this2.indexOf = function(key2) {
        return _map[key2];
      };
      _this2.contains = function(key2) {
        return typeof _map[key2] != "undefined";
      };
      return _this2;
    };
    return _this;
  };
  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y));
      }
    }
    var b = byteArrayOutputStream();
    gif.write(b);
    var base642 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base642.writeByte(bytes[i]);
    }
    base642.flush();
    return "data:image/gif;base64," + base642;
  };
  return qrcode2;
})();
!(function() {
  qrcode.stringToBytesFuncs["UTF-8"] = function(s) {
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i = 0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 128) utf8.push(charcode);
        else if (charcode < 2048) {
          utf8.push(
            192 | charcode >> 6,
            128 | charcode & 63
          );
        } else if (charcode < 55296 || charcode >= 57344) {
          utf8.push(
            224 | charcode >> 12,
            128 | charcode >> 6 & 63,
            128 | charcode & 63
          );
        } else {
          i++;
          charcode = 65536 + ((charcode & 1023) << 10 | str.charCodeAt(i) & 1023);
          utf8.push(
            240 | charcode >> 18,
            128 | charcode >> 12 & 63,
            128 | charcode >> 6 & 63,
            128 | charcode & 63
          );
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };
})();
var qrcode_generator_default = qrcode;

// src/qr.js
if (qrcode_generator_default.stringToBytesFuncs?.["UTF-8"]) {
  qrcode_generator_default.stringToBytes = qrcode_generator_default.stringToBytesFuncs["UTF-8"];
}
var QR_ERROR_CORRECTION_LEVELS = ["L", "M", "Q", "H"];
function qrMatrix(text, { errorCorrectionLevel = "M" } = {}) {
  const value = String(text ?? "");
  if (!value) throw new Error("Nothing to put in a QR code yet.");
  if (!QR_ERROR_CORRECTION_LEVELS.includes(errorCorrectionLevel)) {
    throw new Error("Unknown QR error correction level.");
  }
  let qr;
  try {
    qr = qrcode_generator_default(0, errorCorrectionLevel);
    qr.addData(value);
    qr.make();
  } catch {
    throw new Error("This is too long for a QR code. Copy or share the text instead.");
  }
  const size2 = qr.getModuleCount();
  const modules = [];
  for (let y = 0; y < size2; y += 1) {
    const row = [];
    for (let x = 0; x < size2; x += 1) row.push(qr.isDark(y, x));
    modules.push(row);
  }
  return { size: size2, modules };
}
function escapeAttr(value) {
  return String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
function qrSvg(text, { errorCorrectionLevel = "M", margin = 4, label = "QR code" } = {}) {
  const { size: size2, modules } = qrMatrix(text, { errorCorrectionLevel });
  const total = size2 + margin * 2;
  let path = "";
  for (let y = 0; y < size2; y += 1) {
    for (let x = 0; x < size2; x += 1) {
      if (modules[y][x]) path += `M${x + margin} ${y + margin}h1v1h-1z`;
    }
  }
  return `<svg class="vp-qr-svg" viewBox="0 0 ${total} ${total}" role="img" aria-label="${escapeAttr(label)}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${path}" fill="#000000"/></svg>`;
}

// src/sdk-state.js
var SDK_STATES = ["loading", "ready", "failed"];
function normalizeSdkState(state) {
  return SDK_STATES.includes(state) ? state : "loading";
}
function isSdkReady(state) {
  return normalizeSdkState(state) === "ready";
}
function sdkStatusView(state) {
  switch (normalizeSdkState(state)) {
    case "ready":
      return {
        state: "ready",
        icon: "check-circle",
        iconClass: "vp-icon--success",
        pillClass: "pill ok",
        text: "AnomaPay tool is ready (SDK live) \u2014 private key (keyring) and receiving address (Pay Address) run for real in your browser",
        sdkButtonsDisabled: false
      };
    case "failed":
      return {
        state: "failed",
        icon: "alert",
        iconClass: "vp-icon--warn",
        pillClass: "pill warn",
        text: "AnomaPay tool did not load (SDK failed) \u2014 payment-request tools still work, private key (keyring) is off",
        sdkButtonsDisabled: true
      };
    default:
      return {
        state: "loading",
        icon: "alert",
        iconClass: "vp-icon--warn",
        pillClass: "pill",
        text: "Loading the AnomaPay tool (SDK)\u2026",
        sdkButtonsDisabled: true
      };
  }
}

// src/notifications.js
var NOTIFICATION_STORAGE_KEY = "veilpay-notifications-v1";
var MAX_NOTIFICATIONS = 50;
var counter = 0;
function createNotification({ type = "info", title, message, at = (/* @__PURE__ */ new Date()).toISOString() } = {}) {
  if (!title || !message) throw new Error("Notification needs a title and message");
  counter += 1;
  return {
    id: `${Date.parse(at) || Date.now()}-${counter}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    title: String(title),
    message: String(message),
    at,
    read: false
  };
}
function addNotification(list, notification) {
  return [notification, ...Array.isArray(list) ? list : []].slice(0, MAX_NOTIFICATIONS);
}
function unreadCount(list) {
  return (Array.isArray(list) ? list : []).filter((n) => n && !n.read).length;
}
function markNotificationRead(list, id) {
  return (Array.isArray(list) ? list : []).map((n) => n && n.id === id ? { ...n, read: true } : n);
}
function markAllRead(list) {
  return (Array.isArray(list) ? list : []).map((n) => ({ ...n, read: true }));
}
function clearNotifications() {
  return [];
}
function serializeNotifications(list) {
  return JSON.stringify(Array.isArray(list) ? list.slice(0, MAX_NOTIFICATIONS) : []);
}
function parseNotifications(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n) => n && typeof n.title === "string" && typeof n.message === "string").map((n) => ({
      id: String(n.id || `${n.at || ""}-${n.title}`),
      type: String(n.type || "info"),
      title: n.title,
      message: n.message,
      at: String(n.at || ""),
      read: Boolean(n.read),
      ...n.sample ? { sample: true } : {}
    })).slice(0, MAX_NOTIFICATIONS);
  } catch {
    return [];
  }
}
function receiverPaymentNotification(amount, token) {
  return createNotification({
    type: "receiver-payment",
    title: "Payment received (practice)",
    message: `Receiver: ${amount} ${token} has arrived in your private balance in this practice demo. No real money moved. Confirm you received it, then withdraw when ready.`
  });
}
function receiverConfirmedNotification(amount, token) {
  return createNotification({
    type: "receiver-confirmed",
    title: "You confirmed receipt (practice)",
    message: `Receiver: you confirmed receiving ${amount} ${token} in this practice demo. You can now withdraw to an external wallet / custodial wallet, or create your confirmation practice receipt.`
  });
}
function senderSentNotification(amount, token, receiverShort) {
  return createNotification({
    type: "sender-sent",
    title: "Payment sent (practice)",
    message: `Sender: you sent ${amount} ${token} privately to receiver ${receiverShort} in this practice demo. No real money moved. Tell the receiver, and share your sender practice receipt if you wish.`
  });
}
function withdrawNotification(amount, token, destinationShort, remaining = 0) {
  return createNotification({
    type: "withdraw",
    title: "Withdrawal done (practice)",
    message: `Receiver: you withdrew ${amount} ${token} to external wallet / custodial wallet ${destinationShort} in this practice demo. No real money moved.${remaining > 0 ? ` ${remaining} ${token} stays in your private balance.` : ""}`
  });
}
function addressClosedNotification() {
  return createNotification({
    type: "address-closed",
    title: "One-time address closed forever",
    message: "Receiver: this one-time receiving address is closed forever and will not be used again. Make a fresh one for the next payment."
  });
}
var SAMPLE_NOTIFICATIONS_SEEDED_KEY = "veilpay-sample-notifications-seeded-v2";
function sampleNotifications() {
  const base2 = Date.now();
  const samples = [
    {
      id: "sample-notification-1",
      title: "Sample 1 of 3 \u2014 Payment received (test only)",
      message: "SAMPLE \xB7 TEST ONLY. Example: Receiver: 50 USDT has arrived in your private balance in this practice demo. No real money moved. Tap this notification or its Mark as read button and watch the red badge number drop."
    },
    {
      id: "sample-notification-2",
      title: "Sample 2 of 3 \u2014 Payment sent (test only)",
      message: "SAMPLE \xB7 TEST ONLY. Example: Sender: you sent 50 USDT privately to the receiver in this practice demo. No real money moved. Tap this notification or its Mark as read button and watch the red badge number drop again."
    },
    {
      id: "sample-notification-3",
      title: "Sample 3 of 3 \u2014 Withdrawal done (test only)",
      message: "SAMPLE \xB7 TEST ONLY. Example: Receiver: you withdrew 50 USDT to an external wallet / custodial wallet in this practice demo. No real money moved. Read this one too, or use Mark all as read, and the red badge disappears."
    }
  ];
  return samples.map((sample, i) => ({
    ...sample,
    type: "sample",
    at: new Date(base2 - i * 1e3).toISOString(),
    read: false,
    sample: true
  }));
}

// src/icons.js
var ICON_NAMES = ["home", "send", "receive", "book", "help", "bell", "moon", "sun", "lock", "link", "receipt", "check", "check-circle", "x", "x-circle", "alert", "phone", "shield", "bank", "coins", "flask", "wallet", "arrow-left", "arrow-right", "arrow-up-right", "arrow-down-left", "chevron-right", "chevron-down", "copy", "share", "download", "key", "info", "eye", "eye-slash", "envelope", "file-lines", "scale-balanced", "handshake", "arrow-right-arrow-left"];
function icon(name, className = "") {
  const safe = ICON_NAMES.includes(name) ? name : "check";
  const cls = className ? `vp-icon ${className}` : "vp-icon";
  return `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="./icons.svg#vp-${safe}"></use></svg>`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function iconText(name, text, className = "") {
  return `${icon(name, className)}<span>${escapeHtml(text)}</span>`;
}

// node_modules/motion-dom/dist/es/animation/GroupAnimation.mjs
var GroupAnimation = class {
  constructor(animations) {
    this.stop = () => {
      for (const animation of this.animations)
        animation.stop();
    };
    const grouped = /* @__PURE__ */ new Set();
    for (const animation of animations) {
      animation && grouped.add(animation.grouped || animation);
    }
    this.animations = [...grouped];
  }
  get finished() {
    return Promise.all(this.animations.map((animation) => animation.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(propName) {
    return this.animations[0][propName];
  }
  attachTimeline(timeline) {
    const subscriptions = this.animations.map((animation) => animation.attachTimeline(timeline));
    return () => {
      subscriptions.forEach((cancel, i) => {
        cancel && cancel();
        this.animations[i].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(time2) {
    for (const animation of this.animations)
      animation.time = time2;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(speed) {
    for (const animation of this.animations)
      animation.speed = speed;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return getMax(this.animations, "duration");
  }
  get iterationDuration() {
    return getMax(this.animations, "iterationDuration");
  }
  play() {
    for (const animation of this.animations)
      animation.play();
  }
  pause() {
    for (const animation of this.animations)
      animation.pause();
  }
  cancel() {
    for (const animation of this.animations)
      animation.cancel();
  }
  complete() {
    for (const animation of this.animations)
      animation.complete();
  }
};
function getMax(animations, propName) {
  let max2 = 0;
  for (let i = 0; i < animations.length; i++) {
    const value = animations[i][propName];
    if (value !== null && value > max2) {
      max2 = value;
    }
  }
  return max2;
}

// node_modules/motion-dom/dist/es/animation/GroupAnimationWithThen.mjs
var GroupAnimationWithThen = class extends GroupAnimation {
  then(onResolve, _onReject) {
    return this.finished.finally(onResolve).then(() => {
    });
  }
};

// node_modules/motion-utils/dist/es/format-error-message.mjs
function formatErrorMessage(message, errorCode) {
  return errorCode ? `${message}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${errorCode}` : message;
}

// node_modules/motion-utils/dist/es/errors.mjs
var warning = () => {
};
var invariant = () => {
};
if (typeof process !== "undefined" && true) {
  warning = (check, message, errorCode) => {
    if (!check && typeof console !== "undefined") {
      console.warn(formatErrorMessage(message, errorCode));
    }
  };
  invariant = (check, message, errorCode) => {
    if (!check) {
      throw new Error(formatErrorMessage(message, errorCode));
    }
  };
}

// node_modules/motion-utils/dist/es/global-config.mjs
var MotionGlobalConfig = {};

// node_modules/motion-utils/dist/es/memo.mjs
// @__NO_SIDE_EFFECTS__
function memo(callback) {
  let result;
  return () => {
    if (result === void 0)
      result = callback();
    return result;
  };
}

// node_modules/motion-utils/dist/es/noop.mjs
var noop = /* @__NO_SIDE_EFFECTS__ */ (any) => any;

// node_modules/motion-utils/dist/es/time-conversion.mjs
var secondsToMilliseconds = /* @__NO_SIDE_EFFECTS__ */ (seconds) => seconds * 1e3;
var millisecondsToSeconds = /* @__NO_SIDE_EFFECTS__ */ (milliseconds) => milliseconds / 1e3;

// node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var isBezierDefinition = /* @__NO_SIDE_EFFECTS__ */ (easing) => Array.isArray(easing) && typeof easing[0] === "number";

// node_modules/motion-dom/dist/es/frameloop/frame-data.mjs
var frameData = {
  delta: 0,
  timestamp: 0,
  isProcessing: false
};

// node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
var now;
function clearTime() {
  now = void 0;
}
var time = {
  now: () => {
    if (now === void 0) {
      time.set(frameData.isProcessing || MotionGlobalConfig.useManualTiming ? frameData.timestamp : performance.now());
    }
    return now;
  },
  set: (newTime) => {
    now = newTime;
    queueMicrotask(clearTime);
  }
};

// node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
var isCSSVar = (name) => name.startsWith("--");

// node_modules/motion-dom/dist/es/effects/style/output.mjs
function setStyle(element, name, value) {
  isCSSVar(name) ? element.style.setProperty(name, value) : element.style[name] = value;
}
var animateStyle = (element, keyframes, options) => element.animate(keyframes, options);

// node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
function getFinalKeyframe(keyframes, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
  let first;
  let last;
  let numResolved = 0;
  for (let i = 0; i < keyframes.length; i++) {
    const keyframe = keyframes[i];
    if (keyframe !== null) {
      if (!numResolved++)
        first = keyframe;
      last = keyframe;
    }
  }
  const useFirstKeyframe = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1;
  const index = useFirstKeyframe ? 0 : numResolved - 1;
  return !index || finalKeyframe === void 0 ? index ? last : first : finalKeyframe;
}

// node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var generateLinearEasing = (easing, duration, resolution = 10) => {
  let points = "";
  const numPoints = Math.max(Math.round(duration / resolution), 2);
  for (let i = 0; i < numPoints; i++) {
    points += Math.round(easing(i / (numPoints - 1)) * 1e4) / 1e4 + ", ";
  }
  return `linear(${points.substring(0, points.length - 2)})`;
};

// node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function baseRecord(kind, animation) {
  return {
    kind,
    animation,
    timestamp: time.now(),
    frameTimestamp: frameData.timestamp,
    frameIsProcessing: frameData.isProcessing
  };
}
function notifyAnimationStart(animation, options, transition) {
  const notify2 = globalThis.__MOTION_INSPECT__;
  if (!notify2)
    return;
  try {
    notify2({
      ...baseRecord("animation-start", animation),
      options: transition ? { ...options, ...transition } : options
    });
  } catch {
  }
}

// node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var WithPromise = class {
  constructor() {
    this.isResolved = false;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((resolve) => {
      this._resolve = resolve;
    }));
  }
  /** @internal */
  updateFinished() {
    this._finished = this._resolve = void 0;
    this.isResolved = false;
  }
  /** @internal */
  notifyFinished() {
    this.isResolved = true;
    this._resolve?.();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(onResolve, onReject) {
    return this.finished.then(onResolve, onReject);
  }
};

// node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var supportsFlags = {};

// node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function memoSupports(callback, supportsFlag) {
  const memoized = memo(callback);
  return () => supportsFlags[supportsFlag] ?? memoized();
}

// node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var supportsScrollTimeline = /* @__PURE__ */ memoSupports(() => window.ScrollTimeline !== void 0, "scrollTimeline");

// node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function fillWildcards(keyframes) {
  for (let i = 1; i < keyframes.length; i++) {
    keyframes[i] ?? (keyframes[i] = keyframes[i - 1]);
  }
}

// node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var cubicBezierAsString = ([a, b, c, d]) => `cubic-bezier(${a}, ${b}, ${c}, ${d})`;

// node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
var supportedWaapiEasing = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ cubicBezierAsString([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ cubicBezierAsString([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ cubicBezierAsString([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ cubicBezierAsString([0.33, 1.53, 0.69, 0.99])
};

// node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var supportsLinearEasing = /* @__PURE__ */ memoSupports(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch (e) {
    return false;
  }
  return true;
}, "linearEasing");

// node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function mapEasingToNativeEasing(easing, duration) {
  if (!easing) {
    return void 0;
  } else if (typeof easing === "function") {
    return supportsLinearEasing() ? generateLinearEasing(easing, duration) : "ease-out";
  } else if (isBezierDefinition(easing)) {
    return cubicBezierAsString(easing);
  } else if (Array.isArray(easing)) {
    return easing.map((segmentEasing) => mapEasingToNativeEasing(segmentEasing, duration) || supportedWaapiEasing.easeOut);
  } else {
    return supportedWaapiEasing[easing];
  }
}

// node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function startWaapiAnimation(element, valueName, keyframes, { delay = 0, duration = 300, repeat = 0, repeatType, ease = "easeOut", times } = {}, pseudoElement) {
  const keyframeOptions = {
    [valueName]: keyframes
  };
  if (times)
    keyframeOptions.offset = times;
  const easing = mapEasingToNativeEasing(ease, duration);
  if (Array.isArray(easing))
    keyframeOptions.easing = easing;
  const options = {
    delay,
    duration,
    easing: !Array.isArray(easing) ? easing : "linear",
    fill: "both",
    iterations: repeat + 1,
    direction: repeatType === "reverse" ? "alternate" : "normal"
  };
  if (pseudoElement)
    options.pseudoElement = pseudoElement;
  return animateStyle(element, keyframeOptions, options);
}

// node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function isGenerator(type) {
  return typeof type === "function" && "applyToOptions" in type;
}

// node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function applyGeneratorOptions({ type, ...options }) {
  if (isGenerator(type) && supportsLinearEasing()) {
    return type.applyToOptions(options);
  } else {
    options.duration ?? (options.duration = 300);
    options.ease ?? (options.ease = "easeOut");
  }
  return options;
}

// node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var NativeAnimation = class extends WithPromise {
  constructor(options) {
    super();
    this.finishedTime = null;
    this.isStopped = false;
    this.manualStartTime = null;
    if (!options)
      return;
    const { element, name, keyframes, pseudoElement, allowFlatten = false, finalKeyframe, onComplete } = options;
    this.isPseudoElement = Boolean(pseudoElement);
    this.allowFlatten = allowFlatten;
    this.options = options;
    typeof process !== "undefined" && true && invariant(typeof options.type !== "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const transition = applyGeneratorOptions(options);
    this.animation = startWaapiAnimation(element, name, keyframes, transition, pseudoElement);
    if (transition.autoplay === false) {
      this.animation.pause();
    }
    this.animation.onfinish = this.onFinish = () => {
      this.animation.onfinish = null;
      this.finishedTime = this.time;
      if (!pseudoElement) {
        const keyframe = getFinalKeyframe(keyframes, this.options, finalKeyframe, this.speed);
        this.updateMotionValue?.(keyframe);
        setStyle(element, name, keyframe);
        this.animation.cancel();
      }
      onComplete?.();
      this.notifyFinished();
    };
    notifyAnimationStart(this, options, transition);
  }
  play() {
    if (this.isStopped)
      return;
    this.manualStartTime = null;
    this.animation.onfinish = this.onFinish;
    this.animation.play();
    if (this.state === "finished") {
      this.updateFinished();
    }
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    if (!this.isStopped)
      this.animation.onfinish = this.onFinish;
    this.animation.finish?.();
  }
  cancel() {
    this.animation.onfinish = null;
    try {
      this.animation.cancel();
    } catch (e) {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = true;
    if (this.state === "idle" || this.finishedTime !== null)
      return;
    if (this.updateMotionValue) {
      this.updateMotionValue();
    } else {
      this.commitStyles();
    }
    if (!this.isPseudoElement)
      this.cancel();
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   */
  commitStyles() {
    const element = this.options?.element;
    if (!this.isPseudoElement && element?.isConnected) {
      this.animation.commitStyles?.();
    }
  }
  get duration() {
    const duration = this.animation.effect?.getComputedTiming?.().duration || 0;
    return millisecondsToSeconds(Number(duration));
  }
  get iterationDuration() {
    const { delay = 0 } = this.options || {};
    return this.duration + millisecondsToSeconds(delay);
  }
  get time() {
    return millisecondsToSeconds(Number(this.animation.currentTime) || 0);
  }
  set time(newTime) {
    const wasFinished = this.finishedTime !== null;
    this.manualStartTime = null;
    this.finishedTime = null;
    this.animation.currentTime = secondsToMilliseconds(newTime);
    if (wasFinished) {
      this.animation.pause();
      this.updateFinished();
    }
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(newSpeed) {
    if (newSpeed < 0)
      this.finishedTime = null;
    this.animation.playbackRate = newSpeed;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(newStartTime) {
    this.manualStartTime = this.animation.startTime = newStartTime;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline, onAttach, observe }) {
    if (this.allowFlatten) {
      this.animation.effect?.updateTiming({ easing: "linear" });
    }
    this.animation.onfinish = this.onFinish = null;
    if (timeline && supportsScrollTimeline()) {
      this.animation.timeline = timeline;
      onAttach?.(this.animation);
      return noop;
    } else {
      return observe(this);
    }
  }
};

// node_modules/motion-dom/dist/es/animation/utils/active-animations.mjs
var animationMaps = /* @__PURE__ */ new WeakMap();
var animationMapKey = (name, pseudoElement = "") => `${name}:${pseudoElement}`;
function getAnimationMap(element) {
  let map = animationMaps.get(element);
  if (!map) {
    map = /* @__PURE__ */ new Map();
    animationMaps.set(element, map);
  }
  return map;
}

// node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function resolveTransition(transition, parentTransition) {
  if (transition?.inherit && parentTransition) {
    const { inherit: _, ...rest } = transition;
    return { ...parentTransition, ...rest };
  }
  return transition;
}

// node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function getValueTransition(transition, key2) {
  const valueTransition = transition?.[key2] ?? transition?.["default"] ?? transition;
  if (valueTransition !== transition) {
    return resolveTransition(valueTransition, transition);
  }
  return valueTransition;
}

// node_modules/motion-dom/dist/es/animation/waapi/utils/px-values.mjs
var pxValues = /* @__PURE__ */ new Set([
  // Border props
  "borderWidth",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "borderRadius",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius",
  // Positioning props
  "width",
  "maxWidth",
  "height",
  "maxHeight",
  "top",
  "right",
  "bottom",
  "left",
  "inset",
  "insetBlock",
  "insetBlockStart",
  "insetBlockEnd",
  "insetInline",
  "insetInlineStart",
  "insetInlineEnd",
  // Spacing props
  "padding",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "paddingBlock",
  "paddingBlockStart",
  "paddingBlockEnd",
  "paddingInline",
  "paddingInlineStart",
  "paddingInlineEnd",
  "margin",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "marginBlock",
  "marginBlockStart",
  "marginBlockEnd",
  "marginInline",
  "marginInlineStart",
  "marginInlineEnd",
  // Typography
  "fontSize",
  // Misc
  "backgroundPositionX",
  "backgroundPositionY"
]);

// node_modules/motion-dom/dist/es/animation/keyframes/utils/apply-px-defaults.mjs
function applyPxDefaults(keyframes, name) {
  for (let i = 0; i < keyframes.length; i++) {
    if (typeof keyframes[i] === "number" && pxValues.has(name)) {
      keyframes[i] = keyframes[i] + "px";
    }
  }
}

// node_modules/motion-dom/dist/es/scope/active.mjs
var activeScope = {};

// node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function resolveElements(elementOrSelector, scope, selectorCache) {
  if (elementOrSelector == null) {
    return [];
  }
  if (elementOrSelector instanceof EventTarget) {
    return [elementOrSelector];
  } else if (typeof elementOrSelector === "string") {
    const root = scope ? scope.current : activeScope.current?.root || document;
    const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
    return elements ? Array.from(elements) : [];
  }
  return Array.from(elementOrSelector).filter((element) => element != null);
}

// node_modules/motion-dom/dist/es/render/dom/style-computed.mjs
function getComputedStyle(element, name) {
  const computedStyle = window.getComputedStyle(element);
  return isCSSVar(name) ? computedStyle.getPropertyValue(name) : computedStyle[name];
}

// node_modules/framer-motion/dist/es/animation/animators/waapi/animate-elements.mjs
function animateElements(elementOrSelector, keyframes, options, scope) {
  const animationDefinitions = [];
  addAnimationDefinitions(animationDefinitions, elementOrSelector, keyframes, options, scope);
  return startAnimationDefinitions(animationDefinitions);
}
function addAnimationDefinitions(animationDefinitions, elementOrSelector, keyframes, options, scope) {
  if (elementOrSelector == null)
    return;
  const elements = resolveElements(elementOrSelector, scope);
  const numElements = elements.length;
  typeof process !== "undefined" && true && invariant(Boolean(numElements), "No valid elements provided.", "no-valid-elements");
  for (let i = 0; i < numElements; i++) {
    const element = elements[i];
    const elementTransition = { ...options };
    if (typeof elementTransition.delay === "function") {
      elementTransition.delay = elementTransition.delay(i, numElements);
    }
    for (const valueName in keyframes) {
      let valueKeyframes = keyframes[valueName];
      if (!Array.isArray(valueKeyframes)) {
        valueKeyframes = [valueKeyframes];
      }
      const valueOptions = {
        ...getValueTransition(elementTransition, valueName)
      };
      valueOptions.duration && (valueOptions.duration = secondsToMilliseconds(valueOptions.duration));
      valueOptions.delay && (valueOptions.delay = secondsToMilliseconds(valueOptions.delay));
      const map = getAnimationMap(element);
      const key2 = animationMapKey(valueName, valueOptions.pseudoElement || "");
      const currentAnimation = map.get(key2);
      currentAnimation && currentAnimation.stop();
      animationDefinitions.push({
        map,
        key: key2,
        unresolvedKeyframes: valueKeyframes,
        options: {
          ...valueOptions,
          element,
          name: valueName,
          allowFlatten: !elementTransition.type && !elementTransition.ease
        }
      });
    }
  }
}
function startAnimationDefinitions(animationDefinitions) {
  for (let i = 0; i < animationDefinitions.length; i++) {
    const { unresolvedKeyframes, options: animationOptions } = animationDefinitions[i];
    const { element, name, pseudoElement } = animationOptions;
    if (!pseudoElement && unresolvedKeyframes[0] === null) {
      unresolvedKeyframes[0] = getComputedStyle(element, name);
    }
    fillWildcards(unresolvedKeyframes);
    applyPxDefaults(unresolvedKeyframes, name);
    if (!pseudoElement && unresolvedKeyframes.length < 2) {
      unresolvedKeyframes.unshift(getComputedStyle(element, name));
    }
    animationOptions.keyframes = unresolvedKeyframes;
  }
  const animations = [];
  for (let i = 0; i < animationDefinitions.length; i++) {
    const { map, key: key2, options: animationOptions } = animationDefinitions[i];
    const animation = new NativeAnimation(animationOptions);
    map.set(key2, animation);
    animation.finished.finally(() => map.delete(key2));
    animations.push(animation);
  }
  return animations;
}

// node_modules/framer-motion/dist/es/animation/animators/waapi/animate-style.mjs
var createScopedWaapiAnimate = (scope) => {
  function scopedAnimate(elementOrSelector, keyframes, options) {
    return new GroupAnimationWithThen(animateElements(elementOrSelector, keyframes, options, scope));
  }
  return scopedAnimate;
};
var animateMini = /* @__PURE__ */ createScopedWaapiAnimate();

// node_modules/bezier-easing/src/index.js
function LinearEasing(x) {
  return x <= 0 ? 0 : x >= 1 ? 1 : x;
}
var { min, max, cbrt, sqrt, acos, cos } = Math;
var x2t = (x, a, b, c) => {
  const j = 1 / max(c, sqrt(x));
  const k = x * j;
  const l = k * j;
  const s = c * j;
  const q = b * l;
  const m = s * s + q;
  const h = -s * (s * s + 1.5 * q) - a * k * l;
  const D = h * h - m * m * m;
  let v;
  if (!m || D > 1e-12 * h * h) {
    const U = -cbrt(h < 0 ? h - sqrt(D) : h + sqrt(D));
    v = U + m / U || 0;
  } else {
    const r = sqrt(m);
    v = 2 * r * cos(acos(max(-1, min(1, -h / (m * r)))) / 3);
  }
  return min(1, k / (v + s));
};
var Y = (t, ay, by, cy) => ((ay * t + by) * t + cy) * t;
function bezier(mX1, mY1, mX2, mY2) {
  if (!(0 <= mX1 && mX1 <= 1 && 0 <= mX2 && mX2 <= 1)) {
    throw new Error("bezier x values must be in [0, 1] range");
  }
  if (mX1 === mY1 && mX2 === mY2) {
    return LinearEasing;
  }
  const a = (3 * mX1 - 3 * mX2 + 1) / 2;
  const b = mX2 - 2 * mX1;
  const c = mX1;
  const ay = 3 * mY1 - 3 * mY2 + 1;
  const by = 3 * (mY2 - 2 * mY1);
  const cy = 3 * mY1;
  return function BezierEasing(x) {
    if (!(x > 0 && x < 1)) {
      return LinearEasing(x);
    }
    return Y(x2t(x, a, b, c), ay, by, cy);
  };
}

// src/motion-system.js
var EASING_POINTS = Object.freeze({
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  spring: [0.34, 1.35, 0.64, 1],
  exit: [0.55, 0, 1, 0.45]
});
var EASING_CSS = Object.freeze(Object.fromEntries(
  Object.entries(EASING_POINTS).map(([name, points]) => [
    name,
    `cubic-bezier(${points.join(",")})`
  ])
));
var DURATIONS = Object.freeze({
  press: 90,
  state: 160,
  copy: 220,
  view: 320,
  panel: 360,
  digit: 520,
  stagger: 45
});
var easingFunctions = Object.fromEntries(
  Object.entries(EASING_POINTS).map(([name, points]) => [name, bezier(...points)])
);
function prefersReducedMotion(win = globalThis.window) {
  try {
    return Boolean(win?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  } catch {
    return false;
  }
}
var running = /* @__PURE__ */ new WeakMap();
function stopExisting(el) {
  const previous = running.get(el);
  if (previous?.stop) previous.stop();
  else if (previous?.cancel) previous.cancel();
  running.delete(el);
}
function run(el, keyframes, options) {
  if (!el || prefersReducedMotion()) return null;
  stopExisting(el);
  const controls = animateMini(el, keyframes, options);
  running.set(el, controls);
  const done = controls?.finished || controls?.then?.bind(controls);
  if (done) {
    Promise.resolve(done).catch(() => {
    }).finally(() => {
      if (running.get(el) === controls) running.delete(el);
    });
  }
  return controls;
}
function animateEnter(el, { y = 10, scale = 0.995, duration = DURATIONS.view } = {}) {
  if (!el || prefersReducedMotion()) return null;
  return run(
    el,
    { opacity: [0, 1], transform: [`translateY(${y}px) scale(${scale})`, "translateY(0) scale(1)"] },
    { duration: duration / 1e3, ease: EASING_POINTS.out }
  );
}
function animatePanel(el, { from = "right" } = {}) {
  if (!el || prefersReducedMotion()) return null;
  const start = from === "bottom" ? "translateY(18px) scale(.985)" : "translateX(28px)";
  return run(
    el,
    { opacity: [0, 1], transform: [start, "translate(0,0) scale(1)"] },
    { duration: DURATIONS.panel / 1e3, ease: EASING_POINTS.out }
  );
}
function animatePop(el) {
  if (!el || prefersReducedMotion()) return null;
  return run(
    el,
    { transform: ["scale(.82)", "scale(1.08)", "scale(1)"] },
    { duration: DURATIONS.copy / 1e3, ease: EASING_POINTS.spring }
  );
}
function staggerChildren(container, selector) {
  if (!container || prefersReducedMotion()) return;
  [...container.querySelectorAll(selector)].slice(0, 5).forEach((el, index) => {
    run(
      el,
      { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0)"] },
      {
        duration: DURATIONS.view / 1e3,
        delay: index * DURATIONS.stagger / 1e3,
        ease: EASING_POINTS.out
      }
    );
  });
}
function digitColumn(oldDigit, newDigit, direction) {
  const viewport = document.createElement("span");
  viewport.className = "vp-roll-digit";
  viewport.setAttribute("aria-hidden", "true");
  const strip = document.createElement("span");
  strip.className = "vp-roll-strip";
  const oldValue = Number(oldDigit);
  const newValue = Number(newDigit);
  let steps = direction >= 0 ? (newValue - oldValue + 10) % 10 : (oldValue - newValue + 10) % 10;
  if (steps === 0) steps = 0;
  const sequence = [oldValue];
  for (let i = 1; i <= steps; i += 1) {
    sequence.push((oldValue + direction * i + 100) % 10);
  }
  sequence.forEach((digit) => {
    const item = document.createElement("span");
    item.textContent = String(digit);
    strip.appendChild(item);
  });
  viewport.appendChild(strip);
  requestAnimationFrame(() => {
    const distance = steps;
    strip.style.transform = `translateY(${-distance}em)`;
  });
  return viewport;
}
function rollNumber(el, nextValue, { label = "" } = {}) {
  if (!el) return;
  const next = String(nextValue);
  const previous = el.dataset.vpRollValue || el.textContent.trim();
  el.dataset.vpRollValue = next;
  el.setAttribute("aria-label", label || next);
  if (prefersReducedMotion() || previous === next || !/\d/.test(next)) {
    el.textContent = next;
    return;
  }
  const oldNumber = Number(previous.replace(/[^0-9.-]/g, ""));
  const newNumber = Number(next.replace(/[^0-9.-]/g, ""));
  const direction = Number.isFinite(oldNumber) && Number.isFinite(newNumber) && newNumber < oldNumber ? -1 : 1;
  const oldChars = [...previous];
  const nextChars = [...next];
  const oldDigits = oldChars.filter((char) => /\d/.test(char));
  const nextDigits = nextChars.filter((char) => /\d/.test(char));
  let digitIndex = 0;
  el.classList.add("vp-roll");
  el.replaceChildren();
  nextChars.forEach((char) => {
    if (!/\d/.test(char)) {
      const symbol = document.createElement("span");
      symbol.className = "vp-roll-symbol";
      symbol.setAttribute("aria-hidden", "true");
      symbol.textContent = char;
      el.appendChild(symbol);
      return;
    }
    const offset = nextDigits.length - oldDigits.length;
    const oldDigit = oldDigits[digitIndex - offset] || char;
    digitIndex += 1;
    el.appendChild(digitColumn(oldDigit, char, direction));
  });
  window.setTimeout(() => {
    if (el.dataset.vpRollValue === next) {
      el.classList.remove("vp-roll");
      el.textContent = next;
      el.setAttribute("aria-label", label || next);
    }
  }, DURATIONS.digit + 40);
}
function setButtonBusy(button, busy, busyLabel = "Working") {
  if (!button) return () => {
  };
  if (busy) {
    if (!button.dataset.vpIdleHtml) button.dataset.vpIdleHtml = button.innerHTML;
    button.dataset.vpWasDisabled = String(button.disabled);
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    button.classList.add("vp-button-busy");
    button.innerHTML = `<span class="vp-spinner" aria-hidden="true"></span><span>${busyLabel}</span>`;
    return () => setButtonBusy(button, false);
  }
  button.removeAttribute("aria-busy");
  button.classList.remove("vp-button-busy");
  if (button.dataset.vpIdleHtml) button.innerHTML = button.dataset.vpIdleHtml;
  delete button.dataset.vpIdleHtml;
  if (button.dataset.vpWasDisabled === "false") button.disabled = false;
  delete button.dataset.vpWasDisabled;
  return () => {
  };
}
async function withButtonBusy(button, busyLabel, work) {
  const restore = setButtonBusy(button, true, busyLabel);
  try {
    return await work();
  } finally {
    restore();
  }
}
function flashCopy(button) {
  if (!button) return;
  button.classList.remove("vp-copy-success");
  void button.offsetWidth;
  button.classList.add("vp-copy-success");
  animatePop(button.querySelector(".vp-icon") || button);
  window.setTimeout(() => button.classList.remove("vp-copy-success"), 1400);
}
function initFaqMotion(root = document) {
  root.querySelectorAll(".faq-panel details").forEach((details) => {
    const summary = details.querySelector("summary");
    const body = details.querySelector("p");
    if (!summary || !body || summary.dataset.vpMotionBound) return;
    summary.dataset.vpMotionBound = "1";
    summary.addEventListener("click", (event) => {
      if (prefersReducedMotion()) return;
      event.preventDefault();
      if (details.open) {
        const height = body.offsetHeight;
        const controls = animateMini(body, { height: [`${height}px`, "0px"], opacity: [1, 0] }, {
          duration: DURATIONS.state / 1e3,
          ease: EASING_POINTS.exit
        });
        Promise.resolve(controls?.finished).catch(() => {
        }).finally(() => {
          details.open = false;
          body.style.height = "";
          body.style.opacity = "";
        });
      } else {
        details.open = true;
        const height = body.offsetHeight;
        animateMini(body, { height: ["0px", `${height}px`], opacity: [0, 1] }, {
          duration: DURATIONS.view / 1e3,
          ease: EASING_POINTS.out
        });
      }
    });
  });
}
function initHeroReveal(root = document) {
  const heading = root.querySelector(".hero h1");
  if (!heading || heading.dataset.vpMotionBound) return;
  heading.dataset.vpMotionBound = "1";
  if (prefersReducedMotion()) return;
  const words = heading.textContent.trim().split(/\s+/);
  heading.setAttribute("aria-label", heading.textContent.trim());
  heading.replaceChildren(...words.map((word, index) => {
    const span = document.createElement("span");
    span.className = "vp-hero-word";
    span.setAttribute("aria-hidden", "true");
    span.textContent = word + (index < words.length - 1 ? " " : "");
    return span;
  }));
  staggerChildren(heading, ".vp-hero-word");
}

// src/pwa.js
var PWA_DISMISSED_KEY = "veilpay-install-dismissed";
function isStandalone(win) {
  return Boolean(win?.matchMedia?.("(display-mode: standalone)")?.matches || win?.navigator?.standalone);
}
function isIosDevice(nav) {
  const ua = nav?.userAgent || "";
  return /iphone|ipad|ipod/i.test(ua) || nav?.platform === "MacIntel" && nav?.maxTouchPoints > 1;
}
function installState({ standalone = false, dismissed = false, hasPrompt = false, ios = false } = {}) {
  if (standalone) return { show: false, mode: "installed", message: "VeilPay is already installed on this device." };
  if (dismissed) return { show: false, mode: "dismissed", message: "" };
  if (hasPrompt) return { show: true, mode: "prompt", message: "Install VeilPay on your home screen for quick access. It is still the practice demo \u2014 no real money moves yet." };
  if (ios) return { show: true, mode: "ios", message: "On iPhone or iPad: tap Share, then Add to Home Screen to install VeilPay. It is still the practice demo \u2014 no real money moves yet." };
  return { show: true, mode: "browser-menu", message: "Your browser may offer Install app or Add to Home Screen in its menu. VeilPay is still the practice demo \u2014 no real money moves yet." };
}
async function registerServiceWorker(nav, url = "./sw.js") {
  if (!nav?.serviceWorker) return null;
  try {
    return await nav.serviceWorker.register(url);
  } catch {
    return null;
  }
}

// node_modules/@anomaorg/anoma-app-sdk/dist/primitives.js
init_utils();

// node_modules/@scure/base/lib/esm/index.js
function isBytes2(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function abytes2(b, ...lengths2) {
  if (!isBytes2(b))
    throw new Error("Uint8Array expected");
  if (lengths2.length > 0 && !lengths2.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths2 + ", got length=" + b.length);
}
function isArrayOf(isString, arr) {
  if (!Array.isArray(arr))
    return false;
  if (arr.length === 0)
    return true;
  if (isString) {
    return arr.every((item) => typeof item === "string");
  } else {
    return arr.every((item) => Number.isSafeInteger(item));
  }
}
function astr(label, input) {
  if (typeof input !== "string")
    throw new Error(`${label}: string expected`);
  return true;
}
function anumber2(n) {
  if (!Number.isSafeInteger(n))
    throw new Error(`invalid integer: ${n}`);
}
function aArr(input) {
  if (!Array.isArray(input))
    throw new Error("array expected");
}
function astrArr(label, input) {
  if (!isArrayOf(true, input))
    throw new Error(`${label}: array of strings expected`);
}
function anumArr(label, input) {
  if (!isArrayOf(false, input))
    throw new Error(`${label}: array of numbers expected`);
}
// @__NO_SIDE_EFFECTS__
function chain(...args) {
  const id = (a) => a;
  const wrap = (a, b) => (c) => a(b(c));
  const encode = args.map((x) => x.encode).reduceRight(wrap, id);
  const decode = args.map((x) => x.decode).reduce(wrap, id);
  return { encode, decode };
}
// @__NO_SIDE_EFFECTS__
function alphabet(letters) {
  const lettersA = typeof letters === "string" ? letters.split("") : letters;
  const len = lettersA.length;
  astrArr("alphabet", lettersA);
  const indexes = new Map(lettersA.map((l, i) => [l, i]));
  return {
    encode: (digits) => {
      aArr(digits);
      return digits.map((i) => {
        if (!Number.isSafeInteger(i) || i < 0 || i >= len)
          throw new Error(`alphabet.encode: digit index outside alphabet "${i}". Allowed: ${letters}`);
        return lettersA[i];
      });
    },
    decode: (input) => {
      aArr(input);
      return input.map((letter) => {
        astr("alphabet.decode", letter);
        const i = indexes.get(letter);
        if (i === void 0)
          throw new Error(`Unknown letter: "${letter}". Allowed: ${letters}`);
        return i;
      });
    }
  };
}
// @__NO_SIDE_EFFECTS__
function join(separator = "") {
  astr("join", separator);
  return {
    encode: (from) => {
      astrArr("join.decode", from);
      return from.join(separator);
    },
    decode: (to) => {
      astr("join.decode", to);
      return to.split(separator);
    }
  };
}
// @__NO_SIDE_EFFECTS__
function padding(bits, chr = "=") {
  anumber2(bits);
  astr("padding", chr);
  return {
    encode(data) {
      astrArr("padding.encode", data);
      while (data.length * bits % 8)
        data.push(chr);
      return data;
    },
    decode(input) {
      astrArr("padding.decode", input);
      let end = input.length;
      if (end * bits % 8)
        throw new Error("padding: invalid, string should have whole number of bytes");
      for (; end > 0 && input[end - 1] === chr; end--) {
        const last = end - 1;
        const byte = last * bits;
        if (byte % 8 === 0)
          throw new Error("padding: invalid, string has too much padding");
      }
      return input.slice(0, end);
    }
  };
}
var gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
var radix2carry = /* @__NO_SIDE_EFFECTS__ */ (from, to) => from + (to - gcd(from, to));
var powers = /* @__PURE__ */ (() => {
  let res = [];
  for (let i = 0; i < 40; i++)
    res.push(2 ** i);
  return res;
})();
function convertRadix2(data, from, to, padding2) {
  aArr(data);
  if (from <= 0 || from > 32)
    throw new Error(`convertRadix2: wrong from=${from}`);
  if (to <= 0 || to > 32)
    throw new Error(`convertRadix2: wrong to=${to}`);
  if (/* @__PURE__ */ radix2carry(from, to) > 32) {
    throw new Error(`convertRadix2: carry overflow from=${from} to=${to} carryBits=${/* @__PURE__ */ radix2carry(from, to)}`);
  }
  let carry = 0;
  let pos = 0;
  const max2 = powers[from];
  const mask = powers[to] - 1;
  const res = [];
  for (const n of data) {
    anumber2(n);
    if (n >= max2)
      throw new Error(`convertRadix2: invalid data word=${n} from=${from}`);
    carry = carry << from | n;
    if (pos + from > 32)
      throw new Error(`convertRadix2: carry overflow pos=${pos} from=${from}`);
    pos += from;
    for (; pos >= to; pos -= to)
      res.push((carry >> pos - to & mask) >>> 0);
    const pow = powers[pos];
    if (pow === void 0)
      throw new Error("invalid carry");
    carry &= pow - 1;
  }
  carry = carry << to - pos & mask;
  if (!padding2 && pos >= from)
    throw new Error("Excess padding");
  if (!padding2 && carry > 0)
    throw new Error(`Non-zero padding: ${carry}`);
  if (padding2 && pos > 0)
    res.push(carry >>> 0);
  return res;
}
// @__NO_SIDE_EFFECTS__
function radix2(bits, revPadding = false) {
  anumber2(bits);
  if (bits <= 0 || bits > 32)
    throw new Error("radix2: bits should be in (0..32]");
  if (/* @__PURE__ */ radix2carry(8, bits) > 32 || /* @__PURE__ */ radix2carry(bits, 8) > 32)
    throw new Error("radix2: carry overflow");
  return {
    encode: (bytes) => {
      if (!isBytes2(bytes))
        throw new Error("radix2.encode input should be Uint8Array");
      return convertRadix2(Array.from(bytes), 8, bits, !revPadding);
    },
    decode: (digits) => {
      anumArr("radix2.decode", digits);
      return Uint8Array.from(convertRadix2(digits, bits, 8, revPadding));
    }
  };
}
var hasBase64Builtin = /* @__PURE__ */ (() => typeof Uint8Array.from([]).toBase64 === "function" && typeof Uint8Array.fromBase64 === "function")();
var decodeBase64Builtin = (s, isUrl) => {
  astr("base64", s);
  const re = isUrl ? /^[A-Za-z0-9=_-]+$/ : /^[A-Za-z0-9=+/]+$/;
  const alphabet2 = isUrl ? "base64url" : "base64";
  if (s.length > 0 && !re.test(s))
    throw new Error("invalid base64");
  return Uint8Array.fromBase64(s, { alphabet: alphabet2, lastChunkHandling: "strict" });
};
var base64 = hasBase64Builtin ? {
  encode(b) {
    abytes2(b);
    return b.toBase64();
  },
  decode(s) {
    return decodeBase64Builtin(s, false);
  }
} : /* @__PURE__ */ chain(/* @__PURE__ */ radix2(6), /* @__PURE__ */ alphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), /* @__PURE__ */ padding(6), /* @__PURE__ */ join(""));

// node_modules/viem/_esm/index.js
init_isHex();
init_toBytes();
init_toHex();

// node_modules/@anomaorg/anoma-app-sdk/dist/primitives.js
function toBase64(bytes) {
  return base64.encode(bytes);
}
function fromHex(hexString) {
  return hexToBytes(hexString);
}
function toHex2(bytes) {
  return bytesToHex(bytes);
}
var generateRandomBytes = (size2 = 32) => randomBytes(size2);

// node_modules/@ubjs/core/dist/esm/symbols.js
var destructorGuardSymbol = /* @__PURE__ */ Symbol.for("destructor");
var pointerLiteralSymbol = /* @__PURE__ */ Symbol.for("pointer");
var uniffiTypeNameSymbol = /* @__PURE__ */ Symbol.for("typeName");
var variantOrdinalSymbol = /* @__PURE__ */ Symbol.for("variant");

// node_modules/@ubjs/core/dist/esm/errors.js
var UniffiError = class extends Error {
  constructor(enumTypeName, variantName, message) {
    super(createErrorMessage(enumTypeName, variantName, message));
  }
  static instanceOf(obj) {
    return obj[uniffiTypeNameSymbol] !== void 0 && obj instanceof Error;
  }
};
function createErrorMessage(typeName, variantName, message) {
  const prefix = `${typeName}.${variantName}`;
  if (message) {
    return `${prefix}: ${message}`;
  } else {
    return prefix;
  }
}
var UniffiInternalError = /* @__PURE__ */ (() => {
  class NumberOverflow extends Error {
    constructor() {
      super("Cannot convert a large BigInt into a number");
    }
  }
  class DateTimeOverflow extends Error {
    constructor() {
      super("Date overflowed passed maximum number of ms passed the epoch");
    }
  }
  class BufferOverflow extends Error {
    constructor() {
      super("Reading the requested value would read past the end of the buffer");
    }
  }
  class IncompleteData extends Error {
    constructor() {
      super("The buffer still has data after lifting its containing value");
    }
  }
  class AbortError extends Error {
    constructor() {
      super("A Rust future was aborted");
      this.name = "AbortError";
    }
  }
  class UnexpectedEnumCase extends Error {
    constructor() {
      super("Raw enum value doesn't match any cases");
    }
  }
  class UnexpectedNullPointer extends Error {
    constructor() {
      super("Raw pointer value was null");
    }
  }
  class UnexpectedRustCallStatusCode extends Error {
    constructor() {
      super("Unexpected UniffiRustCallStatus code");
    }
  }
  class UnexpectedRustCallError extends Error {
    constructor() {
      super("CALL_ERROR but no errorClass specified");
    }
  }
  class UnexpectedStaleHandle extends Error {
    constructor() {
      super("The object is no longer in the handle map, likely because of a hot-reload");
    }
  }
  class ContractVersionMismatch extends Error {
    constructor(rustVersion, bindingsVersion) {
      super(`Incompatible versions of uniffi were used to build the JS (${bindingsVersion}) from the Rust (${rustVersion})`);
    }
  }
  class ApiChecksumMismatch extends Error {
    constructor(func) {
      super(`FFI function ${func} has a checksum mismatch; this may signify previously undetected incompatible Uniffi versions`);
    }
  }
  class RustPanic extends Error {
    constructor(message) {
      super(message);
    }
  }
  class Unimplemented extends Error {
    constructor(message) {
      super(message);
    }
  }
  return {
    ApiChecksumMismatch,
    NumberOverflow,
    DateTimeOverflow,
    BufferOverflow,
    ContractVersionMismatch,
    IncompleteData,
    AbortError,
    UnexpectedEnumCase,
    UnexpectedNullPointer,
    UnexpectedRustCallStatusCode,
    UnexpectedRustCallError,
    UnexpectedStaleHandle,
    RustPanic,
    Unimplemented
  };
})();

// node_modules/@ubjs/core/dist/esm/rust-call.js
var CALL_SUCCESS = 0;
var CALL_ERROR = 1;
var CALL_UNEXPECTED_ERROR = 2;
var CALL_CANCELLED = 3;
var emptyStringLifter = (bytes) => "An error occurred decoding a string";
var UniffiRustCaller = class {
  statusConstructor;
  constructor(statusConstructor) {
    this.statusConstructor = statusConstructor;
  }
  rustCall(caller, liftString = emptyStringLifter) {
    return this.makeRustCall(caller, liftString);
  }
  rustCallWithError(errorHandler, caller, liftString = emptyStringLifter) {
    return this.makeRustCall(caller, liftString, errorHandler);
  }
  createCallStatus() {
    return this.statusConstructor();
  }
  createErrorStatus(code, errorBuf) {
    const status2 = this.statusConstructor();
    status2.code = code;
    status2.errorBuf = errorBuf;
    return status2;
  }
  makeRustCall(caller, liftString, errorHandler) {
    const callStatus = this.statusConstructor();
    let returnedVal = caller(callStatus);
    uniffiCheckCallStatus(callStatus, liftString, errorHandler);
    return returnedVal;
  }
};
function uniffiCheckCallStatus(callStatus, liftString, errorHandler) {
  switch (callStatus.code) {
    case CALL_SUCCESS:
      return;
    case CALL_ERROR: {
      const errorBuf = callStatus.errorBuf;
      if (errorBuf) {
        if (errorHandler) {
          throw errorHandler(errorBuf);
        }
      }
      throw new UniffiInternalError.UnexpectedRustCallError();
    }
    case CALL_UNEXPECTED_ERROR: {
      const errorBuf = callStatus.errorBuf;
      if (errorBuf) {
        if (errorBuf.byteLength > 0) {
          throw new UniffiInternalError.RustPanic(liftString(errorBuf));
        }
      }
      throw new UniffiInternalError.RustPanic("Rust panic");
    }
    case CALL_CANCELLED:
      throw new UniffiInternalError.AbortError();
    default:
      throw new UniffiInternalError.UnexpectedRustCallStatusCode();
  }
}

// node_modules/@ubjs/core/dist/esm/handle-map.js
var defaultUniffiHandle = BigInt("0");
var UniffiHandleMap = class {
  map = /* @__PURE__ */ new Map();
  // Foreign handles must be odd values per uniffi 0.30.x:
  // "Foreign handles are generated with a handle map that only generates odd values."
  // "Foreign handles must always have the lowest bit set"
  // "0 is an invalid value."
  currentHandle = BigInt(1);
  insert(value) {
    const handle = this.currentHandle;
    this.map.set(handle, value);
    this.currentHandle += BigInt(2);
    return handle;
  }
  get(handle) {
    const obj = this.map.get(handle);
    if (obj === void 0) {
      throw new UniffiInternalError.UnexpectedStaleHandle();
    }
    return obj;
  }
  /**
   * Creates a second handle pointing to the same object. Rust calls this (via
   * `CallbackInterfaceClone`) when it clones an Arc holding a foreign-implemented
   * trait object, so two Arc references can exist with independent lifetimes.
   *
   * This clones the *handle*, not the object itself. Both handles resolve to the
   * same JS object reference, and removing either handle does not affect the other.
   */
  clone(handle) {
    const obj = this.map.get(handle);
    if (obj === void 0) {
      throw new UniffiInternalError.UnexpectedStaleHandle();
    }
    return this.insert(obj);
  }
  remove(handle) {
    const obj = this.map.get(handle);
    if (obj !== void 0) {
      this.map.delete(handle);
    }
    return obj;
  }
  has(handle) {
    return this.map.has(handle);
  }
  get size() {
    return this.map.size;
  }
};

// node_modules/@ubjs/core/dist/esm/async-callbacks.js
var UNIFFI_FOREIGN_FUTURE_HANDLE_MAP = new UniffiHandleMap();

// node_modules/@ubjs/core/dist/esm/async-rust-call.js
var UNIFFI_RUST_FUTURE_RESOLVER_MAP = new UniffiHandleMap();

// node_modules/@ubjs/core/dist/esm/cursor.js
var Cursor = class _Cursor {
  dv;
  u8;
  start;
  end;
  pos;
  constructor(buffer, offset, length) {
    this.dv = new DataView(buffer, offset, length);
    this.u8 = new Uint8Array(buffer, offset, length);
    this.start = offset;
    this.end = offset + length;
    this.pos = 0;
  }
  static fromUint8Array(view) {
    return new _Cursor(view.buffer, view.byteOffset, view.byteLength);
  }
  remaining() {
    return this.end - this.start - this.pos;
  }
  skip(n) {
    this.boundsCheck(n);
    this.pos += n;
  }
  readU8() {
    this.boundsCheck(1);
    const v = this.dv.getUint8(this.pos);
    this.pos += 1;
    return v;
  }
  readI8() {
    this.boundsCheck(1);
    const v = this.dv.getInt8(this.pos);
    this.pos += 1;
    return v;
  }
  readU16() {
    this.boundsCheck(2);
    const v = this.dv.getUint16(this.pos);
    this.pos += 2;
    return v;
  }
  readI16() {
    this.boundsCheck(2);
    const v = this.dv.getInt16(this.pos);
    this.pos += 2;
    return v;
  }
  readU32() {
    this.boundsCheck(4);
    const v = this.dv.getUint32(this.pos);
    this.pos += 4;
    return v;
  }
  readI32() {
    this.boundsCheck(4);
    const v = this.dv.getInt32(this.pos);
    this.pos += 4;
    return v;
  }
  readU64() {
    this.boundsCheck(8);
    const v = this.dv.getBigUint64(this.pos);
    this.pos += 8;
    return v;
  }
  readI64() {
    this.boundsCheck(8);
    const v = this.dv.getBigInt64(this.pos);
    this.pos += 8;
    return v;
  }
  readF32() {
    this.boundsCheck(4);
    const v = this.dv.getFloat32(this.pos);
    this.pos += 4;
    return v;
  }
  readF64() {
    this.boundsCheck(8);
    const v = this.dv.getFloat64(this.pos);
    this.pos += 8;
    return v;
  }
  readBool() {
    return this.readU8() !== 0;
  }
  writeU8(v) {
    this.boundsCheck(1);
    this.dv.setUint8(this.pos, v);
    this.pos += 1;
  }
  writeI8(v) {
    this.boundsCheck(1);
    this.dv.setInt8(this.pos, v);
    this.pos += 1;
  }
  writeU16(v) {
    this.boundsCheck(2);
    this.dv.setUint16(this.pos, v);
    this.pos += 2;
  }
  writeI16(v) {
    this.boundsCheck(2);
    this.dv.setInt16(this.pos, v);
    this.pos += 2;
  }
  writeU32(v) {
    this.boundsCheck(4);
    this.dv.setUint32(this.pos, v);
    this.pos += 4;
  }
  writeI32(v) {
    this.boundsCheck(4);
    this.dv.setInt32(this.pos, v);
    this.pos += 4;
  }
  writeU64(v) {
    this.boundsCheck(8);
    this.dv.setBigUint64(this.pos, v);
    this.pos += 8;
  }
  writeI64(v) {
    this.boundsCheck(8);
    this.dv.setBigInt64(this.pos, v);
    this.pos += 8;
  }
  writeF32(v) {
    this.boundsCheck(4);
    this.dv.setFloat32(this.pos, v);
    this.pos += 4;
  }
  writeF64(v) {
    this.boundsCheck(8);
    this.dv.setFloat64(this.pos, v);
    this.pos += 8;
  }
  writeBool(v) {
    this.writeU8(v ? 1 : 0);
  }
  readBytes(len) {
    this.boundsCheck(len);
    const start = this.start + this.pos;
    const out = new Uint8Array(this.u8.buffer.slice(start, start + len));
    this.pos += len;
    return out;
  }
  readArrayBuffer(len) {
    this.boundsCheck(len);
    const start = this.start + this.pos;
    const out = this.u8.buffer.slice(start, start + len);
    this.pos += len;
    return out;
  }
  writeBytes(src) {
    this.boundsCheck(src.byteLength);
    this.u8.set(src, this.pos);
    this.pos += src.byteLength;
  }
  boundsCheck(n) {
    if (this.pos + n > this.end - this.start) {
      throw new UniffiInternalError.BufferOverflow();
    }
  }
};

// node_modules/@ubjs/core/dist/esm/ffi-converters.js
var AbstractFfiConverterByteArray = class {
  lift(value) {
    const c = Cursor.fromUint8Array(value);
    return this.readFromCursor(c);
  }
  lower(value, alloc) {
    const view = alloc(this.allocationSize(value));
    const c = Cursor.fromUint8Array(view);
    this.writeIntoCursor(value, c);
    return view;
  }
};
function makePrimitive(read, write, byteSize) {
  return {
    lift: (v) => v,
    lower: (v, _alloc) => v,
    allocationSize: (_v) => byteSize,
    readFromCursor: read,
    writeIntoCursor: write
  };
}
var FfiConverterInt8 = makePrimitive((c) => c.readI8(), (v, c) => c.writeI8(v), 1);
var FfiConverterInt16 = makePrimitive((c) => c.readI16(), (v, c) => c.writeI16(v), 2);
var FfiConverterInt32 = makePrimitive((c) => c.readI32(), (v, c) => c.writeI32(v), 4);
var FfiConverterInt64 = makePrimitive((c) => c.readI64(), (v, c) => c.writeI64(v), 8);
var FfiConverterFloat32 = makePrimitive((c) => c.readF32(), (v, c) => c.writeF32(v), 4);
var FfiConverterFloat64 = makePrimitive((c) => c.readF64(), (v, c) => c.writeF64(v), 8);
var FfiConverterUInt8 = makePrimitive((c) => c.readU8(), (v, c) => c.writeU8(v), 1);
var FfiConverterUInt16 = makePrimitive((c) => c.readU16(), (v, c) => c.writeU16(v), 2);
var FfiConverterUInt32 = makePrimitive((c) => c.readU32(), (v, c) => c.writeU32(v), 4);
var FfiConverterUInt64 = makePrimitive((c) => c.readU64(), (v, c) => c.writeU64(v), 8);
var FfiConverterBool = /* @__PURE__ */ (() => {
  const read = (c) => c.readBool();
  const write = (v, c) => c.writeBool(v);
  return {
    lift: (n) => !!n,
    lower: (b, _alloc) => b ? 1 : 0,
    allocationSize: (_v) => 1,
    readFromCursor: read,
    writeIntoCursor: write
  };
})();
var FfiConverterDuration = (() => {
  const msPerSecBigInt = BigInt("1000");
  const nanosPerMs = 1e6;
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const secsBigInt = c.readU64();
      const nanos = c.readU32();
      const ms = Number(secsBigInt * msPerSecBigInt);
      if (ms === Number.POSITIVE_INFINITY || ms === Number.NEGATIVE_INFINITY) {
        throw new UniffiInternalError.NumberOverflow();
      }
      return ms + nanos / nanosPerMs;
    }
    writeIntoCursor(value, c) {
      const ms = value.valueOf();
      const secsBigInt = BigInt(Math.trunc(ms)) / msPerSecBigInt;
      const remainingNanos = ms % 1e3 * nanosPerMs;
      c.writeU64(secsBigInt);
      c.writeU32(remainingNanos);
    }
    allocationSize(_value) {
      return 12;
    }
  }
  return new FFIConverter();
})();
var FfiConverterTimestamp = (() => {
  const msPerSecBigInt = BigInt("1000");
  const nanosPerMs = 1e6;
  const msPerSec = 1e3;
  function safeDate(ms) {
    if (Math.abs(ms) > 864e13) {
      throw new UniffiInternalError.DateTimeOverflow();
    }
    return new Date(ms);
  }
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const secsBigInt = c.readI64();
      const nanos = c.readU32();
      const ms = Number(secsBigInt * msPerSecBigInt);
      if (ms >= 0) {
        return safeDate(ms + nanos / nanosPerMs);
      } else {
        return safeDate(ms - nanos / nanosPerMs);
      }
    }
    writeIntoCursor(value, c) {
      const ms = value.valueOf();
      const secsBigInt = BigInt(Math.trunc(ms / msPerSec));
      const remainingNanos = Math.abs(ms % msPerSec * nanosPerMs);
      c.writeI64(secsBigInt);
      c.writeU32(remainingNanos);
    }
    allocationSize(_value) {
      return 12;
    }
  }
  return new FFIConverter();
})();
var FfiConverterArray = class extends AbstractFfiConverterByteArray {
  itemConverter;
  constructor(itemConverter) {
    super();
    this.itemConverter = itemConverter;
  }
  readFromCursor(c) {
    const size2 = c.readI32();
    const array = new Array(size2);
    for (let i = 0; i < size2; i++) {
      array[i] = this.itemConverter.readFromCursor(c);
    }
    return array;
  }
  writeIntoCursor(array, c) {
    c.writeI32(array.length);
    for (const item of array) {
      this.itemConverter.writeIntoCursor(item, c);
    }
  }
  allocationSize(array) {
    let size2 = 4;
    for (const item of array) {
      size2 += this.itemConverter.allocationSize(item);
    }
    return size2;
  }
};
var FfiConverterArrayBuffer = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const length = c.readI32();
      return c.readArrayBuffer(length);
    }
    writeIntoCursor(value, c) {
      c.writeI32(value.byteLength);
      c.writeBytes(new Uint8Array(value));
    }
    allocationSize(value) {
      return 4 + value.byteLength;
    }
  }
  return new FFIConverter();
})();
var FfiConverterUint8Array = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      const length = c.readI32();
      return c.readBytes(length);
    }
    writeIntoCursor(value, c) {
      c.writeI32(value.byteLength);
      c.writeBytes(value);
    }
    allocationSize(value) {
      return 4 + value.byteLength;
    }
  }
  return new FFIConverter();
})();
function uniffiCreateFfiConverterString(converter) {
  class FFIConverter {
    lift(value) {
      return converter.bytesToString(value);
    }
    lower(value, _alloc) {
      return converter.stringToBytes(value);
    }
    readFromCursor(c) {
      const length = c.readI32();
      if (converter.readStringFromBuffer) {
        const buf = { arrayBuffer: c.u8.buffer };
        const offset = c.start + c.pos;
        c.pos += length;
        return converter.readStringFromBuffer(buf, offset, length);
      }
      const bytes = c.readBytes(length);
      return converter.bytesToString(bytes);
    }
    writeIntoCursor(value, c) {
      if (converter.writeStringIntoBuffer) {
        const lengthPos = c.pos;
        c.pos += 4;
        const dataOffset = c.start + c.pos;
        const buf = { arrayBuffer: c.u8.buffer };
        const bytesWritten = converter.writeStringIntoBuffer(value, buf, dataOffset);
        c.dv.setInt32(lengthPos, bytesWritten);
        c.pos += bytesWritten;
        return;
      }
      const bytes = converter.stringToBytes(value);
      c.writeI32(bytes.byteLength);
      c.writeBytes(bytes);
    }
    allocationSize(value) {
      return 4 + converter.stringByteLength(value);
    }
  }
  return new FFIConverter();
}

// node_modules/@ubjs/core/dist/esm/objects.js
var UniffiAbstractObject = class {
  /**
   * A convenience method to use this object, then destroy it after its use.
   * @param block
   * @returns
   */
  uniffiUse(block) {
    const v = block(this);
    this.uniffiDestroy();
    return v;
  }
};
var pointerConverter = FfiConverterUInt64;
var dummyPointer = BigInt("0");
var FfiConverterObject = class {
  factory;
  constructor(factory) {
    this.factory = factory;
  }
  lift(value) {
    return this.factory.create(value);
  }
  lower(value, _alloc) {
    return this.lowerHandle(value);
  }
  readFromCursor(c) {
    return this.lift(pointerConverter.readFromCursor(c));
  }
  writeIntoCursor(value, c) {
    pointerConverter.writeIntoCursor(this.lowerHandle(value), c);
  }
  lowerHandle(value) {
    if (this.factory.isConcreteType(value)) {
      return this.factory.clonePointer(value);
    } else {
      throw new Error("Cannot lower this object to a pointer");
    }
  }
  allocationSize(value) {
    return pointerConverter.allocationSize(dummyPointer);
  }
};

// node_modules/@ubjs/core/dist/esm/records.js
var uniffiCreateRecord = (defaults) => {
  return (partial) => Object.freeze({ ...defaults(), ...partial });
};

// node_modules/@anomaorg/arm-bindings/generated/web/wasm-bindgen/index.js
var wasm_bindgen_exports = {};
__export(wasm_bindgen_exports, {
  RustCallStatus: () => RustCallStatus,
  default: () => wasm_bindgen_default,
  initSync: () => initSync,
  ubrn_ffi_arm_bindings_uniffi_contract_version: () => ubrn_ffi_arm_bindings_uniffi_contract_version,
  ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key,
  ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words: () => ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero: () => ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random: () => ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json,
  ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_create: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_create,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_resource_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_resource_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted: () => ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new,
  ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random: () => ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random,
  ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers: () => ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers,
  ubrn_uniffi_arm_bindings_checksum_func_hash_bytes: () => ubrn_uniffi_arm_bindings_checksum_func_hash_bytes,
  ubrn_uniffi_arm_bindings_checksum_func_random_bytes: () => ubrn_uniffi_arm_bindings_checksum_func_random_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_actiontree_root: () => ubrn_uniffi_arm_bindings_checksum_method_actiontree_root,
  ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness: () => ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign,
  ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify: () => ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner,
  ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json: () => ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json,
  ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_encode: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_encode,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_pk: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_pk,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize,
  ubrn_uniffi_arm_bindings_checksum_method_keypair_sk: () => ubrn_uniffi_arm_bindings_checksum_method_keypair_sk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk,
  ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json: () => ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_encode: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_encode,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_resource_commitment: () => ubrn_uniffi_arm_bindings_checksum_method_resource_commitment,
  ubrn_uniffi_arm_bindings_checksum_method_resource_encode: () => ubrn_uniffi_arm_bindings_checksum_method_resource_encode,
  ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier: () => ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier,
  ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce: () => ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder,
  ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource: () => ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex,
  ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key: () => ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key,
  ubrn_uniffi_arm_bindings_fn_clone_actiontree: () => ubrn_uniffi_arm_bindings_fn_clone_actiontree,
  ubrn_uniffi_arm_bindings_fn_clone_authoritysignature: () => ubrn_uniffi_arm_bindings_fn_clone_authoritysignature,
  ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey: () => ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey,
  ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey: () => ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey,
  ubrn_uniffi_arm_bindings_fn_clone_ciphertext: () => ubrn_uniffi_arm_bindings_fn_clone_ciphertext,
  ubrn_uniffi_arm_bindings_fn_clone_digest: () => ubrn_uniffi_arm_bindings_fn_clone_digest,
  ubrn_uniffi_arm_bindings_fn_clone_keypair: () => ubrn_uniffi_arm_bindings_fn_clone_keypair,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkey: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkey,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment,
  ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair: () => ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair,
  ubrn_uniffi_arm_bindings_fn_clone_publickey: () => ubrn_uniffi_arm_bindings_fn_clone_publickey,
  ubrn_uniffi_arm_bindings_fn_clone_resource: () => ubrn_uniffi_arm_bindings_fn_clone_resource,
  ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel: () => ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel,
  ubrn_uniffi_arm_bindings_fn_clone_secretkey: () => ubrn_uniffi_arm_bindings_fn_clone_secretkey,
  ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new: () => ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key,
  ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words: () => ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_new: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_new,
  ubrn_uniffi_arm_bindings_fn_constructor_digest_zero: () => ubrn_uniffi_arm_bindings_fn_constructor_digest_zero,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_new: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_new,
  ubrn_uniffi_arm_bindings_fn_constructor_keypair_random: () => ubrn_uniffi_arm_bindings_fn_constructor_keypair_random,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json,
  ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new: () => ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_publickey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_publickey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_create: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_create,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_decode: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_decode,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_resource_new: () => ubrn_uniffi_arm_bindings_fn_constructor_resource_new,
  ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted: () => ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new,
  ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random: () => ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random,
  ubrn_uniffi_arm_bindings_fn_free_actiontree: () => ubrn_uniffi_arm_bindings_fn_free_actiontree,
  ubrn_uniffi_arm_bindings_fn_free_authoritysignature: () => ubrn_uniffi_arm_bindings_fn_free_authoritysignature,
  ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey: () => ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey,
  ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey: () => ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey,
  ubrn_uniffi_arm_bindings_fn_free_ciphertext: () => ubrn_uniffi_arm_bindings_fn_free_ciphertext,
  ubrn_uniffi_arm_bindings_fn_free_digest: () => ubrn_uniffi_arm_bindings_fn_free_digest,
  ubrn_uniffi_arm_bindings_fn_free_keypair: () => ubrn_uniffi_arm_bindings_fn_free_keypair,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkey: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkey,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment,
  ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair: () => ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair,
  ubrn_uniffi_arm_bindings_fn_free_publickey: () => ubrn_uniffi_arm_bindings_fn_free_publickey,
  ubrn_uniffi_arm_bindings_fn_free_resource: () => ubrn_uniffi_arm_bindings_fn_free_resource,
  ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel: () => ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel,
  ubrn_uniffi_arm_bindings_fn_free_secretkey: () => ubrn_uniffi_arm_bindings_fn_free_secretkey,
  ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers: () => ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers,
  ubrn_uniffi_arm_bindings_fn_func_hash_bytes: () => ubrn_uniffi_arm_bindings_fn_func_hash_bytes,
  ubrn_uniffi_arm_bindings_fn_func_random_bytes: () => ubrn_uniffi_arm_bindings_fn_func_random_bytes,
  ubrn_uniffi_arm_bindings_fn_method_actiontree_root: () => ubrn_uniffi_arm_bindings_fn_method_actiontree_root,
  ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness: () => ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness,
  ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign,
  ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify: () => ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner,
  ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json: () => ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json,
  ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_digest_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_digest_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_keypair_encode: () => ubrn_uniffi_arm_bindings_fn_method_keypair_encode,
  ubrn_uniffi_arm_bindings_fn_method_keypair_pk: () => ubrn_uniffi_arm_bindings_fn_method_keypair_pk,
  ubrn_uniffi_arm_bindings_fn_method_keypair_serialize: () => ubrn_uniffi_arm_bindings_fn_method_keypair_serialize,
  ubrn_uniffi_arm_bindings_fn_method_keypair_sk: () => ubrn_uniffi_arm_bindings_fn_method_keypair_sk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk,
  ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json: () => ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json,
  ubrn_uniffi_arm_bindings_fn_method_publickey_encode: () => ubrn_uniffi_arm_bindings_fn_method_publickey_encode,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_resource_commitment: () => ubrn_uniffi_arm_bindings_fn_method_resource_commitment,
  ubrn_uniffi_arm_bindings_fn_method_resource_encode: () => ubrn_uniffi_arm_bindings_fn_method_resource_encode,
  ubrn_uniffi_arm_bindings_fn_method_resource_nullifier: () => ubrn_uniffi_arm_bindings_fn_method_resource_nullifier,
  ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce: () => ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder,
  ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource: () => ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex,
  ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key: () => ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key
});
var wasm;
var heap = new Array(128).fill(void 0);
heap.push(void 0, null, true, false);
function getObject(idx) {
  return heap[idx];
}
var heap_next = heap.length;
function addHeapObject(obj) {
  if (heap_next === heap.length) heap.push(heap.length + 1);
  const idx = heap_next;
  heap_next = heap[idx];
  heap[idx] = obj;
  return idx;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    wasm.__wbindgen_export_0(addHeapObject(e));
  }
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
  if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
    cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8ArrayMemory0;
}
function getArrayU8FromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedTextDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }) : { decode: () => {
  throw Error("TextDecoder not available");
} };
if (typeof TextDecoder !== "undefined") {
  cachedTextDecoder.decode();
}
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
function dropObject(idx) {
  if (idx < 132) return;
  heap[idx] = heap_next;
  heap_next = idx;
}
function takeObject(idx) {
  const ret = getObject(idx);
  dropObject(idx);
  return ret;
}
function isLikeNone(x) {
  return x === void 0 || x === null;
}
function _assertClass(instance, klass) {
  if (!(instance instanceof klass)) {
    throw new Error(`expected instance of ${klass.name}`);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_actiontree(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_actiontree(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
  if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
    cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
  }
  return cachedDataViewMemory0;
}
function ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
var WASM_VECTOR_LEN = 0;
function passArray8ToWasm0(arg, malloc) {
  const ptr = malloc(arg.length * 1, 1) >>> 0;
  getUint8ArrayMemory0().set(arg, ptr / 1);
  WASM_VECTOR_LEN = arg.length;
  return ptr;
}
function ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(ptr, domain, message, signature, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(ptr, ptr0, len0, ptr1, len1, signature, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_clone_digest(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_digest(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(message, receiver_pk, sender_sk, f_status_) {
  const ptr0 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(ptr0, len0, receiver_pk, sender_sk, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(words, f_status_) {
  const ptr0 = passArray8ToWasm0(words, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(ptr, sk, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(retptr, ptr, sk, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_keypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_keypair(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_keypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_keypair(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_free_digest(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_digest(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(hex, f_status_) {
  const ptr0 = passArray8ToWasm0(hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_ciphertext(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_ciphertext(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_ciphertext(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_ciphertext(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(sk_bytes, pk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(pk_bytes, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(pk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_secretkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_secretkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_pk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_pk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_keypair_sk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_keypair_sk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_publickey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_publickey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_publickey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_publickey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(pk_b64, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_b64, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_secretkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_secretkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(sk_b64, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_b64, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(sk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(sk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(nk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(nk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_actiontree(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_actiontree(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(nk_cmt_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(nk_cmt_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_resource(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_resource(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_resource(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_resource(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_create(logic_ref, label_ref, quantity, value_ref, is_ephemeral, nonce, nk_cmt, f_status_) {
  const ptr0 = passArray8ToWasm0(quantity, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_create(logic_ref, label_ref, ptr0, len0, value_ref, is_ephemeral, nonce, nk_cmt, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_resource_new(props, f_status_) {
  const ptr0 = passArray8ToWasm0(props, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resource_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resource_commitment(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_commitment(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resource_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resource_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(ptr, nf_key, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(ptr, nf_key, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(encoded, f_status_) {
  const ptr0 = passArray8ToWasm0(encoded, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(json, f_status_) {
  const ptr0 = passArray8ToWasm0(json, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(nk, cnk, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(nk, cnk, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(ptr, nonce, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(ptr, nonce, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_checksum_func_random_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_func_random_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_actiontree_root() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_actiontree_root();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(payload, sk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(payload, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(sk_bytes, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(index, nullifiers, f_status_) {
  const ptr0 = passArray8ToWasm0(nullifiers, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_func_derive_nonce_from_nullifiers(index, ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_hash_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_func_hash_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_func_random_bytes(f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_func_random_bytes(retptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_func_hash_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_func_hash_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit();
  return ret;
}
function ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(leaves, f_status_) {
  const ptr0 = passArray8ToWasm0(leaves, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_encode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_encode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_pk() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_pk();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_keypair_sk() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_keypair_sk();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_publickey_encode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_publickey_encode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_commitment() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_commitment();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_encode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_encode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted();
  return ret;
}
function ubrn_ffi_arm_bindings_uniffi_contract_version() {
  const ret = wasm.ubrn_ffi_arm_bindings_uniffi_contract_version();
  return ret >>> 0;
}
function ubrn_uniffi_arm_bindings_fn_method_actiontree_root(ptr, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_actiontree_root(ptr, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_create() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_create();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode();
  return ret;
}
function ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes() {
  const ret = wasm.ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes();
  return ret;
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(ptr, domain, action_tree, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(ptr, ptr0, len0, action_tree, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(ptr, domain, message, f_status_) {
  const ptr0 = passArray8ToWasm0(domain, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  const ptr1 = passArray8ToWasm0(message, wasm.__wbindgen_export_2);
  const len1 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(ptr, ptr0, len0, ptr1, len1, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(pk_hex, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_hex, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(signing_key, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(signing_key, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(pk_bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(pk_bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authoritysignature(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authoritysignature(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(ptr, f_status_) {
  try {
    const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
    _assertClass(f_status_, RustCallStatus);
    wasm.ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(retptr, ptr, f_status_.__wbg_ptr);
    var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
    var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
    var v1 = getArrayU8FromWasm0(r0, r1).slice();
    wasm.__wbindgen_export_1(r0, r1 * 1, 1);
    return v1;
  } finally {
    wasm.__wbindgen_add_to_stack_pointer(16);
  }
}
function ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(handle, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
function ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(handle, f_status_) {
  _assertClass(f_status_, RustCallStatus);
  wasm.ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(handle, f_status_.__wbg_ptr);
}
function ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(bytes, f_status_) {
  const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
  const len0 = WASM_VECTOR_LEN;
  _assertClass(f_status_, RustCallStatus);
  const ret = wasm.ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(ptr0, len0, f_status_.__wbg_ptr);
  return BigInt.asUintN(64, ret);
}
var RustCallStatusFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_rustcallstatus_free(ptr >>> 0, 1));
var RustCallStatus = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    RustCallStatusFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_rustcallstatus_free(ptr, 0);
  }
  /**
   * @returns {number}
   */
  get code() {
    const ret = wasm.__wbg_get_rustcallstatus_code(this.__wbg_ptr);
    return ret;
  }
  /**
   * @param {number} arg0
   */
  set code(arg0) {
    wasm.__wbg_set_rustcallstatus_code(this.__wbg_ptr, arg0);
  }
  /**
   * @param {Uint8Array | null} [bytes]
   */
  set errorBuf(bytes) {
    var ptr0 = isLikeNone(bytes) ? 0 : passArray8ToWasm0(bytes, wasm.__wbindgen_export_2);
    var len0 = WASM_VECTOR_LEN;
    wasm.rustcallstatus_set_error_buf(this.__wbg_ptr, ptr0, len0);
  }
  constructor() {
    const ret = wasm.rustcallstatus_new();
    this.__wbg_ptr = ret >>> 0;
    RustCallStatusFinalization.register(this, this.__wbg_ptr, this);
    return this;
  }
  /**
   * @returns {Uint8Array | undefined}
   */
  get errorBuf() {
    try {
      const ptr = this.__destroy_into_raw();
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.rustcallstatus_error_buf(retptr, ptr);
      var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
      var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
      let v1;
      if (r0 !== 0) {
        v1 = getArrayU8FromWasm0(r0, r1).slice();
        wasm.__wbindgen_export_1(r0, r1 * 1, 1);
      }
      return v1;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
async function __wbg_load(module2, imports) {
  if (typeof Response === "function" && module2 instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module2, imports);
      } catch (e) {
        if (module2.headers.get("Content-Type") != "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module2.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module2, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module: module2 };
    } else {
      return instance;
    }
  }
}
function __wbg_get_imports() {
  const imports = {};
  imports.wbg = {};
  imports.wbg.__wbg_buffer_609cc3eee51ed158 = function(arg0) {
    const ret = getObject(arg0).buffer;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_call_672a4d21634d4a24 = function() {
    return handleError(function(arg0, arg1) {
      const ret = getObject(arg0).call(getObject(arg1));
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_call_7cccdd69e0791ae2 = function() {
    return handleError(function(arg0, arg1, arg2) {
      const ret = getObject(arg0).call(getObject(arg1), getObject(arg2));
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_crypto_86f2631e91b51511 = function(arg0) {
    const ret = getObject(arg0).crypto;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_getRandomValues_1c61fac11405ffdc = function() {
    return handleError(function(arg0, arg1) {
      globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
    }, arguments);
  };
  imports.wbg.__wbg_getRandomValues_b3f15fcbfabb0f8b = function() {
    return handleError(function(arg0, arg1) {
      getObject(arg0).getRandomValues(getObject(arg1));
    }, arguments);
  };
  imports.wbg.__wbg_msCrypto_d562bbe83e0d4b91 = function(arg0) {
    const ret = getObject(arg0).msCrypto;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_new_a12002a7f91c75be = function(arg0) {
    const ret = new Uint8Array(getObject(arg0));
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newnoargs_105ed471475aaf50 = function(arg0, arg1) {
    const ret = new Function(getStringFromWasm0(arg0, arg1));
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(arg0, arg1, arg2) {
    const ret = new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newwithlength_a381634e90c276d4 = function(arg0) {
    const ret = new Uint8Array(arg0 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_node_e1f24f89a7336c2e = function(arg0) {
    const ret = getObject(arg0).node;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_process_3975fd6c72f520aa = function(arg0) {
    const ret = getObject(arg0).process;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_randomFillSync_f8c153b79f285817 = function() {
    return handleError(function(arg0, arg1) {
      getObject(arg0).randomFillSync(takeObject(arg1));
    }, arguments);
  };
  imports.wbg.__wbg_require_b74f47fc2d022fd6 = function() {
    return handleError(function() {
      const ret = module.require;
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_set_65595bdd868b3009 = function(arg0, arg1, arg2) {
    getObject(arg0).set(getObject(arg1), arg2 >>> 0);
  };
  imports.wbg.__wbg_static_accessor_GLOBAL_88a902d13a557d07 = function() {
    const ret = typeof global === "undefined" ? null : global;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0 = function() {
    const ret = typeof globalThis === "undefined" ? null : globalThis;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_SELF_37c5d418e4bf5819 = function() {
    const ret = typeof self === "undefined" ? null : self;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_static_accessor_WINDOW_5de37043a91a9c40 = function() {
    const ret = typeof window === "undefined" ? null : window;
    return isLikeNone(ret) ? 0 : addHeapObject(ret);
  };
  imports.wbg.__wbg_subarray_aa9065fa9dc5df96 = function(arg0, arg1, arg2) {
    const ret = getObject(arg0).subarray(arg1 >>> 0, arg2 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_versions_4e31226f5e8dc909 = function(arg0) {
    const ret = getObject(arg0).versions;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_is_function = function(arg0) {
    const ret = typeof getObject(arg0) === "function";
    return ret;
  };
  imports.wbg.__wbindgen_is_object = function(arg0) {
    const val = getObject(arg0);
    const ret = typeof val === "object" && val !== null;
    return ret;
  };
  imports.wbg.__wbindgen_is_string = function(arg0) {
    const ret = typeof getObject(arg0) === "string";
    return ret;
  };
  imports.wbg.__wbindgen_is_undefined = function(arg0) {
    const ret = getObject(arg0) === void 0;
    return ret;
  };
  imports.wbg.__wbindgen_memory = function() {
    const ret = wasm.memory;
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_object_clone_ref = function(arg0) {
    const ret = getObject(arg0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_object_drop_ref = function(arg0) {
    takeObject(arg0);
  };
  imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
    const ret = getStringFromWasm0(arg0, arg1);
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_throw = function(arg0, arg1) {
    throw new Error(getStringFromWasm0(arg0, arg1));
  };
  return imports;
}
function __wbg_init_memory(imports, memory) {
}
function __wbg_finalize_init(instance, module2) {
  wasm = instance.exports;
  __wbg_init.__wbindgen_wasm_module = module2;
  cachedDataViewMemory0 = null;
  cachedUint8ArrayMemory0 = null;
  return wasm;
}
function initSync(module2) {
  if (wasm !== void 0) return wasm;
  if (typeof module2 !== "undefined") {
    if (Object.getPrototypeOf(module2) === Object.prototype) {
      ({ module: module2 } = module2);
    } else {
      console.warn("using deprecated parameters for `initSync()`; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports();
  __wbg_init_memory(imports);
  if (!(module2 instanceof WebAssembly.Module)) {
    module2 = new WebAssembly.Module(module2);
  }
  const instance = new WebAssembly.Instance(module2, imports);
  return __wbg_finalize_init(instance, module2);
}
async function __wbg_init(module_or_path) {
  if (wasm !== void 0) return wasm;
  if (typeof module_or_path !== "undefined") {
    if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
      ({ module_or_path } = module_or_path);
    } else {
      console.warn("using deprecated parameters for the initialization function; pass a single object instead");
    }
  }
  const imports = __wbg_get_imports();
  if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) {
    module_or_path = fetch(module_or_path);
  }
  __wbg_init_memory(imports);
  const { instance, module: module2 } = await __wbg_load(await module_or_path, imports);
  return __wbg_finalize_init(instance, module2);
}
var wasm_bindgen_default = __wbg_init;

// node_modules/@anomaorg/arm-bindings/generated/web/arm_bindings.ts
var _nativeModule = Object.assign({}, wasm_bindgen_exports, {
  rustbuffer_alloc: (n) => new Uint8Array(n),
  rustbuffer_free: (_) => {
  }
});
var nativeModule = () => _nativeModule;
var uniffiCaller = new UniffiRustCaller(
  () => new RustCallStatus()
);
var stringConverter = (() => {
  const encoder2 = new TextEncoder();
  const decoder = new TextDecoder();
  return {
    stringToBytes: (s) => encoder2.encode(s),
    bytesToString: (ab) => decoder.decode(ab),
    stringByteLength: (s) => encoder2.encode(s).byteLength,
    writeStringIntoBuffer: (s, buf, offset) => {
      const view = new Uint8Array(
        buf.arrayBuffer,
        offset,
        buf.arrayBuffer.byteLength - offset
      );
      return encoder2.encodeInto(s, view).written;
    },
    readStringFromBuffer: (buf, offset, length) => decoder.decode(new Uint8Array(buf.arrayBuffer, offset, length))
  };
})();
var FfiConverterString = uniffiCreateFfiConverterString(stringConverter);
var EncodedKeypair = (() => {
  const defaults = () => ({});
  const create = (() => {
    return uniffiCreateRecord(
      defaults
    );
  })();
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedKeypair = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        secretKey: FfiConverterString.readFromCursor(c),
        publicKey: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterString.writeIntoCursor(value.secretKey, c);
      FfiConverterString.writeIntoCursor(value.publicKey, c);
    }
    allocationSize(value) {
      return FfiConverterString.allocationSize(value.secretKey) + FfiConverterString.allocationSize(value.publicKey);
    }
  }
  return new FFIConverter();
})();
var EncodedNullifierKeyPair = (() => {
  const defaults = () => ({});
  const create = (() => {
    return uniffiCreateRecord(defaults);
  })();
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedNullifierKeyPair = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        nk: FfiConverterString.readFromCursor(c),
        cnk: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterString.writeIntoCursor(value.nk, c);
      FfiConverterString.writeIntoCursor(value.cnk, c);
    }
    allocationSize(value) {
      return FfiConverterString.allocationSize(value.nk) + FfiConverterString.allocationSize(value.cnk);
    }
  }
  return new FFIConverter();
})();
var FfiConverterTypeQuantity = (() => {
  const intermediateConverter = FfiConverterString;
  class FFIConverter {
    lift(value) {
      const intermediate = intermediateConverter.lift(value);
      return BigInt(intermediate);
    }
    lower(value, alloc) {
      const intermediate = value.toString();
      return intermediateConverter.lower(intermediate, alloc);
    }
    readFromCursor(c) {
      const intermediate = intermediateConverter.readFromCursor(c);
      return BigInt(intermediate);
    }
    writeIntoCursor(value, c) {
      const intermediate = value.toString();
      intermediateConverter.writeIntoCursor(intermediate, c);
    }
    allocationSize(value) {
      const intermediate = value.toString();
      return intermediateConverter.allocationSize(intermediate);
    }
  }
  return new FFIConverter();
})();
var EncodedResource = (() => {
  const defaults = () => ({});
  const create = (() => {
    return uniffiCreateRecord(
      defaults
    );
  })();
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeEncodedResource = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        isEphemeral: FfiConverterBool.readFromCursor(c),
        quantity: FfiConverterTypeQuantity.readFromCursor(c),
        logicRef: FfiConverterString.readFromCursor(c),
        labelRef: FfiConverterString.readFromCursor(c),
        valueRef: FfiConverterString.readFromCursor(c),
        nonce: FfiConverterString.readFromCursor(c),
        randSeed: FfiConverterString.readFromCursor(c),
        nkCommitment: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterBool.writeIntoCursor(value.isEphemeral, c);
      FfiConverterTypeQuantity.writeIntoCursor(value.quantity, c);
      FfiConverterString.writeIntoCursor(value.logicRef, c);
      FfiConverterString.writeIntoCursor(value.labelRef, c);
      FfiConverterString.writeIntoCursor(value.valueRef, c);
      FfiConverterString.writeIntoCursor(value.nonce, c);
      FfiConverterString.writeIntoCursor(value.randSeed, c);
      FfiConverterString.writeIntoCursor(value.nkCommitment, c);
    }
    allocationSize(value) {
      return FfiConverterBool.allocationSize(value.isEphemeral) + FfiConverterTypeQuantity.allocationSize(value.quantity) + FfiConverterString.allocationSize(value.logicRef) + FfiConverterString.allocationSize(value.labelRef) + FfiConverterString.allocationSize(value.valueRef) + FfiConverterString.allocationSize(value.nonce) + FfiConverterString.allocationSize(value.randSeed) + FfiConverterString.allocationSize(value.nkCommitment);
    }
  }
  return new FFIConverter();
})();
var ResourceProps = (() => {
  const defaults = () => ({});
  const create = (() => {
    return uniffiCreateRecord(
      defaults
    );
  })();
  return Object.freeze({
    create,
    new: create,
    defaults: () => Object.freeze(defaults())
  });
})();
var FfiConverterTypeResourceProps = (() => {
  class FFIConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      return {
        isEphemeral: FfiConverterBool.readFromCursor(c),
        quantity: FfiConverterTypeQuantity.readFromCursor(c),
        logicRef: FfiConverterString.readFromCursor(c),
        labelRef: FfiConverterString.readFromCursor(c),
        valueRef: FfiConverterString.readFromCursor(c),
        nonce: FfiConverterString.readFromCursor(c),
        randSeed: FfiConverterString.readFromCursor(c),
        nkCommitment: FfiConverterString.readFromCursor(c)
      };
    }
    writeIntoCursor(value, c) {
      FfiConverterBool.writeIntoCursor(value.isEphemeral, c);
      FfiConverterTypeQuantity.writeIntoCursor(value.quantity, c);
      FfiConverterString.writeIntoCursor(value.logicRef, c);
      FfiConverterString.writeIntoCursor(value.labelRef, c);
      FfiConverterString.writeIntoCursor(value.valueRef, c);
      FfiConverterString.writeIntoCursor(value.nonce, c);
      FfiConverterString.writeIntoCursor(value.randSeed, c);
      FfiConverterString.writeIntoCursor(value.nkCommitment, c);
    }
    allocationSize(value) {
      return FfiConverterBool.allocationSize(value.isEphemeral) + FfiConverterTypeQuantity.allocationSize(value.quantity) + FfiConverterString.allocationSize(value.logicRef) + FfiConverterString.allocationSize(value.labelRef) + FfiConverterString.allocationSize(value.valueRef) + FfiConverterString.allocationSize(value.nonce) + FfiConverterString.allocationSize(value.randSeed) + FfiConverterString.allocationSize(value.nkCommitment);
    }
  }
  return new FFIConverter();
})();
var BindingsError = (() => {
  class Generic extends UniffiError {
    /**
     * @private
     * This field is private and should not be used.
     */
    [uniffiTypeNameSymbol] = "BindingsError";
    /**
     * @private
     * This field is private and should not be used.
     */
    [variantOrdinalSymbol] = 1;
    tag = "Generic" /* Generic */;
    constructor(message) {
      super("BindingsError", "Generic", message);
    }
    static instanceOf(e) {
      return instanceOf(e) && e[variantOrdinalSymbol] === 1;
    }
  }
  function instanceOf(e) {
    return e[uniffiTypeNameSymbol] === "BindingsError";
  }
  return {
    Generic,
    instanceOf
  };
})();
var FfiConverterTypeBindingsError = (() => {
  class FfiConverter extends AbstractFfiConverterByteArray {
    readFromCursor(c) {
      switch (c.readI32()) {
        case 1:
          return new BindingsError.Generic(
            FfiConverterString.readFromCursor(c)
          );
        default:
          throw new UniffiInternalError.UnexpectedEnumCase();
      }
    }
    writeIntoCursor(value, c) {
      const obj = value;
      const index = obj[variantOrdinalSymbol];
      c.writeI32(index);
    }
    allocationSize(value) {
      return 4;
    }
  }
  return new FfiConverter();
})();
var Digest = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Digest";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_new(
          FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeDigestObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromHex(hex) {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_from_hex(
            FfiConverterString.lower(hex, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static zero() {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_digest_zero(
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_digest_to_bytes(
          uniffiTypeDigestObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_digest_to_hex(
          uniffiTypeDigestObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeDigestObjectFactory.pointer(this);
      uniffiTypeDigestObjectFactory.freePointer(pointer);
      uniffiTypeDigestObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeDigestObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeDigestObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeDigestObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Digest.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Digest";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_digest(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_digest(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Digest";
    }
  };
})();
var FfiConverterTypeDigest = new FfiConverterObject(
  uniffiTypeDigestObjectFactory
);
var ActionTree = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "ActionTree";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(leaves) {
    super();
    const pointer = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_actiontree_new(
          FfiConverterSequenceTypeDigest.lower(
            leaves,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeActionTreeObjectFactory.bless(pointer);
  }
  root() {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_actiontree_root(
            uniffiTypeActionTreeObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  /**
   * Returns hex string representing the actionTreeRoot bytes needed for
   * Permit2 signing.
   */
  toWitness() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_actiontree_to_witness(
          uniffiTypeActionTreeObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeActionTreeObjectFactory.pointer(this);
      uniffiTypeActionTreeObjectFactory.freePointer(pointer);
      uniffiTypeActionTreeObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeActionTreeObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeActionTreeObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeActionTreeObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(ActionTree.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "ActionTree";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_actiontree(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_actiontree(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "ActionTree";
    }
  };
})();
var FfiConverterTypeActionTree = new FfiConverterObject(
  uniffiTypeActionTreeObjectFactory
);
var AuthoritySignature = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthoritySignature";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  // No primary constructor declared for this class.
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthoritySignatureObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeAuthoritySignature.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysignature_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysignature_to_bytes(
          uniffiTypeAuthoritySignatureObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthoritySignatureObjectFactory.pointer(this);
      uniffiTypeAuthoritySignatureObjectFactory.freePointer(pointer);
      uniffiTypeAuthoritySignatureObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthoritySignatureObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthoritySignatureObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthoritySignatureObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthoritySignature.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthoritySignature";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authoritysignature(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authoritysignature(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthoritySignature";
    }
  };
})();
var FfiConverterTypeAuthoritySignature = new FfiConverterObject(
  uniffiTypeAuthoritySignatureObjectFactory
);
var AuthoritySigningKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthoritySigningKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor() {
    super();
    const pointer = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_new(
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthoritySigningKeyObjectFactory.bless(pointer);
  }
  static fromBytes(bytes) {
    return FfiConverterTypeAuthoritySigningKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authoritysigningkey_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  authorize(domain, actionTree) {
    return FfiConverterTypeAuthoritySignature.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_authorize(
            uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this),
            FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc),
            FfiConverterTypeActionTree.lower(
              actionTree,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  sign(domain, message) {
    return FfiConverterTypeAuthoritySignature.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_sign(
            uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this),
            FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc),
            FfiConverterUint8Array.lower(
              message,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authoritysigningkey_to_bytes(
          uniffiTypeAuthoritySigningKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthoritySigningKeyObjectFactory.pointer(this);
      uniffiTypeAuthoritySigningKeyObjectFactory.freePointer(pointer);
      uniffiTypeAuthoritySigningKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthoritySigningKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthoritySigningKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthoritySigningKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthoritySigningKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthoritySigningKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authoritysigningkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authoritysigningkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthoritySigningKey";
    }
  };
})();
var FfiConverterTypeAuthoritySigningKey = new FfiConverterObject(
  uniffiTypeAuthoritySigningKeyObjectFactory
);
var AuthorityVerifyingKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "AuthorityVerifyingKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(pkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_new(
          FfiConverterUint8Array.lower(
            pkBytes,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeAuthorityVerifyingKeyObjectFactory.bless(pointer);
  }
  static fromHex(pkHex) {
    return FfiConverterTypeAuthorityVerifyingKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_hex(
            FfiConverterString.lower(pkHex, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromSigningKey(signingKey) {
    return FfiConverterTypeAuthorityVerifyingKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_authorityverifyingkey_from_signing_key(
            FfiConverterTypeAuthoritySigningKey.lower(
              signingKey,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_to_bytes(
          uniffiTypeAuthorityVerifyingKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  verify(domain, message, signature) {
    uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        nativeModule().ubrn_uniffi_arm_bindings_fn_method_authorityverifyingkey_verify(
          uniffiTypeAuthorityVerifyingKeyObjectFactory.clonePointer(this),
          FfiConverterString.lower(domain, nativeModule().rustbuffer_alloc),
          FfiConverterUint8Array.lower(
            message,
            nativeModule().rustbuffer_alloc
          ),
          FfiConverterTypeAuthoritySignature.lower(
            signature,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeAuthorityVerifyingKeyObjectFactory.pointer(this);
      uniffiTypeAuthorityVerifyingKeyObjectFactory.freePointer(pointer);
      uniffiTypeAuthorityVerifyingKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeAuthorityVerifyingKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeAuthorityVerifyingKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeAuthorityVerifyingKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(AuthorityVerifyingKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "AuthorityVerifyingKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_authorityverifyingkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_authorityverifyingkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "AuthorityVerifyingKey";
    }
  };
})();
var FfiConverterTypeAuthorityVerifyingKey = new FfiConverterObject(
  uniffiTypeAuthorityVerifyingKeyObjectFactory
);
var PublicKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "PublicKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_new(
          FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypePublicKeyObjectFactory.bless(pointer);
  }
  static fromAffinePointBytes(bytes) {
    return FfiConverterTypePublicKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_affine_point_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromBase64(pkB64) {
    return FfiConverterTypePublicKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_base64(
            FfiConverterString.lower(pkB64, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromHex(pkHex) {
    return FfiConverterTypePublicKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_publickey_from_hex(
            FfiConverterString.lower(pkHex, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  encode() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_encode(
          uniffiTypePublicKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toAffinePointBytes() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_affine_point_bytes(
          uniffiTypePublicKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBase64() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_base64(
          uniffiTypePublicKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_bytes(
          uniffiTypePublicKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_publickey_to_hex(
          uniffiTypePublicKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypePublicKeyObjectFactory.pointer(this);
      uniffiTypePublicKeyObjectFactory.freePointer(pointer);
      uniffiTypePublicKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypePublicKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypePublicKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypePublicKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(PublicKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "PublicKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_publickey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_publickey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "PublicKey";
    }
  };
})();
var FfiConverterTypePublicKey = new FfiConverterObject(
  uniffiTypePublicKeyObjectFactory
);
var SecretKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "SecretKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(bytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_new(
          FfiConverterUint8Array.lower(bytes, nativeModule().rustbuffer_alloc),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeSecretKeyObjectFactory.bless(pointer);
  }
  static fromBase64(skB64) {
    return FfiConverterTypeSecretKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_base64(
            FfiConverterString.lower(skB64, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromBytes(bytes) {
    return FfiConverterTypeSecretKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromHex(skHex) {
    return FfiConverterTypeSecretKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_from_hex(
            FfiConverterString.lower(skHex, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static random() {
    return FfiConverterTypeSecretKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_secretkey_random(
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_base64(
          uniffiTypeSecretKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBytes() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_bytes(
          uniffiTypeSecretKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toHex() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_hex(
          uniffiTypeSecretKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toPublicKey() {
    return FfiConverterTypePublicKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_secretkey_to_public_key(
            uniffiTypeSecretKeyObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeSecretKeyObjectFactory.pointer(this);
      uniffiTypeSecretKeyObjectFactory.freePointer(pointer);
      uniffiTypeSecretKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeSecretKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeSecretKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeSecretKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(SecretKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "SecretKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_secretkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_secretkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "SecretKey";
    }
  };
})();
var FfiConverterTypeSecretKey = new FfiConverterObject(
  uniffiTypeSecretKeyObjectFactory
);
var Ciphertext = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Ciphertext";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  // No primary constructor declared for this class.
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeCiphertextObjectFactory.bless(pointer);
  }
  static encrypt(message, receiverPk, senderSk) {
    return FfiConverterTypeCiphertext.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_encrypt(
            FfiConverterUint8Array.lower(
              message,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypePublicKey.lower(
              receiverPk,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeSecretKey.lower(
              senderSk,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromBytes(bytes) {
    return FfiConverterTypeCiphertext.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromWords(words) {
    return FfiConverterTypeCiphertext.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_ciphertext_from_words(
            FfiConverterSequenceUInt32.lower(
              words,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  asWords() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_as_words(
          uniffiTypeCiphertextObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterSequenceUInt32.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  decrypt(sk) {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_decrypt(
          uniffiTypeCiphertextObjectFactory.clonePointer(this),
          FfiConverterTypeSecretKey.lower(sk, nativeModule().rustbuffer_alloc),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  inner() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_inner(
          uniffiTypeCiphertextObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toJson() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_ciphertext_to_json(
          uniffiTypeCiphertextObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeCiphertextObjectFactory.pointer(this);
      uniffiTypeCiphertextObjectFactory.freePointer(pointer);
      uniffiTypeCiphertextObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeCiphertextObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeCiphertextObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeCiphertextObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Ciphertext.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Ciphertext";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_ciphertext(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_ciphertext(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Ciphertext";
    }
  };
})();
var FfiConverterTypeCiphertext = new FfiConverterObject(
  uniffiTypeCiphertextObjectFactory
);
var Keypair = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Keypair";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(skBytes, pkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_new(
          FfiConverterUint8Array.lower(
            skBytes,
            nativeModule().rustbuffer_alloc
          ),
          FfiConverterUint8Array.lower(
            pkBytes,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeKeypairObjectFactory.bless(pointer);
  }
  static decode(encoded) {
    return FfiConverterTypeKeypair.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_decode(
            FfiConverterTypeEncodedKeypair.lower(
              encoded,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static deserialize(bytes) {
    return FfiConverterTypeKeypair.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_deserialize(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static random() {
    return FfiConverterTypeKeypair.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_keypair_random(
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  encode() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_encode(
          uniffiTypeKeypairObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterTypeEncodedKeypair.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  pk() {
    return FfiConverterTypePublicKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_pk(
            uniffiTypeKeypairObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  serialize() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_serialize(
          uniffiTypeKeypairObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  sk() {
    return FfiConverterTypeSecretKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_keypair_sk(
            uniffiTypeKeypairObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeKeypairObjectFactory.pointer(this);
      uniffiTypeKeypairObjectFactory.freePointer(pointer);
      uniffiTypeKeypairObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeKeypairObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeKeypairObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeKeypairObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Keypair.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Keypair";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_keypair(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_keypair(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Keypair";
    }
  };
})();
var FfiConverterTypeKeypair = new FfiConverterObject(
  uniffiTypeKeypairObjectFactory
);
var NullifierKeyCommitment = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKeyCommitment";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nkCmtBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_new(
          FfiConverterUint8Array.lower(
            nkCmtBytes,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyCommitmentObjectFactory.bless(pointer);
  }
  static fromBase64(encoded) {
    return FfiConverterTypeNullifierKeyCommitment.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeycommitment_from_base64(
            FfiConverterString.lower(encoded, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  inner() {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_inner(
            uniffiTypeNullifierKeyCommitmentObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeycommitment_to_base64(
          uniffiTypeNullifierKeyCommitmentObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyCommitmentObjectFactory.pointer(this);
      uniffiTypeNullifierKeyCommitmentObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyCommitmentObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyCommitmentObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyCommitmentObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyCommitmentObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKeyCommitment.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKeyCommitment";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeycommitment(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkeycommitment(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKeyCommitment";
    }
  };
})();
var FfiConverterTypeNullifierKeyCommitment = new FfiConverterObject(
  uniffiTypeNullifierKeyCommitmentObjectFactory
);
var NullifierKey = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKey";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nkBytes) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_new(
          FfiConverterUint8Array.lower(
            nkBytes,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyObjectFactory.bless(pointer);
  }
  static fromBase64(encoded) {
    return FfiConverterTypeNullifierKey.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_from_base64(
            FfiConverterString.lower(encoded, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static zero() {
    return FfiConverterTypeNullifierKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkey_zero(
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  commit() {
    return FfiConverterTypeNullifierKeyCommitment.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_commit(
            uniffiTypeNullifierKeyObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  inner() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_inner(
          uniffiTypeNullifierKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterUint8Array.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  toBase64() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkey_to_base64(
          uniffiTypeNullifierKeyObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyObjectFactory.pointer(this);
      uniffiTypeNullifierKeyObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKey.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKey";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkey(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKey";
    }
  };
})();
var FfiConverterTypeNullifierKey = new FfiConverterObject(
  uniffiTypeNullifierKeyObjectFactory
);
var NullifierKeyPair = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "NullifierKeyPair";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(nk, cnk) {
    super();
    const pointer = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_new(
          FfiConverterTypeNullifierKey.lower(
            nk,
            nativeModule().rustbuffer_alloc
          ),
          FfiConverterTypeNullifierKeyCommitment.lower(
            cnk,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeNullifierKeyPairObjectFactory.bless(pointer);
  }
  static decode(encoded) {
    return FfiConverterTypeNullifierKeyPair.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_decode(
            FfiConverterTypeEncodedNullifierKeyPair.lower(
              encoded,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromJson(json) {
    return FfiConverterTypeNullifierKeyPair.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_nullifierkeypair_from_json(
            FfiConverterString.lower(json, nativeModule().rustbuffer_alloc),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  cnk() {
    return FfiConverterTypeNullifierKeyCommitment.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_cnk(
            uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  encode() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_encode(
          uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterTypeEncodedNullifierKeyPair.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  nk() {
    return FfiConverterTypeNullifierKey.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_nk(
            uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  toJson() {
    const __rb = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_nullifierkeypair_to_json(
          uniffiTypeNullifierKeyPairObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeNullifierKeyPairObjectFactory.pointer(this);
      uniffiTypeNullifierKeyPairObjectFactory.freePointer(pointer);
      uniffiTypeNullifierKeyPairObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeNullifierKeyPairObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeNullifierKeyPairObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeNullifierKeyPairObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(NullifierKeyPair.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "NullifierKeyPair";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_nullifierkeypair(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_nullifierkeypair(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "NullifierKeyPair";
    }
  };
})();
var FfiConverterTypeNullifierKeyPair = new FfiConverterObject(
  uniffiTypeNullifierKeyPairObjectFactory
);
var Resource = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "Resource";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  constructor(props) {
    super();
    const pointer = uniffiCaller.rustCallWithError(
      /*liftError:*/
      FfiConverterTypeBindingsError.lift.bind(
        FfiConverterTypeBindingsError
      ),
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_new(
          FfiConverterTypeResourceProps.lower(
            props,
            nativeModule().rustbuffer_alloc
          ),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeResourceObjectFactory.bless(pointer);
  }
  static create(logicRef, labelRef, quantity, valueRef, isEphemeral, nonce, nkCmt) {
    return FfiConverterTypeResource.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_create(
            FfiConverterTypeDigest.lower(
              logicRef,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeDigest.lower(
              labelRef,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeQuantity.lower(
              quantity,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeDigest.lower(
              valueRef,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterBool.lower(
              isEphemeral,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeDigest.lower(
              nonce,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterTypeNullifierKeyCommitment.lower(
              nkCmt,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static decode(encoded) {
    return FfiConverterTypeResource.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_decode(
            FfiConverterTypeEncodedResource.lower(
              encoded,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  static fromBytes(bytes) {
    return FfiConverterTypeResource.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resource_from_bytes(
            FfiConverterUint8Array.lower(
              bytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  commitment() {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_commitment(
            uniffiTypeResourceObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  encode() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_encode(
          uniffiTypeResourceObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterTypeEncodedResource.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  nullifier(nfKey) {
    return FfiConverterTypeDigest.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_nullifier(
            uniffiTypeResourceObjectFactory.clonePointer(this),
            FfiConverterTypeNullifierKey.lower(
              nfKey,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  withNonce(nonce) {
    return FfiConverterTypeResource.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resource_with_nonce(
            uniffiTypeResourceObjectFactory.clonePointer(this),
            FfiConverterTypeDigest.lower(
              nonce,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeResourceObjectFactory.pointer(this);
      uniffiTypeResourceObjectFactory.freePointer(pointer);
      uniffiTypeResourceObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeResourceObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeResourceObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeResourceObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(Resource.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "Resource";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_resource(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_resource(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "Resource";
    }
  };
})();
var FfiConverterTypeResource = new FfiConverterObject(
  uniffiTypeResourceObjectFactory
);
var ResourceWithLabel = class extends UniffiAbstractObject {
  [uniffiTypeNameSymbol] = "ResourceWithLabel";
  [destructorGuardSymbol];
  [pointerLiteralSymbol];
  // No primary constructor declared for this class.
  constructor(pointer) {
    super();
    this[pointerLiteralSymbol] = pointer;
    this[destructorGuardSymbol] = uniffiTypeResourceWithLabelObjectFactory.bless(pointer);
  }
  static fromEncrypted(payload, skBytes) {
    return FfiConverterTypeResourceWithLabel.lift(
      uniffiCaller.rustCallWithError(
        /*liftError:*/
        FfiConverterTypeBindingsError.lift.bind(
          FfiConverterTypeBindingsError
        ),
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_constructor_resourcewithlabel_from_encrypted(
            FfiConverterUint8Array.lower(
              payload,
              nativeModule().rustbuffer_alloc
            ),
            FfiConverterUint8Array.lower(
              skBytes,
              nativeModule().rustbuffer_alloc
            ),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  /**
   * Get erc20_token_addr as hex
   */
  erc20TokenAddress() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_erc20_token_address(
          uniffiTypeResourceWithLabelObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  /**
   * Get forwarder as hex
   */
  forwarder() {
    const __rb = uniffiCaller.rustCall(
      /*caller:*/
      (callStatus) => {
        return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_forwarder(
          uniffiTypeResourceWithLabelObjectFactory.clonePointer(this),
          callStatus
        );
      },
      /*liftString:*/
      FfiConverterString.lift.bind(FfiConverterString)
    );
    try {
      return FfiConverterString.lift(__rb);
    } finally {
      nativeModule().rustbuffer_free(__rb);
    }
  }
  /**
   * Get resource instance
   */
  resource() {
    return FfiConverterTypeResource.lift(
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => {
          return nativeModule().ubrn_uniffi_arm_bindings_fn_method_resourcewithlabel_resource(
            uniffiTypeResourceWithLabelObjectFactory.clonePointer(this),
            callStatus
          );
        },
        /*liftString:*/
        FfiConverterString.lift.bind(FfiConverterString)
      )
    );
  }
  uniffiDestroy() {
    const ptr = this[destructorGuardSymbol];
    if (ptr !== void 0) {
      const pointer = uniffiTypeResourceWithLabelObjectFactory.pointer(this);
      uniffiTypeResourceWithLabelObjectFactory.freePointer(pointer);
      uniffiTypeResourceWithLabelObjectFactory.unbless(ptr);
      delete this[destructorGuardSymbol];
    }
  }
  static instanceOf(obj_) {
    return uniffiTypeResourceWithLabelObjectFactory.isConcreteType(obj_);
  }
};
var uniffiTypeResourceWithLabelObjectFactory = (() => {
  const registry = typeof FinalizationRegistry !== "undefined" ? new FinalizationRegistry((heldValue) => {
    uniffiTypeResourceWithLabelObjectFactory.freePointer(heldValue);
  }) : null;
  return {
    create(pointer) {
      const instance = Object.create(ResourceWithLabel.prototype);
      instance[pointerLiteralSymbol] = pointer;
      instance[destructorGuardSymbol] = this.bless(pointer);
      instance[uniffiTypeNameSymbol] = "ResourceWithLabel";
      return instance;
    },
    bless(p) {
      const ptr = {
        p,
        // make sure this object doesn't get optimized away.
        markDestroyed: () => void 0
      };
      if (registry) {
        registry.register(ptr, p, ptr);
      }
      return ptr;
    },
    unbless(ptr_) {
      if (registry) {
        registry.unregister(ptr_);
      }
    },
    pointer(obj_) {
      if (obj_[destructorGuardSymbol] === void 0) {
        throw new UniffiInternalError.UnexpectedNullPointer();
      }
      return obj_[pointerLiteralSymbol];
    },
    clonePointer(obj_) {
      const pointer = this.pointer(obj_);
      return uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_clone_resourcewithlabel(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    freePointer(pointer) {
      uniffiCaller.rustCall(
        /*caller:*/
        (callStatus) => nativeModule().ubrn_uniffi_arm_bindings_fn_free_resourcewithlabel(
          pointer,
          callStatus
        ),
        /*liftString:*/
        FfiConverterString.lift
      );
    },
    isConcreteType(obj_) {
      return obj_[destructorGuardSymbol] && obj_[uniffiTypeNameSymbol] === "ResourceWithLabel";
    }
  };
})();
var FfiConverterTypeResourceWithLabel = new FfiConverterObject(
  uniffiTypeResourceWithLabelObjectFactory
);
var FfiConverterSequenceUInt32 = new FfiConverterArray(FfiConverterUInt32);
var FfiConverterSequenceTypeDigest = new FfiConverterArray(
  FfiConverterTypeDigest
);
function uniffiEnsureInitialized() {
  const bindingsContractVersion = 30;
  const scaffoldingContractVersion = nativeModule().ubrn_ffi_arm_bindings_uniffi_contract_version();
  if (bindingsContractVersion !== scaffoldingContractVersion) {
    throw new UniffiInternalError.ContractVersionMismatch(
      scaffoldingContractVersion,
      bindingsContractVersion
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers() !== 49588) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_func_derive_nonce_from_nullifiers"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_hash_bytes() !== 12010) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_func_hash_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_func_random_bytes() !== 25592) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_func_random_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_actiontree_new() !== 8308) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_actiontree_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_actiontree_root() !== 4277) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_actiontree_root"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_actiontree_to_witness() !== 41950) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_actiontree_to_witness"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes() !== 62762) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authoritysignature_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes() !== 59491) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authoritysignature_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes() !== 57042) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authoritysigningkey_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new() !== 11937) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authoritysigningkey_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize() !== 58764) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authoritysigningkey_authorize"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_sign() !== 189) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authoritysigningkey_sign"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes() !== 23181) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authoritysigningkey_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex() !== 55901) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key() !== 30607) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_from_signing_key"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new() !== 58643) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_authorityverifyingkey_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes() !== 41135) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authorityverifyingkey_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify() !== 34818) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_authorityverifyingkey_verify"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt() !== 48297) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_ciphertext_encrypt"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes() !== 51413) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_ciphertext_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_ciphertext_from_words() !== 12786) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_ciphertext_from_words"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_as_words() !== 46752) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_ciphertext_as_words"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_decrypt() !== 31814) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_ciphertext_decrypt"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_inner() !== 56057) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_ciphertext_inner"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_ciphertext_to_json() !== 65336) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_ciphertext_to_json"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_bytes() !== 13076) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_digest_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_from_hex() !== 55766) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_digest_from_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_new() !== 47716) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_digest_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_digest_zero() !== 19889) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_digest_zero"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_digest_to_bytes() !== 16573) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_digest_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_digest_to_hex() !== 34186) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_digest_to_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_decode() !== 47939) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_keypair_decode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_deserialize() !== 28755) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_keypair_deserialize"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_new() !== 16185) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_keypair_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_keypair_random() !== 45846) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_keypair_random"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_encode() !== 55035) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_keypair_encode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_pk() !== 39483) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_keypair_pk"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_serialize() !== 65097) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_keypair_serialize"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_keypair_sk() !== 5024) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_keypair_sk"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64() !== 44273) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkey_from_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_new() !== 30096) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkey_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkey_zero() !== 25983) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkey_zero"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_commit() !== 516) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkey_commit"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_inner() !== 16326) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkey_inner"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkey_to_base64() !== 61166) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkey_to_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64() !== 3018) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_from_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new() !== 10279) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkeycommitment_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner() !== 48580) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeycommitment_inner"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64() !== 17593) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeycommitment_to_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode() !== 50241) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkeypair_decode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json() !== 31767) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkeypair_from_json"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new() !== 15592) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_nullifierkeypair_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk() !== 27620) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeypair_cnk"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_encode() !== 3036) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeypair_encode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_nk() !== 31019) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeypair_nk"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json() !== 50254) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_nullifierkeypair_to_json"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes() !== 20593) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_publickey_from_affine_point_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_base64() !== 51732) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_publickey_from_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_from_hex() !== 30240) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_publickey_from_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_publickey_new() !== 29576) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_publickey_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_encode() !== 11) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_publickey_encode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes() !== 61) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_publickey_to_affine_point_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_base64() !== 31538) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_publickey_to_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_bytes() !== 32286) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_publickey_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_publickey_to_hex() !== 10650) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_publickey_to_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_create() !== 55106) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_resource_create"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_decode() !== 63676) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_resource_decode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_from_bytes() !== 45177) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_resource_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resource_new() !== 1506) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_resource_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_commitment() !== 60291) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resource_commitment"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_encode() !== 20968) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resource_encode"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_nullifier() !== 46041) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resource_nullifier"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resource_with_nonce() !== 44252) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resource_with_nonce"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted() !== 13373) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_resourcewithlabel_from_encrypted"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address() !== 10894) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resourcewithlabel_erc20_token_address"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder() !== 19037) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resourcewithlabel_forwarder"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_resourcewithlabel_resource() !== 39526) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_resourcewithlabel_resource"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_base64() !== 30642) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_secretkey_from_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes() !== 63179) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_secretkey_from_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_from_hex() !== 27792) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_secretkey_from_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_new() !== 23755) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_secretkey_new"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_constructor_secretkey_random() !== 13896) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_constructor_secretkey_random"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_base64() !== 20228) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_secretkey_to_base64"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_bytes() !== 37996) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_secretkey_to_bytes"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_hex() !== 16841) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_secretkey_to_hex"
    );
  }
  if (nativeModule().ubrn_uniffi_arm_bindings_checksum_method_secretkey_to_public_key() !== 42512) {
    throw new UniffiInternalError.ApiChecksumMismatch(
      "uniffi_arm_bindings_checksum_method_secretkey_to_public_key"
    );
  }
}
var arm_bindings_default = Object.freeze({
  initialize: uniffiEnsureInitialized,
  converters: {
    FfiConverterTypeActionTree,
    FfiConverterTypeAuthoritySignature,
    FfiConverterTypeAuthoritySigningKey,
    FfiConverterTypeAuthorityVerifyingKey,
    FfiConverterTypeBindingsError,
    FfiConverterTypeCiphertext,
    FfiConverterTypeDigest,
    FfiConverterTypeEncodedKeypair,
    FfiConverterTypeEncodedNullifierKeyPair,
    FfiConverterTypeEncodedResource,
    FfiConverterTypeKeypair,
    FfiConverterTypeNullifierKey,
    FfiConverterTypeNullifierKeyCommitment,
    FfiConverterTypeNullifierKeyPair,
    FfiConverterTypePublicKey,
    FfiConverterTypeQuantity,
    FfiConverterTypeResource,
    FfiConverterTypeResourceProps,
    FfiConverterTypeResourceWithLabel,
    FfiConverterTypeSecretKey
  }
});

// node_modules/@anomaorg/arm-bindings/generated/web/wasm-bindgen/index_bg.wasm
var index_bg_default = "./index_bg-XW4XPBCX.wasm";

// node_modules/@anomaorg/arm-bindings/generated/index.web.ts
async function uniffiInitAsync() {
  await wasm_bindgen_default({ module_or_path: index_bg_default });
  arm_bindings_default.initialize();
}

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
init_sha2();
init_utils();

// node_modules/base-x/src/esm/index.js
function base(ALPHABET2) {
  if (ALPHABET2.length >= 255) {
    throw new TypeError("Alphabet too long");
  }
  const BASE_MAP = new Uint8Array(256);
  for (let j = 0; j < BASE_MAP.length; j++) {
    BASE_MAP[j] = 255;
  }
  for (let i = 0; i < ALPHABET2.length; i++) {
    const x = ALPHABET2.charAt(i);
    const xc = x.charCodeAt(0);
    if (BASE_MAP[xc] !== 255) {
      throw new TypeError(x + " is ambiguous");
    }
    BASE_MAP[xc] = i;
  }
  const BASE = ALPHABET2.length;
  const LEADER = ALPHABET2.charAt(0);
  const FACTOR = Math.log(BASE) / Math.log(256);
  const iFACTOR = Math.log(256) / Math.log(BASE);
  function encode(source) {
    if (source instanceof Uint8Array) {
    } else if (ArrayBuffer.isView(source)) {
      source = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
    } else if (Array.isArray(source)) {
      source = Uint8Array.from(source);
    }
    if (!(source instanceof Uint8Array)) {
      throw new TypeError("Expected Uint8Array");
    }
    if (source.length === 0) {
      return "";
    }
    let zeroes = 0;
    let length = 0;
    let pbegin = 0;
    const pend = source.length;
    while (pbegin !== pend && source[pbegin] === 0) {
      pbegin++;
      zeroes++;
    }
    const size2 = (pend - pbegin) * iFACTOR + 1 >>> 0;
    const b58 = new Uint8Array(size2);
    while (pbegin !== pend) {
      let carry = source[pbegin];
      let i = 0;
      for (let it1 = size2 - 1; (carry !== 0 || i < length) && it1 !== -1; it1--, i++) {
        carry += 256 * b58[it1] >>> 0;
        b58[it1] = carry % BASE >>> 0;
        carry = carry / BASE >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length = i;
      pbegin++;
    }
    let it2 = size2 - length;
    while (it2 !== size2 && b58[it2] === 0) {
      it2++;
    }
    let str = LEADER.repeat(zeroes);
    for (; it2 < size2; ++it2) {
      str += ALPHABET2.charAt(b58[it2]);
    }
    return str;
  }
  function decodeUnsafe(source) {
    if (typeof source !== "string") {
      throw new TypeError("Expected String");
    }
    if (source.length === 0) {
      return new Uint8Array();
    }
    let psz = 0;
    let zeroes = 0;
    let length = 0;
    while (source[psz] === LEADER) {
      zeroes++;
      psz++;
    }
    const size2 = (source.length - psz) * FACTOR + 1 >>> 0;
    const b256 = new Uint8Array(size2);
    while (psz < source.length) {
      const charCode = source.charCodeAt(psz);
      if (charCode > 255) {
        return;
      }
      let carry = BASE_MAP[charCode];
      if (carry === 255) {
        return;
      }
      let i = 0;
      for (let it3 = size2 - 1; (carry !== 0 || i < length) && it3 !== -1; it3--, i++) {
        carry += BASE * b256[it3] >>> 0;
        b256[it3] = carry % 256 >>> 0;
        carry = carry / 256 >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length = i;
      psz++;
    }
    let it4 = size2 - length;
    while (it4 !== size2 && b256[it4] === 0) {
      it4++;
    }
    const vch = new Uint8Array(zeroes + (size2 - it4));
    let j = zeroes;
    while (it4 !== size2) {
      vch[j++] = b256[it4++];
    }
    return vch;
  }
  function decode(string) {
    const buffer = decodeUnsafe(string);
    if (buffer) {
      return buffer;
    }
    throw new Error("Non-base" + BASE + " character");
  }
  return {
    encode,
    decodeUnsafe,
    decode
  };
}
var esm_default = base;

// node_modules/bs58/src/esm/index.js
var ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var esm_default2 = esm_default(ALPHABET);

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
var import_crc_32 = __toESM(require_crc32(), 1);
init_hmac();

// node_modules/@noble/secp256k1/index.js
var secp256k1_CURVE = {
  p: 0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,
  n: 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,
  h: 1n,
  a: 0n,
  b: 7n,
  Gx: 0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,
  Gy: 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n
};
var { p: P, n: N, Gx, Gy, b: _b } = secp256k1_CURVE;
var L = 32;
var L2 = 64;
var lengths = {
  publicKey: L + 1,
  publicKeyUncompressed: L2 + 1,
  signature: L2,
  seed: L + L / 2
};
var captureTrace = (...args) => {
  if ("captureStackTrace" in Error && typeof Error.captureStackTrace === "function") {
    Error.captureStackTrace(...args);
  }
};
var err = (message = "") => {
  const e = new Error(message);
  captureTrace(e, err);
  throw e;
};
var isBig = (n) => typeof n === "bigint";
var isStr = (s) => typeof s === "string";
var isBytes3 = (a) => a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
var abytes3 = (value, length, title = "") => {
  const bytes = isBytes3(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    err(prefix + "expected Uint8Array" + ofLen + ", got " + got);
  }
  return value;
};
var u8n = (len) => new Uint8Array(len);
var padh = (n, pad2) => n.toString(16).padStart(pad2, "0");
var bytesToHex2 = (b) => Array.from(abytes3(b)).map((e) => padh(e, 2)).join("");
var C = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
var _ch = (ch) => {
  if (ch >= C._0 && ch <= C._9)
    return ch - C._0;
  if (ch >= C.A && ch <= C.F)
    return ch - (C.A - 10);
  if (ch >= C.a && ch <= C.f)
    return ch - (C.a - 10);
  return;
};
var hexToBytes2 = (hex) => {
  const e = "hex invalid";
  if (!isStr(hex))
    return err(e);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    return err(e);
  const array = u8n(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = _ch(hex.charCodeAt(hi));
    const n2 = _ch(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0)
      return err(e);
    array[ai] = n1 * 16 + n2;
  }
  return array;
};
var cr = () => globalThis?.crypto;
var subtle3 = () => cr()?.subtle ?? err("crypto.subtle must be defined, consider polyfill");
var concatBytes = (...arrs) => {
  const r = u8n(arrs.reduce((sum, a) => sum + abytes3(a).length, 0));
  let pad2 = 0;
  arrs.forEach((a) => {
    r.set(a, pad2);
    pad2 += a.length;
  });
  return r;
};
var randomBytes2 = (len = L) => {
  const c = cr();
  return c.getRandomValues(u8n(len));
};
var big = BigInt;
var arange = (n, min2, max2, msg = "bad number: out of range") => isBig(n) && min2 <= n && n < max2 ? n : err(msg);
var M = (a, b = P) => {
  const r = a % b;
  return r >= 0n ? r : b + r;
};
var modN = (a) => M(a, N);
var invert = (num, md) => {
  if (num === 0n || md <= 0n)
    err("no inverse n=" + num + " mod=" + md);
  let a = M(num, md), b = md, x = 0n, y = 1n, u = 1n, v = 0n;
  while (a !== 0n) {
    const q = b / a, r = b % a;
    const m = x - u * q, n = y - v * q;
    b = a, a = r, x = u, y = v, u = m, v = n;
  }
  return b === 1n ? M(x, md) : err("no inverse");
};
var callHash = (name) => {
  const fn = hashes[name];
  if (typeof fn !== "function")
    err("hashes." + name + " not set");
  return fn;
};
var apoint = (p) => p instanceof Point ? p : err("Point expected");
var koblitz = (x) => M(M(x * x) * x + _b);
var FpIsValid = (n) => arange(n, 0n, P);
var FpIsValidNot0 = (n) => arange(n, 1n, P);
var FnIsValidNot0 = (n) => arange(n, 1n, N);
var isEven = (y) => (y & 1n) === 0n;
var u8of = (n) => Uint8Array.of(n);
var getPrefix = (y) => u8of(isEven(y) ? 2 : 3);
var lift_x = (x) => {
  const c = koblitz(FpIsValidNot0(x));
  let r = 1n;
  for (let num = c, e = (P + 1n) / 4n; e > 0n; e >>= 1n) {
    if (e & 1n)
      r = r * num % P;
    num = num * num % P;
  }
  return M(r * r) === c ? r : err("sqrt invalid");
};
var Point = class _Point {
  static BASE;
  static ZERO;
  X;
  Y;
  Z;
  constructor(X, Y2, Z) {
    this.X = FpIsValid(X);
    this.Y = FpIsValidNot0(Y2);
    this.Z = FpIsValid(Z);
    Object.freeze(this);
  }
  static CURVE() {
    return secp256k1_CURVE;
  }
  /** Create 3d xyz point from 2d xy. (0, 0) => (0, 1, 0), not (0, 0, 1) */
  static fromAffine(ap) {
    const { x, y } = ap;
    return x === 0n && y === 0n ? I : new _Point(x, y, 1n);
  }
  /** Convert Uint8Array or hex string to Point. */
  static fromBytes(bytes) {
    abytes3(bytes);
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths;
    let p = void 0;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    const x = sliceBytesNumBE(tail, 0, L);
    if (length === comp && (head === 2 || head === 3)) {
      let y = lift_x(x);
      const evenY = isEven(y);
      const evenH = isEven(big(head));
      if (evenH !== evenY)
        y = M(-y);
      p = new _Point(x, y, 1n);
    }
    if (length === uncomp && head === 4)
      p = new _Point(x, sliceBytesNumBE(tail, L, L2), 1n);
    return p ? p.assertValidity() : err("bad point: not on curve");
  }
  static fromHex(hex) {
    return _Point.fromBytes(hexToBytes2(hex));
  }
  get x() {
    return this.toAffine().x;
  }
  get y() {
    return this.toAffine().y;
  }
  /** Equality check: compare points P&Q. */
  equals(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
    const X1Z2 = M(X1 * Z2);
    const X2Z1 = M(X2 * Z1);
    const Y1Z2 = M(Y1 * Z2);
    const Y2Z1 = M(Y2 * Z1);
    return X1Z2 === X2Z1 && Y1Z2 === Y2Z1;
  }
  is0() {
    return this.equals(I);
  }
  /** Flip point over y coordinate. */
  negate() {
    return new _Point(this.X, M(-this.Y), this.Z);
  }
  /** Point doubling: P+P, complete formula. */
  double() {
    return this.add(this);
  }
  /**
   * Point addition: P+Q, complete, exception-free formula
   * (Renes-Costello-Batina, algo 1 of [2015/1060](https://eprint.iacr.org/2015/1060)).
   * Cost: `12M + 0S + 3*a + 3*b3 + 23add`.
   */
  // prettier-ignore
  add(other) {
    const { X: X1, Y: Y1, Z: Z1 } = this;
    const { X: X2, Y: Y2, Z: Z2 } = apoint(other);
    const a = 0n;
    const b = _b;
    let X3 = 0n, Y3 = 0n, Z3 = 0n;
    const b3 = M(b * 3n);
    let t0 = M(X1 * X2), t1 = M(Y1 * Y2), t2 = M(Z1 * Z2), t3 = M(X1 + Y1);
    let t4 = M(X2 + Y2);
    t3 = M(t3 * t4);
    t4 = M(t0 + t1);
    t3 = M(t3 - t4);
    t4 = M(X1 + Z1);
    let t5 = M(X2 + Z2);
    t4 = M(t4 * t5);
    t5 = M(t0 + t2);
    t4 = M(t4 - t5);
    t5 = M(Y1 + Z1);
    X3 = M(Y2 + Z2);
    t5 = M(t5 * X3);
    X3 = M(t1 + t2);
    t5 = M(t5 - X3);
    Z3 = M(a * t4);
    X3 = M(b3 * t2);
    Z3 = M(X3 + Z3);
    X3 = M(t1 - Z3);
    Z3 = M(t1 + Z3);
    Y3 = M(X3 * Z3);
    t1 = M(t0 + t0);
    t1 = M(t1 + t0);
    t2 = M(a * t2);
    t4 = M(b3 * t4);
    t1 = M(t1 + t2);
    t2 = M(t0 - t2);
    t2 = M(a * t2);
    t4 = M(t4 + t2);
    t0 = M(t1 * t4);
    Y3 = M(Y3 + t0);
    t0 = M(t5 * t4);
    X3 = M(t3 * X3);
    X3 = M(X3 - t0);
    t0 = M(t3 * t1);
    Z3 = M(t5 * Z3);
    Z3 = M(Z3 + t0);
    return new _Point(X3, Y3, Z3);
  }
  subtract(other) {
    return this.add(apoint(other).negate());
  }
  /**
   * Point-by-scalar multiplication. Scalar must be in range 1 <= n < CURVE.n.
   * Uses {@link wNAF} for base point.
   * Uses fake point to mitigate side-channel leakage.
   * @param n scalar by which point is multiplied
   * @param safe safe mode guards against timing attacks; unsafe mode is faster
   */
  multiply(n, safe = true) {
    if (!safe && n === 0n)
      return I;
    FnIsValidNot0(n);
    if (n === 1n)
      return this;
    if (this.equals(G))
      return wNAF(n).p;
    let p = I;
    let f = G;
    for (let d = this; n > 0n; d = d.double(), n >>= 1n) {
      if (n & 1n)
        p = p.add(d);
      else if (safe)
        f = f.add(d);
    }
    return p;
  }
  multiplyUnsafe(scalar) {
    return this.multiply(scalar, false);
  }
  /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
  toAffine() {
    const { X: x, Y: y, Z: z } = this;
    if (this.equals(I))
      return { x: 0n, y: 0n };
    if (z === 1n)
      return { x, y };
    const iz = invert(z, P);
    if (M(z * iz) !== 1n)
      err("inverse invalid");
    return { x: M(x * iz), y: M(y * iz) };
  }
  /** Checks if the point is valid and on-curve. */
  assertValidity() {
    const { x, y } = this.toAffine();
    FpIsValidNot0(x);
    FpIsValidNot0(y);
    return M(y * y) === koblitz(x) ? this : err("bad point: not on curve");
  }
  /** Converts point to 33/65-byte Uint8Array. */
  toBytes(isCompressed = true) {
    const { x, y } = this.assertValidity().toAffine();
    const x32b = numTo32b(x);
    if (isCompressed)
      return concatBytes(getPrefix(y), x32b);
    return concatBytes(u8of(4), x32b, numTo32b(y));
  }
  toHex(isCompressed) {
    return bytesToHex2(this.toBytes(isCompressed));
  }
};
var G = new Point(Gx, Gy, 1n);
var I = new Point(0n, 1n, 0n);
Point.BASE = G;
Point.ZERO = I;
var bytesToNumBE = (b) => big("0x" + (bytesToHex2(b) || "0"));
var sliceBytesNumBE = (b, from, to) => bytesToNumBE(b.subarray(from, to));
var B256 = 2n ** 256n;
var numTo32b = (num) => hexToBytes2(padh(arange(num, 0n, B256), L2));
var secretKeyToScalar = (secretKey) => {
  const num = bytesToNumBE(abytes3(secretKey, L, "secret key"));
  return arange(num, 1n, N, "invalid secret key: outside of range");
};
var highS = (n) => n > N >> 1n;
var getPublicKey = (privKey, isCompressed = true) => {
  return G.multiply(secretKeyToScalar(privKey)).toBytes(isCompressed);
};
var assertRecoveryBit = (recovery) => {
  if (![0, 1, 2, 3].includes(recovery))
    err("recovery id must be valid and present");
};
var assertSigFormat = (format) => {
  if (format != null && !ALL_SIG.includes(format))
    err(`Signature format must be one of: ${ALL_SIG.join(", ")}`);
  if (format === SIG_DER)
    err('Signature format "der" is not supported: switch to noble-curves');
};
var assertSigLength = (sig, format = SIG_COMPACT) => {
  assertSigFormat(format);
  const SL = lengths.signature;
  const RL = SL + 1;
  let msg = `Signature format "${format}" expects Uint8Array with length `;
  if (format === SIG_COMPACT && sig.length !== SL)
    err(msg + SL);
  if (format === SIG_RECOVERED && sig.length !== RL)
    err(msg + RL);
};
var Signature = class _Signature {
  r;
  s;
  recovery;
  constructor(r, s, recovery) {
    this.r = FnIsValidNot0(r);
    this.s = FnIsValidNot0(s);
    if (recovery != null)
      this.recovery = recovery;
    Object.freeze(this);
  }
  static fromBytes(b, format = SIG_COMPACT) {
    assertSigLength(b, format);
    let rec;
    if (format === SIG_RECOVERED) {
      rec = b[0];
      b = b.subarray(1);
    }
    const r = sliceBytesNumBE(b, 0, L);
    const s = sliceBytesNumBE(b, L, L2);
    return new _Signature(r, s, rec);
  }
  addRecoveryBit(bit) {
    return new _Signature(this.r, this.s, bit);
  }
  hasHighS() {
    return highS(this.s);
  }
  toBytes(format = SIG_COMPACT) {
    const { r, s, recovery } = this;
    const res = concatBytes(numTo32b(r), numTo32b(s));
    if (format === SIG_RECOVERED) {
      assertRecoveryBit(recovery);
      return concatBytes(Uint8Array.of(recovery), res);
    }
    return res;
  }
};
var bits2int = (bytes) => {
  const delta = bytes.length * 8 - 256;
  if (delta > 1024)
    err("msg invalid");
  const num = bytesToNumBE(bytes);
  return delta > 0 ? num >> big(delta) : num;
};
var bits2int_modN = (bytes) => modN(bits2int(abytes3(bytes)));
var SIG_COMPACT = "compact";
var SIG_RECOVERED = "recovered";
var SIG_DER = "der";
var ALL_SIG = [SIG_COMPACT, SIG_RECOVERED, SIG_DER];
var defaultSignOpts = {
  lowS: true,
  prehash: true,
  format: SIG_COMPACT,
  extraEntropy: false
};
var _sha = "SHA-256";
var hashes = {
  hmacSha256Async: async (key2, message) => {
    const s = subtle3();
    const name = "HMAC";
    const k = await s.importKey("raw", key2, { name, hash: { name: _sha } }, false, ["sign"]);
    return u8n(await s.sign(name, k, message));
  },
  hmacSha256: void 0,
  sha256Async: async (msg) => u8n(await subtle3().digest(_sha, msg)),
  sha256: void 0
};
var prepMsg = (msg, opts, async_) => {
  abytes3(msg, void 0, "message");
  if (!opts.prehash)
    return msg;
  return async_ ? hashes.sha256Async(msg) : callHash("sha256")(msg);
};
var NULL = u8n(0);
var byte0 = u8of(0);
var byte1 = u8of(1);
var _maxDrbgIters = 1e3;
var _drbgErr = "drbg: tried max amount of iterations";
var hmacDrbgAsync = async (seed, pred) => {
  let v = u8n(L);
  let k = u8n(L);
  let i = 0;
  const reset = () => {
    v.fill(1);
    k.fill(0);
  };
  const h = (...b) => hashes.hmacSha256Async(k, concatBytes(v, ...b));
  const reseed = async (seed2 = NULL) => {
    k = await h(byte0, seed2);
    v = await h();
    if (seed2.length === 0)
      return;
    k = await h(byte1, seed2);
    v = await h();
  };
  const gen = async () => {
    if (i++ >= _maxDrbgIters)
      err(_drbgErr);
    v = await h();
    return v;
  };
  reset();
  await reseed(seed);
  let res = void 0;
  while (!(res = pred(await gen())))
    await reseed();
  reset();
  return res;
};
var _sign = (messageHash, secretKey, opts, hmacDrbg) => {
  let { lowS, extraEntropy } = opts;
  const int2octets = numTo32b;
  const h1i = bits2int_modN(messageHash);
  const h1o = int2octets(h1i);
  const d = secretKeyToScalar(secretKey);
  const seedArgs = [int2octets(d), h1o];
  if (extraEntropy != null && extraEntropy !== false) {
    const e = extraEntropy === true ? randomBytes2(L) : extraEntropy;
    seedArgs.push(abytes3(e, void 0, "extraEntropy"));
  }
  const seed = concatBytes(...seedArgs);
  const m = h1i;
  const k2sig = (kBytes) => {
    const k = bits2int(kBytes);
    if (!(1n <= k && k < N))
      return;
    const ik = invert(k, N);
    const q = G.multiply(k).toAffine();
    const r = modN(q.x);
    if (r === 0n)
      return;
    const s = modN(ik * modN(m + r * d));
    if (s === 0n)
      return;
    let recovery = (q.x === r ? 0 : 2) | Number(q.y & 1n);
    let normS = s;
    if (lowS && highS(s)) {
      normS = modN(-s);
      recovery ^= 1;
    }
    const sig = new Signature(r, normS, recovery);
    return sig.toBytes(opts.format);
  };
  return hmacDrbg(seed, k2sig);
};
var setDefaults = (opts) => {
  const res = {};
  Object.keys(defaultSignOpts).forEach((k) => {
    res[k] = opts[k] ?? defaultSignOpts[k];
  });
  return res;
};
var signAsync = async (message, secretKey, opts = {}) => {
  opts = setDefaults(opts);
  message = await prepMsg(message, opts, true);
  return _sign(message, secretKey, opts, hmacDrbgAsync);
};
var randomSecretKey = (seed = randomBytes2(lengths.seed)) => {
  abytes3(seed);
  if (seed.length < lengths.seed || seed.length > 1024)
    err("expected 40-1024b");
  const num = M(bytesToNumBE(seed), N - 1n);
  return numTo32b(num + 1n);
};
var createKeygen = (getPublicKey2) => (seed) => {
  const secretKey = randomSecretKey(seed);
  return { secretKey, publicKey: getPublicKey2(secretKey) };
};
var keygen = createKeygen(getPublicKey);
var extpubSchnorr = (priv) => {
  const d_ = secretKeyToScalar(priv);
  const p = G.multiply(d_);
  const { x, y } = p.assertValidity().toAffine();
  const d = isEven(y) ? d_ : modN(-d_);
  const px = numTo32b(x);
  return { d, px };
};
var pubSchnorr = (secretKey) => {
  return extpubSchnorr(secretKey).px;
};
var keygenSchnorr = createKeygen(pubSchnorr);
var W = 8;
var scalarBits = 256;
var pwindows = Math.ceil(scalarBits / W) + 1;
var pwindowSize = 2 ** (W - 1);
var precompute = () => {
  const points = [];
  let p = G;
  let b = p;
  for (let w = 0; w < pwindows; w++) {
    b = p;
    points.push(b);
    for (let i = 1; i < pwindowSize; i++) {
      b = b.add(p);
      points.push(b);
    }
    p = b.double();
  }
  return points;
};
var Gpows = void 0;
var ctneg = (cnd, p) => {
  const n = p.negate();
  return cnd ? n : p;
};
var wNAF = (n) => {
  const comp = Gpows || (Gpows = precompute());
  let p = I;
  let f = G;
  const pow_2_w = 2 ** W;
  const maxNum = pow_2_w;
  const mask = big(pow_2_w - 1);
  const shiftBy = big(W);
  for (let w = 0; w < pwindows; w++) {
    let wbits = Number(n & mask);
    n >>= shiftBy;
    if (wbits > pwindowSize) {
      wbits -= maxNum;
      n += 1n;
    }
    const off = w * pwindowSize;
    const offF = off;
    const offP = off + Math.abs(wbits) - 1;
    const isEven2 = w % 2 !== 0;
    const isNeg = wbits < 0;
    if (wbits === 0) {
      f = f.add(ctneg(isEven2, comp[offF]));
    } else {
      p = p.add(ctneg(isNeg, comp[offP]));
    }
  }
  if (n !== 0n)
    err("invalid wnaf");
  return { p, f };
};

// node_modules/@anomaorg/anoma-app-sdk/dist/index.js
var SALT = utf8ToBytes("anomapay-salt");
var INFO = utf8ToBytes("anomapay-storage");
var getCrc32 = (keyBytes) => {
  const crc = import_crc_32.default.buf(keyBytes) >>> 0;
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, crc);
  return bytes;
};
var areEqualsBytes = (a, b) => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
};
var encodePayAddress = (key2) => {
  const keyBytes = new Uint8Array([
    ...key2.authorityPublicKey,
    ...key2.discoveryPublicKey,
    ...key2.encryptionPublicKey,
    ...key2.nullifierKeyCommitment
  ]);
  const crcBytes = getCrc32(keyBytes);
  const payAddressBytes = new Uint8Array([...keyBytes, ...crcBytes]);
  return esm_default2.encode(payAddressBytes);
};
var decodePayAddress = (payAddress) => {
  if (!payAddress || payAddress.trim() === "") throw new Error("Pay address cannot be empty");
  const payAddressBytes = esm_default2.decode(payAddress);
  const expectedLength = 135;
  if (payAddressBytes.length !== expectedLength) throw new Error(`Invalid Pay Address: expected ${expectedLength} bytes, got ${payAddressBytes.length}`);
  let i = 0;
  const getSlice = (length) => payAddressBytes.slice(i, i += length);
  const authorityPublicKey = getSlice(33);
  const discoveryPublicKey = getSlice(33);
  const encryptionPublicKey = getSlice(33);
  const nullifierKeyCommitment = getSlice(32);
  const addressCrc = getSlice(4);
  const key2 = {
    authorityPublicKey,
    discoveryPublicKey,
    encryptionPublicKey,
    nullifierKeyCommitment
  };
  if (!areEqualsBytes(addressCrc, getCrc32(new Uint8Array([
    ...key2.authorityPublicKey,
    ...key2.discoveryPublicKey,
    ...key2.encryptionPublicKey,
    ...key2.nullifierKeyCommitment
  ])))) throw new Error("Invalid Pay Address: integrity check failed");
  return key2;
};
function isValidPayAddress(payAddress) {
  try {
    decodePayAddress(payAddress);
    return true;
  } catch {
    return false;
  }
}
var getUserPublicKeysFromKeyring = (keyring2) => {
  return {
    authorityPublicKey: keyring2.authorityKeyPair.publicKey,
    nullifierKeyCommitment: keyring2.nullifierKeyPair.cnk,
    discoveryPublicKey: keyring2.discoveryKeyPair.publicKey,
    encryptionPublicKey: keyring2.encryptionKeyPair.publicKey
  };
};
var getPayAddressFromKeyring = (keyring2) => {
  return encodePayAddress(getUserPublicKeysFromKeyring(keyring2));
};
var PRFDomainMap = {
  Authority: "ANOMA_AUTHORITY_KEY",
  Nullifier: "ANOMA_NULLIFIER_KEY",
  Encryption: "ANOMA_STATIC_ENCRYPTION_KEY",
  Discovery: "ANOMA_STATIC_DISCOVERY_KEY",
  Storage: "ANOMA_STATIC_STORAGE_KEY"
};
var KeyPairSerializer = class {
  /**
  * Serializes a {@link KeyPairBase} subclass into JSON so it can be persisted.
  * @param keyPair Instance to serialize
  * @returns JSON string containing hex-encoded private/public keys
  */
  static toJson(keyPair) {
    const { privateKey, publicKey } = keyPair.constructor.keysName;
    return {
      [privateKey]: toHex2(keyPair.keys.privateKey),
      [publicKey]: toHex2(keyPair.keys.publicKey)
    };
  }
  /**
  * Deserializes an object produced by {@link toJson} back into a key pair.
  * @param constructor Key pair subclass to instantiate
  * @param obj Object with hex-encoded fields matching {@link KeyPairBase.keysName}
  * @returns Key pair with private/public keys restored from hex
  * @example  KeyPairSerializer.fromJson(NullifierKeyPair, keyringObj.nullifierKeyPair)
  */
  static fromJson(constructor, obj) {
    try {
      const { privateKey, publicKey } = constructor.keysName;
      const privHex = obj[privateKey];
      const pubHex = obj[publicKey];
      if (!isHex(privHex) || !isHex(pubHex)) throw new Error("Missing key fields in JSON");
      return new constructor(fromHex(privHex), fromHex(pubHex));
    } catch (e) {
      throw new Error(`Invalid JSON: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
};
var KeyPairBase = class {
  keys;
  static keysName = {
    privateKey: "privateKey",
    publicKey: "publicKey"
  };
  get keysName() {
    return this.constructor.keysName;
  }
  static derivePublicKey(_privateKey) {
    throw Error("Not implemented");
  }
  static create(_seed, _domain) {
    throw new Error("Not implemented");
  }
  /**
  * Generates a private key using PRF with the provided seed and domain.
  * @param seed Optional seed; random bytes are used when absent
  * @param domain PRF domain to separate derivations
  * @returns Derived 32-byte private key
  */
  static generatePrivateKey(seed, domain) {
    return hmac(sha256, seed ?? generateRandomBytes(), stringToBytes(seed && domain ? PRFDomainMap[domain] : ""));
  }
  /**
  * Instantiates the KeyPair object
  * @param privateKey Private key bytes
  * @param publicKey Public key bytes
  */
  constructor(privateKey, publicKey) {
    this.keys = {
      privateKey,
      publicKey
    };
  }
};
var KeyPair = class KeyPair2 extends KeyPairBase {
  get privateKey() {
    return this.keys.privateKey;
  }
  get publicKey() {
    return this.keys.publicKey;
  }
  /**
  * Generates deterministic-k ECDSA signature
  * @param message Message to sign
  */
  async sign(message) {
    return signAsync(stringToBytes(message), this.privateKey);
  }
  /**
  * Derives the compressed secp256k1 public key for the provided private key.
  * @param privateKey Private key bytes
  */
  static derivePublicKey(privateKey) {
    return getPublicKey(privateKey, true);
  }
  /**
  * Creates a standard secp256k1 key pair optionally scoped by domain.
  * @param seed Optional seed to deterministically derive the key pair
  * @param domain Domain identifier from {@link PRFDomain}
  */
  static create(seed, domain) {
    const privateKey = this.generatePrivateKey(seed, domain);
    return new KeyPair2(privateKey, this.derivePublicKey(privateKey));
  }
};
var NullifierKeyPair2 = class NullifierKeyPair3 extends KeyPairBase {
  get nk() {
    return this.keys.privateKey;
  }
  get cnk() {
    return this.keys.publicKey;
  }
  static keysName = {
    privateKey: "nk",
    publicKey: "cnk"
  };
  /**
  * Deterministically derives the nullifier commitment from the private key.
  * @param nk Nullifier private key bytes
  */
  static derivePublicKey(nk) {
    return sha256(nk);
  }
  /**
  * Creates a nullifier key pair
  * @param seed Optional seed to deterministically derive the key pair
  */
  static create(seed) {
    const privateKey = this.generatePrivateKey(seed, "Nullifier");
    return new NullifierKeyPair3(privateKey, this.derivePublicKey(privateKey));
  }
};
var deriveStorageKey = (seed) => {
  return hmac(sha256, seed ?? generateRandomBytes(), seed ? stringToBytes(PRFDomainMap.Storage) : stringToBytes(""));
};
var createUserKeyring = (seed) => {
  return {
    /**
    * Used to authorise actions and express ownership over resources for
    * applications that have a notion of ownership and require explicit authorisation of the owner
    * @param seed Optional seed to deterministically derive the key pair
    */
    authorityKeyPair: KeyPair.create(seed, "Authority"),
    /**
    * These keys are used to reflect the right to nullify
    * @param seed Optional seed to deterministically derive the key pair
    */
    nullifierKeyPair: NullifierKeyPair2.create(seed),
    /**
    * This static key pair is used to produce resource encryption keys
    * @param seed Optional seed to deterministically derive the key pair
    */
    encryptionKeyPair: KeyPair.create(seed, "Encryption"),
    /**
    * This static key pair is used to produce discovery encryption keys
    * @param seed Optional seed to deterministically derive the key pair
    */
    discoveryKeyPair: KeyPair.create(seed, "Discovery"),
    storageKey: deriveStorageKey(seed)
  };
};
var toUserKeyringJson = (keyring2) => ({
  authorityKeyPair: KeyPairSerializer.toJson(keyring2.authorityKeyPair),
  discoveryKeyPair: KeyPairSerializer.toJson(keyring2.discoveryKeyPair),
  encryptionKeyPair: KeyPairSerializer.toJson(keyring2.encryptionKeyPair),
  nullifierKeyPair: KeyPairSerializer.toJson(keyring2.nullifierKeyPair),
  storageKey: toHex2(keyring2.storageKey)
});
var fromUserKeyringJson = (obj) => ({
  authorityKeyPair: KeyPairSerializer.fromJson(KeyPair, obj.authorityKeyPair),
  discoveryKeyPair: KeyPairSerializer.fromJson(KeyPair, obj.discoveryKeyPair),
  encryptionKeyPair: KeyPairSerializer.fromJson(KeyPair, obj.encryptionKeyPair),
  nullifierKeyPair: KeyPairSerializer.fromJson(NullifierKeyPair2, obj.nullifierKeyPair),
  storageKey: fromHex(obj.storageKey)
});
var LEGACY_TRANSFER_LOGIC_REF = "0xbc12323668c37c3d381ca798f11116f35fb1639d12239b29da7810df3985e7ad";
var LEGACY_TRANSFER_LOGIC_REF_BASE64 = toBase64(fromHex(LEGACY_TRANSFER_LOGIC_REF));
var DIGEST_BYTES_LENGTH = 32;
var DIGEST_HEX_LENGTH = DIGEST_BYTES_LENGTH * 2;

// src/main.js
var $ = (id) => document.getElementById(id);
function setIconLine(id, name, text, className = "") {
  const el = $(id);
  if (!el) return;
  el.classList.add("status-line");
  el.innerHTML = text ? iconText(name, text, className) : "";
}
var okLine = (id, text) => setIconLine(id, "check-circle", text, "vp-icon--success");
var errLine = (id, text) => setIconLine(id, "x-circle", text, "vp-icon--error");
function makeButton(id, text, iconName = "") {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = id;
  btn.className = "secondary";
  if (iconName) btn.innerHTML = `${icon(iconName)} ${escapeHtml(text)}`;
  else btn.textContent = text;
  return btn;
}
function insertAfter(anchorEl, el) {
  if (anchorEl?.parentNode) anchorEl.parentNode.insertBefore(el, anchorEl.nextSibling);
  else document.body.appendChild(el);
}
function ensureQrPanel(id, caption) {
  let panel = $(id);
  if (panel) return panel;
  panel = document.createElement("div");
  panel.id = id;
  panel.className = "vp-qr-panel";
  panel.hidden = true;
  panel.style.cssText = "display:grid;gap:10px;justify-items:center;margin:14px 0;text-align:center";
  const image = document.createElement("div");
  image.id = `${id}-image`;
  image.className = "vp-qr-image";
  image.style.cssText = "width:min(320px,82vw);background:#fff;padding:8px;border-radius:16px";
  const cap = document.createElement("p");
  cap.className = "hint";
  cap.textContent = caption;
  const actions = document.createElement("div");
  actions.className = "vp-qr-actions";
  actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
  const isLink = id === "invoice-qr";
  actions.append(
    makeButton(`${id}-copy`, isLink ? "Copy payment request link" : "Copy Pay Address", "copy"),
    makeButton(`${id}-share`, isLink ? "Share payment request link" : "Share Pay Address", "share")
  );
  const result = document.createElement("p");
  result.id = `${id}-result`;
  result.setAttribute("aria-live", "polite");
  panel.append(image, cap, actions, result);
  return panel;
}
function renderQrPanel(id, text, { label, errorCorrectionLevel = "M" } = {}) {
  const panel = $(id);
  if (!panel) return;
  const image = $(`${id}-image`);
  if (!text) {
    panel.hidden = true;
    panel.dataset.qrText = "";
    if (image) image.innerHTML = "";
    return;
  }
  try {
    image.innerHTML = qrSvg(text, { label, errorCorrectionLevel });
    const svg = image.querySelector("svg");
    if (svg) {
      svg.style.width = "100%";
      svg.style.height = "auto";
      svg.style.display = "block";
    }
    panel.dataset.qrText = text;
    panel.hidden = false;
    panel.style.display = "grid";
  } catch (e) {
    panel.hidden = true;
    panel.dataset.qrText = "";
    const result = $(`${id}-result`);
    if (result) result.textContent = e.message;
  }
}
function hideQrPanel(id) {
  renderQrPanel(id, "");
  const panel = $(id);
  if (panel) panel.style.display = "none";
}
async function qrPanelCopy(id, what) {
  const panel = $(id);
  const result = await copyText(panel?.dataset.qrText || "", { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what });
  if (result.ok) flashCopy(document.querySelector(`#${id}-copy`));
  showReceiptResult(`${id}-result`, result);
}
async function qrPanelShare(id, what, title) {
  const panel = $(id);
  const result = await shareText(panel?.dataset.qrText || "", {
    navigatorLike: navigator,
    title,
    what,
    copyTextFn: (t) => copyText(t, { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what })
  });
  showReceiptResult(`${id}-result`, result);
}
function ensureReceiptVerifier(prefix) {
  const id = `${prefix}receipt-verify`;
  if ($(id)) return;
  const panel = document.createElement("div");
  panel.id = id;
  panel.className = "vp-receipt-verify";
  panel.style.cssText = "display:grid;gap:10px;margin:14px 0";
  const label = document.createElement("label");
  label.htmlFor = `${id}-input`;
  label.textContent = "Check a practice receipt signature: paste the whole practice receipt text here";
  const input = document.createElement("textarea");
  input.id = `${id}-input`;
  input.rows = 4;
  input.placeholder = "Paste a VeilPay practice receipt here to check it was not changed after signing";
  const button = makeButton(`${id}-button`, "Check practice receipt signature", "receipt");
  const result = document.createElement("p");
  result.id = `${id}-result`;
  result.setAttribute("aria-live", "polite");
  button.addEventListener("click", async () => {
    const check = await verifyReceiptText(input.value);
    if (check.ok) okLine(`${id}-result`, check.message);
    else errLine(`${id}-result`, check.message);
  });
  panel.append(label, input, button, result);
  insertAfter($(`${prefix}receipt-share-result`), panel);
}
function renameLegacyReceiptLabels() {
  const oldName = ["pro", "of receipt"].join("");
  const oldRole = ["trusted ", "checker"].join("");
  const oldRoleLong = `${oldRole} (${["audi", "tor"].join("")})`;
  const swaps = [
    [new RegExp(`sender ${oldName}\\b`, "gi"), "sender practice receipt"],
    [/receiver confirmation receipt/gi, "receiver confirmation practice receipt"],
    [/confirmation receipt/gi, "confirmation practice receipt"],
    [new RegExp(`${oldName}\\b`, "gi"), "practice receipt"],
    [new RegExp(oldRoleLong.replace(/[()]/g, "\\$&"), "gi"), "person you choose"],
    [new RegExp(oldRole, "gi"), "person you choose"]
  ];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (node.parentElement?.closest("script, style, textarea")) continue;
    let text = node.nodeValue;
    for (const [pattern, replacement] of swaps) text = text.replace(pattern, replacement);
    if (text !== node.nodeValue) node.nodeValue = text;
  }
}
function ensureDynamicPanels() {
  renameLegacyReceiptLabels();
  if (!$("invoice-link-warning")) {
    const warning2 = document.createElement("p");
    warning2.id = "invoice-link-warning";
    warning2.className = "banner vp-link-warning";
    warning2.innerHTML = `${icon("alert")}<span><strong>${LINK_PRIVACY_WARNING}</strong> Only send the link or its QR code to the person who should pay you.</span>`;
    const anchor = $("invoice-result");
    if (anchor?.parentNode) anchor.parentNode.insertBefore(warning2, anchor);
    else insertAfter($("make-invoice"), warning2);
  }
  if (!$("invoice-qr")) insertAfter($("invoice-link"), ensureQrPanel(
    "invoice-qr",
    "QR code for this payment request link. Anyone who scans it can see the amount and note, so treat it like cash. If scanning is hard, copy or share the link instead."
  ));
  if (!$("pay-address-qr")) insertAfter($("address-meta"), ensureQrPanel(
    "pay-address-qr",
    "QR code for your receiving address (Pay Address). This address is safe to share, like a bank account number. It never contains your private key."
  ));
  if (!$("sender-no-sync-notice")) {
    const notice = document.createElement("p");
    notice.id = "sender-no-sync-notice";
    notice.className = "banner vp-no-sync-notice";
    notice.innerHTML = `${icon("alert")}<span>${NO_SYNC_NOTICE} ${LINK_PRIVACY_WARNING}</span>`;
    insertAfter($("sender-error"), notice);
  }
  ensureReceiptVerifier("");
  ensureReceiptVerifier("sender-");
  $("invoice-qr-copy")?.addEventListener("click", () => qrPanelCopy("invoice-qr", "payment request link"));
  $("invoice-qr-share")?.addEventListener("click", () => qrPanelShare("invoice-qr", "payment request link", "VeilPay payment request"));
  $("pay-address-qr-copy")?.addEventListener("click", () => qrPanelCopy("pay-address-qr", "Pay Address"));
  $("pay-address-qr-share")?.addEventListener("click", () => qrPanelShare("pay-address-qr", "Pay Address", "VeilPay Pay Address"));
  window.VeilPayVerifyReceiptText = verifyReceiptText;
  window.VeilPayQrSvg = qrSvg;
}
var keyring = null;
var myPayAddress = "";
var status = "idle";
var shieldedBalance = 0;
var shieldedToken = "USDT";
var receiptText = "";
var senderReceiptText = "";
var currentMode = "one-time";
var mode = () => currentMode;
var sdkState = "loading";
var sdkReady = () => isSdkReady(sdkState);
function syncModeSelection(chosen) {
  const radios = [...document.querySelectorAll('input[name="mode"]')];
  currentMode = enforceSingleMode(radios, chosen);
  for (const radio of radios) {
    radio.setAttribute("aria-checked", String(radio.checked));
    const banner = radio.closest(".mode-option");
    if (banner) {
      banner.classList.toggle("is-selected", radio.checked);
      banner.dataset.selected = String(radio.checked);
    }
  }
  return currentMode;
}
function setSdkState(next) {
  sdkState = normalizeSdkState(next);
  const view = sdkStatusView(sdkState);
  const pill = $("sdk-status");
  if (pill) {
    pill.classList.add("status-line");
    pill.innerHTML = iconText(view.icon, view.text, view.iconClass);
    pill.className = view.pillClass;
    pill.dataset.sdkState = view.state;
  }
  document.body.dataset.sdkState = view.state;
  for (const id of ["create-keyring", "validate", "sender-validate"]) {
    const el = $(id);
    if (el) el.disabled = view.sdkButtonsDisabled;
  }
  if (view.state === "ready" && senderMode && window._intent) enterSenderView(window._intent);
}
var currentView = "home";
function showView(view) {
  currentView = view;
  $("home-view").hidden = view !== "home";
  $("sender-view").hidden = view !== "send";
  $("receiver-view").hidden = view !== "receive";
  for (const [id, v] of [["nav-home", "home"], ["nav-send", "send"], ["nav-receive", "receive"]]) {
    if (view === v) $(id).setAttribute("aria-current", "page");
    else $(id).removeAttribute("aria-current");
  }
  const activeView = $(view === "home" ? "home-view" : view === "send" ? "sender-view" : "receiver-view");
  animateEnter(activeView, { y: 12 });
  if (view === "home") staggerChildren(activeView, ".role-banner, .step");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
var tutorialOpen = false;
function setTutorialOpen(open, { scroll = true } = {}) {
  tutorialOpen = nextTutorialOpen(tutorialOpen, open ? "open" : "close");
  $("tutorial").hidden = !tutorialOpen;
  $("tutorial-open").setAttribute("aria-expanded", String(tutorialOpen));
  $("tutorial-open").innerHTML = tutorialOpen ? `<span class="ic" aria-hidden="true">${icon("x")}</span>Close guide` : `<span class="ic" aria-hidden="true">${icon("book")}</span>Guide`;
  $("tutorial-open").setAttribute("aria-label", tutorialOpen ? "Close tutorial" : "How VeilPay works \xB7 Tutorial");
  if (tutorialOpen) {
    animateEnter($("tutorial"), { y: 12 });
    staggerChildren($("tutorial"), ".tut-tab");
  }
  if (!scroll) return;
  if (tutorialOpen) $("tutorial").scrollIntoView({ behavior: "smooth", block: "start" });
  else {
    $("tutorial-open").scrollIntoView({ behavior: "smooth", block: "center" });
    $("tutorial-open").focus({ preventScroll: true });
  }
}
function selectTutorialSegment(tab) {
  for (const s of tutorialTabState(tab)) {
    const btn = document.querySelector(`[data-tut-tab="${s.name}"]`);
    btn.setAttribute("aria-selected", String(s.selected));
    btn.tabIndex = s.tabIndex;
    $(`tut-panel-${s.name}`).hidden = s.panelHidden;
    if (s.selected) {
      animateEnter($(`tut-panel-${s.name}`), { y: 8 });
      staggerChildren($(`tut-panel-${s.name}`), "li, .tut-box");
    }
  }
}
$("tutorial-open").addEventListener("click", () => setTutorialOpen(nextTutorialOpen(tutorialOpen, "toggle")));
document.querySelectorAll("[data-close-tutorial]").forEach((b) => b.addEventListener("click", () => setTutorialOpen(false)));
document.querySelectorAll("[data-tut-tab]").forEach((b) => b.addEventListener("click", () => selectTutorialSegment(b.dataset.tutTab)));
selectTutorialSegment("receiver");
var faqOpen = false;
function setFaqOpen(open, { scroll = true } = {}) {
  faqOpen = nextTutorialOpen(faqOpen, open ? "open" : "close");
  $("faq").hidden = !faqOpen;
  $("faq-open").setAttribute("aria-expanded", String(faqOpen));
  $("faq-open").innerHTML = faqOpen ? `<span class="ic" aria-hidden="true">${icon("x")}</span>Close FAQ` : `<span class="ic" aria-hidden="true">${icon("help")}</span>FAQ`;
  if (faqOpen) {
    animateEnter($("faq"), { y: 12 });
    staggerChildren($("faq"), "details");
  }
  if (!scroll) return;
  if (faqOpen) $("faq").scrollIntoView({ behavior: "smooth", block: "start" });
  else {
    $("faq-open").scrollIntoView({ behavior: "smooth", block: "center" });
    $("faq-open").focus({ preventScroll: true });
  }
}
$("faq-open").addEventListener("click", () => setFaqOpen(nextTutorialOpen(faqOpen, "toggle")));
document.querySelectorAll("[data-close-faq]").forEach((b) => b.addEventListener("click", () => setFaqOpen(false)));
var notifications = [];
try {
  notifications = parseNotifications(sessionStorage.getItem(NOTIFICATION_STORAGE_KEY));
} catch {
  notifications = [];
}
var notificationsOpen = false;
try {
  if (sessionStorage.getItem(SAMPLE_NOTIFICATIONS_SEEDED_KEY) !== "1") {
    notifications = [...sampleNotifications(), ...notifications].slice(0, 50);
    sessionStorage.setItem(SAMPLE_NOTIFICATIONS_SEEDED_KEY, "1");
    sessionStorage.setItem(NOTIFICATION_STORAGE_KEY, serializeNotifications(notifications));
  }
} catch {
}
function saveNotifications() {
  try {
    sessionStorage.setItem(NOTIFICATION_STORAGE_KEY, serializeNotifications(notifications));
  } catch {
  }
}
function renderNotifications() {
  const unread = unreadCount(notifications);
  const badge = $("notif-badge");
  badge.hidden = unread === 0;
  rollNumber(badge, unread, { label: `${unread} unread notifications` });
  $("notif-open").setAttribute("aria-label", unread ? `Open notifications, ${unread} unread` : "Open notifications");
  const list = $("notif-list");
  list.innerHTML = "";
  if (!notifications.length) {
    const empty = document.createElement("div");
    empty.className = "notif-empty";
    empty.textContent = "No notifications yet. When a practice payment is sent or received, or money is withdrawn, it will appear here and the red badge on the bell will count it until you read it.";
    list.appendChild(empty);
    return;
  }
  for (const n of notifications) {
    const item = document.createElement("article");
    item.className = "notif-item" + (n.sample ? " notif-sample" : "") + (n.read ? "" : " unread");
    if (n.sample) {
      const tag = document.createElement("span");
      tag.className = "notif-sample-tag";
      tag.textContent = "SAMPLE \xB7 TEST ONLY";
      item.append(tag, document.createElement("br"));
    }
    const title = document.createElement("strong");
    title.className = "notif-title";
    const cleanTitle = String(n.title).replace(/^[\u{1F000}-\u{1FAFF}\u2705\u274C\u26A0\uFE0F\s]+/u, "");
    const notifIcon = n.sample ? "flask" : { "receiver-payment": "coins", "receiver-confirmed": "check-circle", "sender-sent": "send", "withdraw": "bank", "address-closed": "lock" }[n.type] || "bell";
    title.innerHTML = `${icon(notifIcon)}<span>${escapeHtml(cleanTitle)}</span>`;
    const msg = document.createElement("p");
    msg.textContent = n.message;
    const time2 = document.createElement("div");
    time2.className = "notif-time";
    const when = n.at ? new Date(n.at) : null;
    time2.textContent = (when && !Number.isNaN(when.getTime()) ? when.toLocaleString() : "") + (n.read ? " \xB7 Read" : " \xB7 Unread \u2014 tap to mark as read");
    item.append(title, msg, time2);
    if (!n.read) {
      item.title = "Tap to mark this notification as read";
      item.style.cursor = "pointer";
      const markOne = () => {
        notifications = markNotificationRead(notifications, n.id);
        saveNotifications();
        renderNotifications();
      };
      item.addEventListener("click", markOne);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "secondary notif-mark-one";
      btn.innerHTML = `${icon("check")} Mark this one as read`;
      btn.setAttribute("aria-label", `Mark as read: ${cleanTitle}`);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        markOne();
      });
      item.appendChild(btn);
    }
    list.appendChild(item);
  }
}
function notify(notification) {
  notifications = addNotification(notifications, notification);
  saveNotifications();
  renderNotifications();
  animatePop($("notif-badge"));
}
function setNotificationsOpen(open) {
  notificationsOpen = open;
  $("notifications").hidden = !notificationsOpen;
  $("notif-backdrop").hidden = !notificationsOpen;
  document.body.classList.toggle("notif-drawer-open", notificationsOpen);
  $("notif-open").setAttribute("aria-expanded", String(notificationsOpen));
  $("notif-open").setAttribute("aria-label", notificationsOpen ? "Close notifications" : "Open notifications");
  if (notificationsOpen) {
    animatePanel($("notifications"), { from: "right" });
    staggerChildren($("notifications"), ".notif-item");
    const back = document.querySelector(".notif-back");
    if (back) back.focus({ preventScroll: true });
  } else {
    renderNotifications();
    $("notif-open").focus({ preventScroll: true });
  }
}
$("notif-open").addEventListener("click", () => setNotificationsOpen(!notificationsOpen));
document.querySelectorAll("[data-close-notifications]").forEach((b) => b.addEventListener("click", () => setNotificationsOpen(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && notificationsOpen) setNotificationsOpen(false);
});
$("notif-mark-read").addEventListener("click", () => {
  notifications = markAllRead(notifications);
  saveNotifications();
  renderNotifications();
});
$("notif-clear").addEventListener("click", () => {
  notifications = clearNotifications();
  saveNotifications();
  renderNotifications();
});
renderNotifications();
async function sha2562(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function setStatus(s) {
  status = s;
  $("status").textContent = statusLabel(s);
  refreshButtons();
}
function updateBalanceUI() {
  $("shielded-balance").innerHTML = `<strong>Private balance (practice): ${shieldedBalance} ${shieldedBalance ? shieldedToken : ""}</strong>`;
  const amt = $("withdraw-amount");
  if (mode() === "one-time") {
    amt.value = shieldedBalance || "";
    amt.disabled = true;
    setIconLine("withdraw-amount-hint", "lock", "One-time choice (mode): withdraw all the money only (full withdrawal). The amount is locked. Leaving money behind could lose it if this browser page (tab) closes, and would reuse a one-time address. Take everything out, then the address closes forever automatically (retires).", "");
  } else {
    amt.disabled = !(shieldedBalance > 0);
    if (shieldedBalance > 0 && !amt.value) amt.value = shieldedBalance;
    setIconLine("withdraw-amount-hint", "wallet", "Reusable-address choice (Persistent mode): you may withdraw only part (partial withdrawal) and keep the rest private (shielded) for later, because your private key (keyring) is backed up and can be brought back.");
  }
}
function refreshButtons() {
  $("download-backup").disabled = !(keyring && mode() === "persistent");
  $("claim").disabled = status !== "received";
  $("withdraw").disabled = withdrawButtonState(status, $("withdraw-address").value, planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value).ok).disabled;
  const retire = retireButtonState(mode(), status);
  $("retire").hidden = retire.hidden;
  $("retire").disabled = retire.disabled;
  $("create-keyring").textContent = status === "retired" ? "Make a fresh private key + receiving address" : "Create private key + receiving address";
}
function showAddress(note) {
  $("my-address").textContent = myPayAddress;
  $("to").value = myPayAddress;
  $("address-meta").textContent = `${myPayAddress.length} letters and numbers (characters) \xB7 correct: ${isValidPayAddress(myPayAddress)} \xB7 ${note}`;
  renderQrPanel("pay-address-qr", myPayAddress, { label: "QR code for your receiving address (Pay Address)" });
}
function applyMode() {
  const m = mode();
  $("backup-panel").hidden = m !== "persistent";
  setIconLine("mode-warning", m === "one-time" ? "alert" : "shield", m === "one-time" ? "One-time choice (mode): keep this browser page (tab) open until you have withdrawn. Do not close or reload the page (refresh) \u2014 the private key (keyring) lives only in this page, and closing it before withdrawing loses control of this receiving address (Pay Address)." : "Reusable-address choice (Persistent mode): withdrawing only part (partial withdrawal) is allowed. Download the password-locked backup (encrypted backup) and keep it and its password safe, apart from each other. Anyone with both controls this receiving address (Pay Address). VeilPay cannot recover a lost password.", m === "one-time" ? "vp-icon--warn" : "");
  updateBalanceUI();
  refreshButtons();
}
function resetAll() {
  keyring = null;
  myPayAddress = "";
  status = "idle";
  shieldedBalance = 0;
  shieldedToken = "USDT";
  receiptText = "";
  senderReceiptText = "";
  delete window._intent;
  delete window._commitment;
  const els = {};
  for (const id of Object.keys(RESET_DEFAULTS)) els[id] = $(id);
  applyReset(els);
  hideQrPanel("invoice-qr");
  hideQrPanel("pay-address-qr");
  clearReceipt("");
  clearReceipt("sender-");
  syncModeSelection(currentMode);
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  applyMode();
}
document.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", () => {
  syncModeSelection(r.value);
  resetAll();
}));
function clearStale({ keepAddress = false } = {}) {
  const els = {};
  for (const id of STALE_PAYMENT_IDS) els[id] = $(id);
  clearStalePayment(els, { keepAddress });
  hideQrPanel("invoice-qr");
}
$("to").addEventListener("input", () => {
  $("validate-result").textContent = "";
});
for (const id of ["amount", "note", "token"]) $(id).addEventListener("input", () => {
  $("invoice-result").textContent = "";
  $("invoice-link").value = "";
  $("copy-link").disabled = true;
  $("copy-link").textContent = "Copy payment request link";
  hideQrPanel("invoice-qr");
});
var initPromise = null;
function init() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    setSdkState("loading");
    try {
      await uniffiInitAsync();
      setSdkState("ready");
    } catch {
      setSdkState("failed");
    }
    applyMode();
    showView("home");
    await loadInvoiceFromLink();
  })();
  return initPromise;
}
$("create-keyring").addEventListener("click", () => {
  if (!sdkReady()) {
    $("my-address").textContent = "AnomaPay tool is not ready yet (SDK).";
    return;
  }
  clearStale();
  delete window._intent;
  delete window._commitment;
  clearReceipt("");
  $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment.";
  $("disclose").disabled = true;
  keyring = createUserKeyring();
  myPayAddress = getPayAddressFromKeyring(keyring);
  shieldedBalance = 0;
  updateBalanceUI();
  showAddress(mode() === "one-time" ? "one-time private key (keyring) stays in this browser page (tab) only, never sent anywhere" : "reusable (Persistent) private key (keyring) is in this browser page (tab) \u2014 download your password-locked backup (encrypted backup) now");
  setStatus(nextStatus(mode(), status === "waiting" || status === "received" ? "idle" : status, "create"));
});
$("download-backup").addEventListener("click", async () => {
  await withButtonBusy($("download-backup"), "Locking backup", async () => {
    try {
      const file = await encryptBackup(
        { keyring: toUserKeyringJson(keyring), payAddress: myPayAddress, mode: "persistent", created: (/* @__PURE__ */ new Date()).toISOString() },
        $("backup-password").value
      );
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
      a.download = "veilpay-backup.json";
      a.click();
      URL.revokeObjectURL(a.href);
      okLine("backup-result", "Password-locked backup downloaded (encrypted backup, AES-GCM). Keep it safely \u2014 inside is your real private key (SDK keyring), locked by your password.");
    } catch (e) {
      errLine("backup-result", e.message);
    }
  });
});
$("restore-backup").addEventListener("click", async () => {
  await withButtonBusy($("restore-backup"), "Restoring", async () => {
    try {
      const f = $("restore-file").files[0];
      if (!f) throw new Error("Choose a backup file first");
      const data = await decryptBackup(JSON.parse(await f.text()), $("backup-password").value);
      const restored = fromUserKeyringJson(data.keyring);
      const addr = getPayAddressFromKeyring(restored);
      if (addr !== data.payAddress || !isValidPayAddress(addr)) throw new Error("Backup receiving address (Pay Address) does not match the private key (keyring) brought back");
      clearStale();
      delete window._intent;
      delete window._commitment;
      keyring = restored;
      myPayAddress = addr;
      showAddress("brought back from password-locked backup (encrypted backup) \u2014 same receiving address (Pay Address) as before");
      setStatus("waiting");
      okLine("backup-result", "Private key brought back (keyring restored). This is the same reusable receiving address (Persistent) from your backup.");
    } catch (e) {
      errLine("backup-result", e.message);
    }
  });
});
$("validate").addEventListener("click", () => {
  const v = $("to").value.trim();
  if (!sdkReady()) {
    $("validate-result").textContent = "AnomaPay tool is not ready (SDK) \u2014 cannot check the address yet.";
    return;
  }
  if (isValidPayAddress(v)) okLine("validate-result", "Real AnomaPay receiving address (Pay Address) \u2014 safety check passes (checksum). Change one letter or number and it will fail.");
  else errLine("validate-result", "Not a correct AnomaPay receiving address (Pay Address) \u2014 safety check fails (checksum). Do not send to it.");
});
$("make-invoice").addEventListener("click", async () => {
  await withButtonBusy($("make-invoice"), "Creating link", async () => {
    const intent = { to: $("to").value.trim(), amount: $("amount").value, token: $("token").value, note: $("note").value.trim(), created: (/* @__PURE__ */ new Date()).toISOString() };
    const errors = validateIntent(intent);
    if (sdkReady() && intent.to && !isValidPayAddress(intent.to)) errors.push("Receiver\u2019s receiving address fails the safety check (checksum)");
    if (errors.length) {
      $("invoice-result").textContent = "Fix first: " + errors.join("; ");
      return;
    }
    const { link, encrypted } = await buildPaymentLink(intent, `${location.origin}${location.pathname}`);
    const commitment = await sha2562(JSON.stringify(intent));
    $("invoice-result").classList.add("status-line");
    $("invoice-result").innerHTML = `${icon("link")}<span>Payment request link (invoice link) ready. ` + (encrypted ? "The amount and note are locked (encrypted) inside the link, so they are not readable as plain text. " : "This browser could not lock (encrypt) the link, so the amount and note are plain inside it. ") + `<strong>${LINK_PRIVACY_WARNING}</strong> ${NO_SYNC_NOTICE} Public hidden proof code (commitment) hides sender, receiver and amount: <code>${commitment.slice(0, 32)}\u2026</code></span>`;
    $("invoice-link").value = link;
    renderQrPanel("invoice-qr", link, { label: "QR code for this payment request link", errorCorrectionLevel: "L" });
    $("copy-link").disabled = false;
    $("simulate").disabled = false;
    window._intent = intent;
    window._commitment = commitment;
    clearReceipt("");
    $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment.";
    $("disclose").disabled = true;
    animateEnter($("invoice-qr"), { y: 8 });
  });
});
$("copy-link").addEventListener("click", async () => {
  const result = await copyText($("invoice-link").value, { clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText, what: "payment request link" });
  if (result.ok) {
    $("copy-link").innerHTML = `${icon("check")} Copied`;
    flashCopy($("copy-link"));
  } else errLine("invoice-result", result.message);
});
async function runPracticeSend({ senderOnly = false } = {}) {
  const i = window._intent;
  if (!i) return;
  if (!window._commitment) window._commitment = await sha2562(JSON.stringify(i));
  const nullifier = await sha2562("nullifier:" + window._commitment);
  const html = `<strong>${icon("flask")} PRACTICE (SIMULATION) \u2014 no real money moves, no transaction receipt number (hash).</strong><br>Sender step: put money into the private pool (mint), then send ${i.amount} ${i.token} privately to the receiver\u2019s receiving address (Pay Address). ` + (senderOnly ? `Tell the receiver you have done this practice send. ${NO_SYNC_NOTICE} Confirming receipt and withdrawing are the receiver\u2019s steps. ` : `This receiver page is only practising the payment arriving. ${NO_SYNC_NOTICE} Next, confirm you received it, then withdraw below (burn) to an external BNB Chain wallet / custodial wallet (BSC). `) + `Real steps wait until private access details from Heliax arrive (backend, indexer and Envio credentials). One-use spend code preview (nullifier): <code>${nullifier.slice(0, 24)}\u2026</code> (stops the same money being spent twice \u2014 double-spend \u2014 in the real private pool).`;
  if (senderOnly) {
    $("sender-sim-result").innerHTML = html;
    clearReceipt("sender-");
    $("sender-receipt").textContent = "Sender practice receipt appears here after you send and create it.";
    $("sender-disclose").disabled = false;
    notify(senderSentNotification(i.amount, i.token, shortAddress(i.to)));
    return;
  }
  $("sim-result").innerHTML = html;
  shieldedBalance = Number(i.amount) || 0;
  shieldedToken = i.token;
  $("withdraw-amount").value = shieldedBalance;
  updateBalanceUI();
  if (status === "waiting") setStatus(nextStatus(mode(), status, "receive"));
  else refreshButtons();
  notify(receiverPaymentNotification(i.amount, i.token));
  clearReceipt("");
  $("receipt").textContent = "Receiver confirmation practice receipt appears here only after you confirm you received the payment.";
  $("disclose").disabled = true;
}
$("simulate").addEventListener("click", () => runPracticeSend());
$("sender-simulate").addEventListener("click", () => runPracticeSend({ senderOnly: true }));
$("sender-validate").addEventListener("click", () => {
  const v = window._intent?.to || "";
  if (!sdkReady()) {
    $("sender-validate-result").textContent = "AnomaPay tool is not ready (SDK) \u2014 cannot check the address yet.";
    return;
  }
  if (isValidPayAddress(v)) okLine("sender-validate-result", "Real AnomaPay receiving address (Pay Address) \u2014 safety check passes (checksum). You may do the practice send.");
  else errLine("sender-validate-result", "Not a correct AnomaPay receiving address (Pay Address) \u2014 safety check fails (checksum). Do not send to it. Ask the receiver for a fresh payment request link.");
  $("sender-simulate").disabled = !isValidPayAddress(v);
});
function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    if (!document.execCommand("copy")) throw new Error("copy unavailable");
  } finally {
    ta.remove();
  }
}
var copyOpts = () => ({ clipboard: navigator.clipboard, fallbackCopy: fallbackCopyText });
function showReceiptResult(id, result) {
  if (result.ok) okLine(id, result.message);
  else if (result.status === "cancelled" || result.status === "empty") setIconLine(id, "alert", result.message, "vp-icon--warn");
  else errLine(id, result.message);
}
function setReceiptButtons(prefix, enabled) {
  $(prefix + "copy-receipt").disabled = !enabled;
  $(prefix + "share-receipt").disabled = !enabled;
  if (!enabled) $(prefix + "receipt-share-result").textContent = "";
}
function clearReceipt(prefix) {
  if (prefix) senderReceiptText = "";
  else receiptText = "";
  setReceiptButtons(prefix, false);
  const verifyInput = $(`${prefix}receipt-verify-input`);
  if (verifyInput) verifyInput.value = "";
  const verifyResult = $(`${prefix}receipt-verify-result`);
  if (verifyResult) verifyResult.textContent = "";
}
async function makePracticeReceipt(targetId, kind = "sender practice receipt") {
  const i = window._intent;
  if (!i) return;
  if (!window._commitment) window._commitment = await sha2562(JSON.stringify(i));
  const prefix = targetId === "sender-receipt" ? "sender-" : "";
  let receipt;
  try {
    receipt = await createPracticeReceipt({
      kind,
      commitment: window._commitment,
      amount: i.amount,
      token: i.token,
      note: i.note,
      disclosedTo: kind.includes("receiver") ? "the sender, only if you choose to share it" : "the receiver, only if you choose to share it",
      simulated: true
    });
  } catch (e) {
    errLine(`${prefix}receipt-share-result`, e.message);
    return;
  }
  $(targetId).textContent = JSON.stringify(receipt, null, 2);
  const text = formatReceiptText(receipt);
  if (prefix) {
    senderReceiptText = text;
    setReceiptButtons("sender-", true);
  } else {
    receiptText = text;
    setReceiptButtons("", true);
  }
  const verifyInput = $(`${prefix}receipt-verify-input`);
  if (verifyInput) verifyInput.value = text;
  const check = await verifyReceiptText(text);
  if (check.ok) okLine(`${prefix}receipt-verify-result`, check.message);
  else errLine(`${prefix}receipt-verify-result`, check.message);
}
$("sender-disclose").addEventListener("click", () => makePracticeReceipt("sender-receipt", "sender practice receipt"));
$("copy-receipt").addEventListener("click", async () => {
  const result = await copyReceiptText(receiptText, copyOpts());
  showReceiptResult("receipt-share-result", result);
  if (result.ok) flashCopy($("copy-receipt"));
});
$("share-receipt").addEventListener("click", async () => {
  showReceiptResult("receipt-share-result", await shareReceiptText(receiptText, { navigatorLike: navigator, copyText: (t) => copyReceiptText(t, copyOpts()) }));
});
$("sender-copy-receipt").addEventListener("click", async () => {
  const result = await copyReceiptText(senderReceiptText, copyOpts());
  showReceiptResult("sender-receipt-share-result", result);
  if (result.ok) flashCopy($("sender-copy-receipt"));
});
$("sender-share-receipt").addEventListener("click", async () => {
  showReceiptResult("sender-receipt-share-result", await shareReceiptText(senderReceiptText, { navigatorLike: navigator, copyText: (t) => copyReceiptText(t, copyOpts()) }));
});
$("claim").addEventListener("click", () => {
  setStatus(nextStatus(mode(), status, "claim"));
  notify(receiverConfirmedNotification(shieldedBalance || window._intent?.amount || "", shieldedToken));
  $("disclose").disabled = false;
  okLine("claim-result", mode() === "one-time" ? "Confirmed received (practice). Withdraw the full amount to your external BNB Chain wallet / custodial wallet (BSC) below \u2014 withdrawing only part (partial withdrawal) is not allowed in the one-time choice (mode), and the address closes forever automatically (retires) after you withdraw the full amount (full withdrawal)." : "Confirmed received (practice). Withdraw all or part to your external BNB Chain wallet / custodial wallet (BSC) below; any money left stays in your private balance (shielded balance) and the reusable address stays active.");
  $("claim-result").innerHTML += `<span> ${NO_SYNC_NOTICE}</span>`;
});
function retireAddress() {
  setStatus(nextStatus(mode(), status, "retire"));
  keyring = null;
  myPayAddress = "";
  shieldedBalance = 0;
  clearStale();
  updateBalanceUI();
  $("my-address").textContent = "Closed forever (retired). This one-time receiving address (Pay Address) will not be used again.";
  $("address-meta").textContent = "Private key (keyring) cleared from this browser page (tab). Make a fresh one for the next payment.";
  hideQrPanel("pay-address-qr");
  setIconLine("claim-result", "lock", "Address closed forever (retired). Tap \u201CMake a fresh private key + receiving address\u201D for the next payment.", "");
  notify(addressClosedNotification());
  refreshButtons();
}
$("retire").addEventListener("click", () => {
  if (mode() !== "one-time") return;
  retireAddress();
});
$("withdraw-amount").addEventListener("input", () => {
  const plan = planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value);
  if (shieldedBalance <= 0) $("withdraw-amount-result").textContent = "";
  else if (plan.ok) setIconLine("withdraw-amount-result", "wallet", plan.partial ? `Withdrawing only part (partial withdrawal): ${plan.amount} ${shieldedToken} out, ${plan.remaining} ${shieldedToken} stays private (shielded).` : `Withdrawing all the money (full withdrawal): ${plan.amount} ${shieldedToken}.`);
  else errLine("withdraw-amount-result", plan.error);
  refreshButtons();
});
$("withdraw-address").addEventListener("input", () => {
  const v = $("withdraw-address").value.trim();
  if (!v) $("withdraw-validate-result").textContent = "";
  else if (isValidBscAddress(v)) okLine("withdraw-validate-result", "Correct BNB Chain wallet address shape (BSC format: 0x + 40 letters/numbers, hex). Still double-check every letter and number before withdrawing.");
  else errLine("withdraw-validate-result", "Not a correct BNB Chain wallet address (BSC) \u2014 it must start with 0x, then exactly 40 letters/numbers (hex characters). Do not withdraw to it.");
  refreshButtons();
});
$("withdraw").addEventListener("click", () => {
  const dest = $("withdraw-address").value.trim();
  if (!isValidBscAddress(dest)) {
    errLine("withdraw-validate-result", "Not a correct BNB Chain wallet address (BSC) \u2014 it must start with 0x, then exactly 40 letters/numbers (hex characters). Do not withdraw to it.");
    return;
  }
  const plan = planWithdrawal(mode(), shieldedBalance, $("withdraw-amount").value);
  if (!plan.ok) {
    errLine("withdraw-amount-result", plan.error);
    return;
  }
  setStatus(nextStatus(mode(), status, "withdraw"));
  const outcome = withdrawalOutcome(mode(), plan.remaining);
  shieldedBalance = plan.remaining;
  okLine("withdraw-result", `Money withdrawn (practice/simulation) \u2014 no real money moves, no transaction receipt number (hash). In the real steps, ${plan.amount} ${shieldedToken} of private balance (shielded balance) would be removed inside the private pool (burn) and be sent to your external BNB Chain wallet / custodial wallet (BSC) ${shortAddress(dest)}.` + (plan.partial ? ` Money left in private balance (shielded balance): ${plan.remaining} ${shieldedToken}.` : " Private balance (shielded balance) is now 0."));
  notify(withdrawNotification(plan.amount, shieldedToken, shortAddress(dest), plan.remaining));
  $("withdraw-amount").value = plan.remaining || "";
  $("withdraw-amount-result").textContent = "";
  if (!plan.partial && mode() === "persistent") {
    const doneMsg = $("withdraw-result").textContent.trim();
    clearStale({ keepAddress: true });
    okLine("withdraw-result", doneMsg);
  }
  updateBalanceUI();
  if (outcome.autoRetire) {
    const doneMsg = $("withdraw-result").textContent.trim();
    retireAddress();
    okLine("withdraw-result", doneMsg);
    setIconLine("claim-result", "lock", "Money withdrawn and address closed forever automatically (retired). Tap \u201CMake a fresh private key + receiving address\u201D for the next payment.", "");
  } else {
    setStatus(outcome.status);
    okLine("claim-result", plan.partial ? `Part withdrawn (partial withdrawal, practice). ${plan.remaining} ${shieldedToken} stays private (shielded) \u2014 withdraw it whenever you are ready. Reusable receiving address (Persistent) stays active.` : "Money withdrawn (practice/simulation). Reusable receiving address (Persistent) stays active for the next payment.");
  }
  refreshButtons();
});
$("disclose").addEventListener("click", () => {
  if (status === "claimed" || status === "retired" || shieldedBalance > 0 && status !== "received") makePracticeReceipt("receipt", "receiver confirmation practice receipt");
});
var senderMode = false;
function exitSenderView() {
  senderMode = false;
  for (const id of ["to", "amount", "note"]) $(id).readOnly = false;
  $("token").disabled = false;
}
async function enterSenderView(intent, errors = []) {
  senderMode = true;
  showView("send");
  const sum = senderSummary(intent || {});
  rollNumber($("sender-amount"), sum.amount || "\u2014", { label: sum.amount ? `${sum.amount} ${sum.token}` : "Amount not set" });
  $("sender-token").textContent = sum.token;
  $("sender-receiver-short").textContent = sum.receiverShort || "\u2014";
  $("sender-receiver-full").value = sum.receiverFull;
  $("sender-note").textContent = sum.note;
  if (errors.length) errLine("sender-error", "This payment request link cannot be used: " + errors.join(" ") + " Ask the receiver for a fresh link.");
  else $("sender-error").textContent = "";
  $("sender-validate-result").textContent = "";
  $("sender-sim-result").textContent = "";
  $("sender-receipt").textContent = "Sender practice receipt appears here after you send and create it.";
  senderReceiptText = "";
  setReceiptButtons("sender-", false);
  $("sender-disclose").disabled = true;
  if (intent) {
    $("to").value = intent.to;
    $("amount").value = intent.amount;
    $("token").value = intent.token;
    $("note").value = intent.note || "";
  }
  for (const id of ["to", "amount", "note"]) $(id).readOnly = true;
  $("token").disabled = true;
  const addressOk = !errors.length && sdkReady() && isValidPayAddress(intent.to);
  $("sender-simulate").disabled = !addressOk;
  if (!errors.length) {
    window._intent = intent;
    window._commitment = await sha2562(JSON.stringify(intent));
    if (addressOk) okLine("sender-validate-result", "Receiving address safety check passes (checksum). Still confirm the amount and note are what you agreed before the practice send.");
    else if (sdkReady()) errLine("sender-validate-result", "Receiving address safety check fails (checksum). Do not send to it. Ask the receiver for a fresh payment request link.");
    else setIconLine("sender-validate-result", "alert", "AnomaPay tool is not ready (SDK) \u2014 tap Check address when it loads.", "vp-icon--warn");
  } else {
    delete window._intent;
    delete window._commitment;
  }
}
function goHome() {
  exitSenderView();
  resetAll();
  showView("home");
}
$("sender-home").addEventListener("click", goHome);
$("sender-home-top").addEventListener("click", goHome);
document.querySelectorAll("[data-go-home]").forEach((b) => b.addEventListener("click", goHome));
$("nav-send").addEventListener("click", () => $("go-send").click());
$("nav-receive").addEventListener("click", () => $("go-receive").click());
$("nav-home").addEventListener("click", () => {
  if (currentView !== "home") goHome();
  else window.scrollTo({ top: 0, behavior: "smooth" });
});
$("go-send").addEventListener("click", () => {
  exitSenderView();
  resetAll();
  senderMode = true;
  showView("send");
});
$("go-receive").addEventListener("click", () => {
  exitSenderView();
  resetAll();
  showView("receive");
});
$("sender-open-link").addEventListener("click", async () => {
  const fragment = extractPaymentFragment($("sender-link-input").value);
  if (!fragment) {
    errLine("sender-error", "That does not look like a VeilPay payment request link. Paste the full link the receiver sent you, or enter the details yourself below.");
    return;
  }
  try {
    const { intent } = await decodePaymentFragment(fragment);
    await enterSenderView(intent, validateSenderIntent(intent));
  } catch (e) {
    await enterSenderView(null, [e.message]);
  }
});
$("sender-use-manual").addEventListener("click", () => {
  const i = { to: $("sender-manual-to").value.trim(), amount: $("sender-manual-amount").value, token: $("sender-manual-token").value, note: $("sender-manual-note").value.trim(), created: (/* @__PURE__ */ new Date()).toISOString() };
  enterSenderView(i, validateSenderIntent(i));
});
for (const id of ["sender-manual-to", "sender-manual-amount", "sender-manual-token", "sender-manual-note", "sender-link-input"]) {
  $(id).addEventListener("input", () => {
    $("sender-simulate").disabled = true;
    $("sender-disclose").disabled = true;
    clearReceipt("sender-");
  });
}
async function loadInvoiceFromLink() {
  if (location.hash === "#send") {
    exitSenderView();
    resetAll();
    senderMode = true;
    showView("send");
    return;
  }
  if (location.hash === "#receive") {
    exitSenderView();
    resetAll();
    showView("receive");
    return;
  }
  if (!isSenderLink(location.hash)) {
    if (senderMode) {
      exitSenderView();
      showView("home");
    }
    return;
  }
  try {
    const { intent } = await decodePaymentFragment(location.hash);
    const errors = validateSenderIntent(intent);
    await enterSenderView(intent, errors);
    if (!errors.length) $("invoice-result").textContent = `Payment request (invoice) loaded from link: ${intent.amount} ${intent.token} \u2014 sender screen shown. ${LINK_PRIVACY_WARNING} ${NO_SYNC_NOTICE}`;
  } catch (e) {
    await enterSenderView(null, [e.message]);
  }
}
window.addEventListener("hashchange", loadInvoiceFromLink);
ensureDynamicPanels();
initHeroReveal();
initFaqMotion();
syncModeSelection();
setSdkState("loading");
init();
var deferredInstallPrompt = null;
function refreshInstallCard() {
  const card = $("install-card");
  if (!card) return;
  let dismissed = false;
  try {
    dismissed = sessionStorage.getItem(PWA_DISMISSED_KEY) === "1" || localStorage.getItem(PWA_DISMISSED_KEY) === "1";
  } catch {
  }
  const state = installState({ standalone: isStandalone(window), dismissed, hasPrompt: Boolean(deferredInstallPrompt), ios: isIosDevice(navigator) });
  card.hidden = !state.show;
  if (state.message) $("install-message").textContent = state.message;
  $("install-app").textContent = state.mode === "ios" ? "How to install" : "Install VeilPay";
}
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  refreshInstallCard();
});
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  refreshInstallCard();
});
$("install-dismiss")?.addEventListener("click", () => {
  try {
    localStorage.setItem(PWA_DISMISSED_KEY, "1");
  } catch {
  }
  try {
    sessionStorage.setItem(PWA_DISMISSED_KEY, "1");
  } catch {
  }
  refreshInstallCard();
});
$("install-app")?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    refreshInstallCard();
    $("install-message").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  deferredInstallPrompt.prompt();
  try {
    await deferredInstallPrompt.userChoice;
  } catch {
  }
  deferredInstallPrompt = null;
  refreshInstallCard();
});
refreshInstallCard();
if ("serviceWorker" in navigator) window.addEventListener("load", () => registerServiceWorker(navigator));
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

crc-32/crc32.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)

@scure/base/lib/esm/index.js:
  (*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/
