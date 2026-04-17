import { romanize } from './index';

async function runTests() {
    console.log("=== Omni-Romanizer (Local NLP Powered) Tests ===\n");

    const lyrics = `[ヴァース 1]
過去形フィルムに縋った僕らは
舵取り粘土に飲まれていつしか固まっていくようで
言葉税が　足りなくなっていってさ
書きなぐり漁った下書きをそっと強く塗りつぶす`;

    console.log("Original (Japanese Song):", lyrics);
    console.log("Romanized (Japanese Song):\n", await romanize(lyrics, 'ja'));
    console.log("------------------------");

    // 2. Korean Test (All 11,172 Syllables Handled via Math Map)
    const koText = "안녕하세요, 만나서 반갑습니다.";
    console.log("Original (Korean):", koText);
    console.log("Romanized (Korean):", await romanize(koText, 'ko'));
    console.log("------------------------");

    // 3. Hindi Test (Schwa Deletion + Viramas + Anusvara)
    const hiText = "नमस्ते, आप कैसे हैं? ज्ञान और कर्म।";
    console.log("Original (Hindi):", hiText);
    console.log("Romanized (Hindi):", await romanize(hiText, 'hi'));
    console.log("------------------------");

    // 4. Any Fallback Test
    const allText = "こんにちは 세계 नमस्ते";
    console.log("Original (All):", allText);
    console.log("Romanized (All):", await romanize(allText, 'any'));
    console.log("------------------------");
}

runTests().catch(console.dir);
