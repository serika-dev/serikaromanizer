"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dictionary = void 0;
exports.loadKuromoji = loadKuromoji;
exports.romanizeJapanese = romanizeJapanese;
var joyoKanji_1 = require("./joyoKanji");
var kuromoji_1 = __importDefault(require("kuromoji"));
var _tokenizer = null;
var KUROMOJI_DICT_PATH = "node_modules/kuromoji/dict";
function loadKuromoji() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            if (_tokenizer)
                return [2 /*return*/];
            return [2 /*return*/, new Promise(function (resolve, reject) {
                    kuromoji_1.default.builder({ dicPath: KUROMOJI_DICT_PATH }).build(function (err, tokenizer) {
                        if (err)
                            return reject(err);
                        _tokenizer = tokenizer;
                        resolve();
                    });
                })];
        });
    });
}
var customOverrides = {
    // Specifically hardcode compounds if kuromoji misses context
    "気づいたら": "kizuitara",
};
exports.dictionary = __assign(__assign({}, joyoKanji_1.joyoKanji), { "きゃ": "kya", "きゅ": "kyu", "きょ": "kyo", "しゃ": "sha", "しゅ": "shu", "しょ": "sho", "ちゃ": "cha", "ちゅ": "chu", "ちょ": "cho", "にゃ": "nya", "にゅ": "nyu", "にょ": "nyo", "ひゃ": "hya", "ひゅ": "hyu", "ひょ": "hyo", "みゃ": "mya", "みゅ": "myu", "みょ": "myo", "りゃ": "rya", "りゅ": "ryu", "りょ": "ryo", "ぎゃ": "gya", "ぎゅ": "gyu", "ぎょ": "gyo", "じゃ": "ja", "じゅ": "ju", "じょ": "jo", "びゃ": "bya", "びゅ": "byu", "びょ": "byo", "ぴゃ": "pya", "ぴゅ": "pyu", "ぴょ": "pyo", "ファ": "fa", "フィ": "fi", "フェ": "fe", "フォ": "fo", "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o", "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko", "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so", "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to", "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no", "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho", "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo", "や": "ya", "ゆ": "yu", "よ": "yo", "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro", "わ": "wa", "を": "wo", "ん": "n", "ん ": "n", "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go", "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo", "だ": "da", "ぢ": "ji", "づ": "zu", "で": "de", "ど": "do", "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo", "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po", 
    // Katakana
    "ア": "a", "イ": "i", "ウ": "u", "エ": "e", "オ": "o", "カ": "ka", "キ": "ki", "ク": "ku", "ケ": "ke", "コ": "ko", "サ": "sa", "シ": "shi", "ス": "su", "セ": "se", "ソ": "so", "タ": "ta", "チ": "chi", "ツ": "tsu", "テ": "te", "ト": "to", "ナ": "na", "ニ": "ni", "ヌ": "nu", "ネ": "ne", "ノ": "no", "ハ": "ha", "ヒ": "hi", "フ": "fu", "ヘ": "he", "ホ": "ho", "マ": "ma", "ミ": "mi", "ム": "mu", "メ": "me", "モ": "mo", "ヤ": "ya", "ユ": "yu", "ヨ": "yo", "ラ": "ra", "リ": "ri", "ル": "ru", "レ": "re", "ロ": "ro", "ワ": "wa", "ヲ": "wo", "ン": "n", "ガ": "ga", "ギ": "gi", "グ": "gu", "ゲ": "ge", "ゴ": "go", "ザ": "za", "ジ": "ji", "ズ": "zu", "ゼ": "ze", "ゾ": "zo", "ダ": "da", "ヂ": "ji", "ヅ": "zu", "デ": "de", "ド": "do", "バ": "ba", "ビ": "bi", "ブ": "bu", "ベ": "be", "ボ": "bo", "パ": "pa", "ピ": "pi", "プ": "pu", "ペ": "pe", "ポ": "po", "キャ": "kya", "キュ": "kyu", "キョ": "kyo", "シャ": "sha", "シュ": "shu", "ショ": "sho", "チャ": "cha", "チュ": "chu", "チョ": "cho", "ニャ": "nya", "ニュ": "nyu", "ニョ": "nyo", "ヒャ": "hya", "ヒュ": "hyu", "ヒョ": "hyo", "ミャ": "mya", "ミュ": "myu", "ミョ": "myo", "リャ": "rya", "リュ": "ryu", "リョ": "ryo", "ギャ": "gya", "ギュ": "gyu", "ギョ": "gyo", "ジャ": "ja", "ジュ": "ju", "ジョ": "jo", "ビャ": "bya", "ビュ": "byu", "ビョ": "byo", "ピャ": "pya", "ピュ": "pyu", "ピョ": "pyo" });
function rawRomanizeKana(text) {
    var result = text;
    // Sort by key length descending to prioritize full words/kanji over single syllables
    var sortedKeys = Object.keys(exports.dictionary).sort(function (a, b) { return b.length - a.length; });
    for (var _i = 0, sortedKeys_1 = sortedKeys; _i < sortedKeys_1.length; _i++) {
        var key = sortedKeys_1[_i];
        // Global replace logic
        result = result.split(key).join(exports.dictionary[key]);
    }
    // Post-Kana cleanup: Clean up half-width long vowels (used heavily in Katakana NLP outputs)
    result = result.replace(/ー/g, '-');
    // Specifically handle small Kana used dynamically in slang/speech
    result = result.replace(/ぁ/g, 'a')
        .replace(/ぃ/g, 'i')
        .replace(/ぅ/g, 'u')
        .replace(/ぇ/g, 'e')
        .replace(/ぉ/g, 'o')
        .replace(/ァ/g, 'a')
        .replace(/ィ/g, 'i')
        .replace(/ゥ/g, 'u')
        .replace(/ェ/g, 'e')
        .replace(/ォ/g, 'o');
    // Small tsu fix since they evaluate differently
    result = result.replace(/っ([a-z])/g, '$1$1');
    result = result.replace(/ッ([a-z])/g, '$1$1');
    result = result.replace(/っ/g, ''); // lingering ones
    result = result.replace(/ッ/g, '');
    return result;
}
function romanizeJapanese(text) {
    return __awaiter(this, void 0, void 0, function () {
        var processedText, _i, _a, _b, jp, romaji, tokens, romajiString, _c, tokens_1, token;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, loadKuromoji()];
                case 1:
                    _d.sent();
                    processedText = text;
                    // Apply exact overrides first
                    for (_i = 0, _a = Object.entries(customOverrides); _i < _a.length; _i++) {
                        _b = _a[_i], jp = _b[0], romaji = _b[1];
                        processedText = processedText.split(jp).join(romaji);
                    }
                    tokens = _tokenizer.tokenize(processedText);
                    romajiString = "";
                    for (_c = 0, tokens_1 = tokens; _c < tokens_1.length; _c++) {
                        token = tokens_1[_c];
                        if (token.pos === "助詞") {
                            if (token.surface_form === "は")
                                romajiString += "wa";
                            else if (token.surface_form === "へ")
                                romajiString += "e";
                            else if (token.surface_form === "を")
                                romajiString += "o";
                            else {
                                romajiString += rawRomanizeKana(token.pronunciation || token.reading || token.surface_form);
                            }
                        }
                        else {
                            // Check if string is English text. If so, leave alone.
                            if (/^[a-zA-Z]+$/.test(token.surface_form)) {
                                romajiString += token.surface_form;
                            }
                            else {
                                romajiString += rawRomanizeKana(token.pronunciation || token.reading || token.surface_form);
                            }
                        }
                    }
                    // Double consonants (gemination) processing - standard sokuon is already handled by rawRomanizeKana if applied sequentially,
                    // but Kuromoji outputs readings with katakana ッ so `rawRomanizeKana` was upgraded to intercept them.
                    return [2 /*return*/, romajiString];
            }
        });
    });
}
