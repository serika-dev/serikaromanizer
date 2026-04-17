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
var lyrics = "\u6B63\u3057\u3055\u3068\u306F \u611A\u304B\u3055\u3068\u306F\n\u305D\u308C\u304C\u4F55\u304B\u898B\u305B\u3064\u3051\u3066\u3084\u308B\n\u3061\u3063\u3061\u3083\u306A\u9803\u304B\u3089\u512A\u7B49\u751F\n\u6C17\u3065\u3044\u305F\u3089\u5927\u4EBA\u306B\u306A\u3063\u3066\u3044\u305F\n\u30CA\u30A4\u30D5\u306E\u69D8\u306A\u601D\u8003\u56DE\u8DEF\n\u6301\u3061\u5408\u308F\u305B\u308B\u8A33\u3082\u306A\u304F\n\u3067\u3082\u904A\u3073\u8DB3\u308A\u306A\u3044 \u4F55\u304B\u8DB3\u308A\u306A\u3044\n\u56F0\u3063\u3061\u307E\u3046\u3053\u308C\u306F\u8AB0\u304B\u306E\u305B\u3044\n\u3042\u3066\u3082\u306A\u304F\u305F\u3060\u6DF7\u4E71\u3059\u308B\u30A8\u30A4\u30C7\u30A4\n\u305D\u308C\u3082\u305D\u3063\u304B\n\u6700\u65B0\u306E\u6D41\u884C\u306F\u5F53\u7136\u306E\u628A\u63E1\n\u7D4C\u6E08\u306E\u52D5\u5411\u3082\u901A\u52E4\u6642\u30C1\u30A7\u30C3\u30AF\n\u7D14\u60C5\u306A\u7CBE\u795E\u3067\u5165\u793E\u3057\u30EF\u30FC\u30AF\n\u793E\u4F1A\u4EBA\u3058\u3083\u5F53\u7136\u306E\u30EB\u30FC\u30EB\u3067\u3059\n\u306F\u3041\uFF1F\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u3042\u306A\u305F\u304C\u601D\u3046\u3088\u308A\u5065\u5EB7\u3067\u3059\n\u4E00\u5207\u5408\u5207\u51E1\u5EB8\u306A\n\u3042\u306A\u305F\u3058\u3083\u5206\u304B\u3089\u306A\u3044\u304B\u3082\u306D\n\u55DA\u547C\u3088\u304F\u4F3C\u5408\u3046\n\u305D\u306E\u53EF\u3082\u306A\u304F\u4E0D\u53EF\u3082\u306A\u3044\u30E1\u30ED\u30C7\u30A3\u30FC\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u982D\u306E\u51FA\u6765\u304C\u9055\u3046\u306E\u3067\u554F\u984C\u306F\u30CA\u30B7\n\u3064\u3063\u3066\u3082\u79C1\u6A21\u7BC4\u4EBA\u9593\n\u6BB4\u3063\u305F\u308A\u3059\u308B\u306E\u306F\u30CE\u30FC\u30BB\u30F3\u30AD\u30E5\u30FC\n\u3060\u3063\u305F\u3089\u8A00\u8449\u306E\u9283\u53E3\u3092\n\u305D\u306E\u982D\u306B\u7A81\u304D\u3064\u3051\u3066\u6483\u3066\u3070\n\u30DE\u30B8\u30E4\u30D0\u306A\u3044\uFF1F\u6B62\u307E\u308C\u3084\u3057\u306A\u3044\n\u4E0D\u5E73\u4E0D\u6E80\u5782\u308C\u3066\u6210\u308C\u306E\u679C\u3066\n\u30B5\u30C7\u30A3\u30B9\u30C6\u30A3\u30C3\u30AF\u306B\u5909\u8C8C\u3059\u308B\u7CBE\u795E\n\u30AF\u30BD\u3060\u308A\u3043\u306A\n\u9152\u304C\u7A7A\u3044\u305F\u30B0\u30E9\u30B9\u3042\u308C\u3070\u76F4\u3050\u306B\u6CE8\u304E\u306A\u3055\u3044\n\u7686\u304C\u3064\u307E\u307F\u6613\u3044\u3088\u3046\u306B\u4E32\u5916\u3057\u306A\u3055\u3044\n\u4F1A\u8A08\u3084\u6CE8\u6587\u306F\u5148\u9663\u3092\u5207\u308B\n\u4E0D\u6587\u5F8B\u6700\u4F4E\u9650\u306E\u30DE\u30CA\u30FC\u3067\u3059\n\u306F\u3041\uFF1F\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u304F\u305B\u3047\u53E3\u585E\u3052\u3084\u9650\u754C\u3067\u3059\n\u7D76\u5BFE\u7D76\u5BFE\u73FE\u4EE3\u306E\u4EE3\u5F01\u8005\u306F\u79C1\u3084\u308D\u304C\u3044\n\u3082\u3046\u898B\u98FD\u304D\u305F\u308F\n\u4E8C\u756A\u714E\u3058\u8A00\u3044\u63DB\u3048\u306E\u30D1\u30ED\u30C7\u30A3\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u4E38\u3005\u3068\u8089\u4ED8\u3044\u305F\u305D\u306E\u9854\u9762\u306B\u30D0\u30C4\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u79C1\u304C\u4FD7\u306B\u8A00\u3046\u5929\u624D\u3067\u3059\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u3042\u306A\u305F\u304C\u601D\u3046\u3088\u308A\u5065\u5EB7\u3067\u3059\n\u4E00\u5207\u5408\u5207\u51E1\u5EB8\u306A\n\u3042\u306A\u305F\u3058\u3083\u5206\u304B\u3089\u306A\u3044\u304B\u3082\u306D\n\u55DA\u547C\u3064\u307E\u3089\u306D\u3047\n\u4F55\u56DE\u805E\u304B\u305B\u308B\u3093\u3060\u305D\u306E\u30E1\u30E2\u30EA\u30FC\n\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u3046\u3063\u305B\u3047\u308F\n\u30A2\u30BF\u30B7\u3082\u5927\u6982\u3060\u3051\u3069\n\u3069\u3046\u3060\u3063\u3066\u3044\u3044\u305C\u554F\u984C\u306F\u30CA\u30B7";
function run() {
    return __awaiter(this, void 0, void 0, function () {
        var res;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("=== Usseewa Lyrics ===");
                    return [4 /*yield*/, (0, index_1.romanize)(lyrics, 'ja')];
                case 1:
                    res = _a.sent();
                    console.log(res);
                    return [2 /*return*/];
            }
        });
    });
}
run();
