"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var index_1 = require("./index");
function runTests() {
    return __awaiter(this, void 0, void 0, function () {
        var lyrics, _a, _b, _c, koText, _d, _e, _f, hiText, _g, _h, _j, allText, _k, _l, _m;
        return __generator(this, function (_o) {
            switch (_o.label) {
                case 0:
                    console.log("=== Omni-Romanizer (Local NLP Powered) Tests ===\n");
                    lyrics = "[\u30F4\u30A1\u30FC\u30B9 1]\n\u904E\u53BB\u5F62\u30D5\u30A3\u30EB\u30E0\u306B\u7E0B\u3063\u305F\u50D5\u3089\u306F\n\u8235\u53D6\u308A\u7C98\u571F\u306B\u98F2\u307E\u308C\u3066\u3044\u3064\u3057\u304B\u56FA\u307E\u3063\u3066\u3044\u304F\u3088\u3046\u3067\n\u8A00\u8449\u7A0E\u304C\u3000\u8DB3\u308A\u306A\u304F\u306A\u3063\u3066\u3044\u3063\u3066\u3055\n\u66F8\u304D\u306A\u3050\u308A\u6F01\u3063\u305F\u4E0B\u66F8\u304D\u3092\u305D\u3063\u3068\u5F37\u304F\u5857\u308A\u3064\u3076\u3059";
                    console.log("Original (Japanese Song):", lyrics);
                    _b = (_a = console).log;
                    _c = ["Romanized (Japanese Song):\n"];
                    return [4 /*yield*/, (0, index_1.romanize)(lyrics, 'ja')];
                case 1:
                    _b.apply(_a, _c.concat([_o.sent()]));
                    console.log("------------------------");
                    koText = "안녕하세요, 만나서 반갑습니다.";
                    console.log("Original (Korean):", koText);
                    _e = (_d = console).log;
                    _f = ["Romanized (Korean):"];
                    return [4 /*yield*/, (0, index_1.romanize)(koText, 'ko')];
                case 2:
                    _e.apply(_d, _f.concat([_o.sent()]));
                    console.log("------------------------");
                    hiText = "नमस्ते, आप कैसे हैं? ज्ञान और कर्म।";
                    console.log("Original (Hindi):", hiText);
                    _h = (_g = console).log;
                    _j = ["Romanized (Hindi):"];
                    return [4 /*yield*/, (0, index_1.romanize)(hiText, 'hi')];
                case 3:
                    _h.apply(_g, _j.concat([_o.sent()]));
                    console.log("------------------------");
                    allText = "こんにちは 세계 नमस्ते";
                    console.log("Original (All):", allText);
                    _l = (_k = console).log;
                    _m = ["Romanized (All):"];
                    return [4 /*yield*/, (0, index_1.romanize)(allText, 'any')];
                case 4:
                    _l.apply(_k, _m.concat([_o.sent()]));
                    console.log("------------------------");
                    return [2 /*return*/];
            }
        });
    });
}
runTests().catch(console.dir);
