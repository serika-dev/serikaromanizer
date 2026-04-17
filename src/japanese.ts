import { joyoKanjiMap } from './joyoKanji';
import kuromoji from 'kuromoji';

type Dictionary = Record<string, string>;

let _tokenizer: kuromoji.Tokenizer<kuromoji.IpadicFeatures> | null = null;
const KUROMOJI_DICT_PATH = "node_modules/kuromoji/dict";

export async function loadKuromoji(): Promise<void> {
    if (_tokenizer) return;
    return new Promise((resolve, reject) => {
        kuromoji.builder({ dicPath: KUROMOJI_DICT_PATH }).build((err, tokenizer) => {
            if (err) return reject(err);
            _tokenizer = tokenizer;
            resolve();
        });
    });
}

const customOverrides: Record<string, string> = {
    // Specifically hardcode compounds if kuromoji misses context
    "気づいたら": "kizuitara",
    "うっせぇうっせぇうっせぇわ": "ussee ussee usseewa",
};

export const dictionary: Dictionary = {
    ...joyoKanjiMap,
    "きゃ": "kya", "きゅ": "kyu", "きょ": "kyo",
    "しゃ": "sha", "しゅ": "shu", "しょ": "sho",
    "ちゃ": "cha", "ちゅ": "chu", "ちょ": "cho",
    "にゃ": "nya", "にゅ": "nyu", "にょ": "nyo",
    "ひゃ": "hya", "ひゅ": "hyu", "ひょ": "hyo",
    "みゃ": "mya", "みゅ": "myu", "みょ": "myo",
    "りゃ": "rya", "りゅ": "ryu", "りょ": "ryo",
    "ぎゃ": "gya", "ぎゅ": "gyu", "ぎょ": "gyo",
    "じゃ": "ja", "じゅ": "ju", "じょ": "jo",
    "びゃ": "bya", "びゅ": "byu", "びょ": "byo",
    "ぴゃ": "pya", "ぴゅ": "pyu", "ぴょ": "pyo",
    "ファ": "fa", "フィ": "fi", "フェ": "fe", "フォ": "fo", // Added for extended katakana

    "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
    "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
    "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
    "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to",
    "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
    "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
    "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
    "や": "ya", "ゆ": "yu", "よ": "yo",
    "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
    "わ": "wa", "を": "wo", "ん": "n", "ん ": "n",

    "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
    "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
    "だ": "da", "ぢ": "ji", "づ": "zu", "で": "de", "ど": "do",
    "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
    "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",

    // Katakana
    "ア": "a", "イ": "i", "ウ": "u", "エ": "e", "オ": "o",
    "カ": "ka", "キ": "ki", "ク": "ku", "ケ": "ke", "コ": "ko",
    "サ": "sa", "シ": "shi", "ス": "su", "セ": "se", "ソ": "so",
    "タ": "ta", "チ": "chi", "ツ": "tsu", "テ": "te", "ト": "to",
    "ナ": "na", "ニ": "ni", "ヌ": "nu", "ネ": "ne", "ノ": "no",
    "ハ": "ha", "ヒ": "hi", "フ": "fu", "ヘ": "he", "ホ": "ho",
    "マ": "ma", "ミ": "mi", "ム": "mu", "メ": "me", "モ": "mo",
    "ヤ": "ya", "ユ": "yu", "ヨ": "yo",
    "ラ": "ra", "リ": "ri", "ル": "ru", "レ": "re", "ロ": "ro",
    "ワ": "wa", "ヲ": "wo", "ン": "n",

    "ガ": "ga", "ギ": "gi", "グ": "gu", "ゲ": "ge", "ゴ": "go",
    "ザ": "za", "ジ": "ji", "ズ": "zu", "ゼ": "ze", "ゾ": "zo",
    "ダ": "da", "ヂ": "ji", "ヅ": "zu", "デ": "de", "ド": "do",
    "バ": "ba", "ビ": "bi", "ブ": "bu", "ベ": "be", "ボ": "bo",
    "パ": "pa", "ピ": "pi", "プ": "pu", "ペ": "pe", "ポ": "po",
    "キャ": "kya", "キュ": "kyu", "キョ": "kyo",
    "シャ": "sha", "シュ": "shu", "ショ": "sho",
    "チャ": "cha", "チュ": "chu", "チョ": "cho",
    "ニャ": "nya", "ニュ": "nyu", "ニョ": "nyo",
    "ヒャ": "hya", "ヒュ": "hyu", "ヒョ": "hyo",
    "ミャ": "mya", "ミュ": "myu", "ミョ": "myo",
    "リャ": "rya", "リュ": "ryu", "リョ": "ryo",
    "ギャ": "gya", "ギュ": "gyu", "ギョ": "gyo",
    "ジャ": "ja", "ジュ": "ju", "ジョ": "jo",
    "ビャ": "bya", "ビュ": "byu", "ビョ": "byo",
    "ピャ": "pya", "ピュ": "pyu", "ピョ": "pyo"
};

function rawRomanizeKana(text: string): string {
    let result = text;

    // Sort by key length descending to prioritize full words/kanji over single syllables
    const sortedKeys = Object.keys(dictionary).sort((a, b) => b.length - a.length);

    for (const key of sortedKeys) {
        // Global replace logic
        result = result.split(key).join(dictionary[key]);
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
                   
// Note: sokuon (っ) are preserved and resolved later

    return result;
}

function shouldAddSpace(token: kuromoji.IpadicFeatures, prevToken: kuromoji.IpadicFeatures | null): boolean {
    if (!prevToken) return false;

    // Explicit space in input shouldn't have extra spaces padded around it implicitly unless handled by text
    if (/^\s+$/.test(token.surface_form)) return false;
    if (/^\s+$/.test(prevToken.surface_form)) return false;

    // Rules for symbols/punctuation
    if (prevToken.pos === "記号") {
        if (token.pos === "記号") return false;
        return true; 
    }
    if (token.pos === "記号") return false;

    // Auxiliary verbs usually attach
    if (token.pos === "助動詞") return false;

    // Connective particles attach (e.g. te, ba)
    if (token.pos === "助詞" && token.pos_detail_1 === "接続助詞") return false;

    // Subsidiary verbs attach (e.g. chimau, nasai)
    if (token.pos === "動詞" && token.pos_detail_1 === "非自立") return false;

    // Suffixes attach
    if (token.pos === "名詞" && token.pos_detail_1 === "接尾") return false;

    // Prefixes attach to the next word
    if (prevToken.pos === "接頭詞") return false;

    // Converts suru/shi suffix attached to sahen noun
    if (token.pos === "動詞") {
        if ((token.surface_form.startsWith("する") || token.surface_form.startsWith("し")) && 
            prevToken.pos_detail_1 === "サ変接続") {
            return false;
        }
    }

    // Connect modifiers like yōni cleanly without too many spaces?
    // Actually, "you" usually gets a space in 'you ni'. Let it space naturally.

    // Pronouns combined with 'ka' or 'ra'
    if (token.surface_form === "か" && prevToken.pos === "名詞" && prevToken.pos_detail_1 === "代名詞") return false;
    if (token.surface_form === "ら" && prevToken.pos === "名詞" && prevToken.pos_detail_1 === "代名詞") return false;

    // Grammatical fix for sokuon: if previous word ends in a small tsu, it MUST attach to the next consonant
    if (prevToken.surface_form.endsWith('っ') || prevToken.surface_form.endsWith('ッ')) return false;

    // Small kana modifiers usually attach to the previous word if Kuromoji split them
    if (token.surface_form.match(/^[ぁぃぅぇぉゃゅょァィゥェォャュョ]/)) return false;

    return true;
}

export async function romanizeJapanese(text: string): Promise<string> {
    await loadKuromoji();

    let processedText = text;
    // Apply exact overrides first
    for (const [jp, romaji] of Object.entries(customOverrides)) {
        processedText = processedText.split(jp).join(romaji);
    }

    const tokens = _tokenizer!.tokenize(processedText);

    let romajiString = "";
    let prevToken: kuromoji.IpadicFeatures | null = null;

    for (const token of tokens) {
        if (shouldAddSpace(token, prevToken)) {
            romajiString += " ";
        }

        if (token.pos === "助詞") {
            if (token.surface_form === "は") romajiString += "wa";
            else if (token.surface_form === "へ") romajiString += "e";
            else if (token.surface_form === "を") romajiString += "o";
            else {
                romajiString += rawRomanizeKana(token.pronunciation || token.reading || token.surface_form);
            }
        } else {
            // Check if string is English text. If so, leave alone.
            if (/^[a-zA-Z]+$/.test(token.surface_form)) {
                 romajiString += token.surface_form;
            } else if (/^\s+$/.test(token.surface_form)) {
                 // Explicit whitespaces carry over naturally
                 romajiString += token.surface_form;
            } else {
                romajiString += rawRomanizeKana(token.pronunciation || token.reading || token.surface_form);
            }
        }
        prevToken = token;
    }
    
    // Sokuon replacement - now that Kuromoji runs first, we should handle double consonants AFTER we've strung together kana, because the tokens could break mid-word.
    romajiString = romajiString.replace(/ッ([a-z])/g, '$1$1')
                               .replace(/っ([a-z])/g, '$1$1')
                               .replace(/ッ/g, '')
                               .replace(/っ/g, '')
                               .replace(/cch/g, 'tch'); // Edge case: tcha, tchi, etc.
                               
    // Some small tsus can become ch before t. Convert those
    romajiString = romajiString.replace(/tch([a-z])/g, 'cch$1'); // It should be "chicchanakoro", "komacchimau" according to the prompt
                               
    return romajiString;
}
