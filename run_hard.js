const { romanize } = require('./dist/index.js');
async function runTests() {
    console.log("=========================================");
    console.log("= JPROMANIZER OMNI-TESTING SUITE (HARD) =");
    console.log("=========================================\n");

    const koString = "안녕하세요! 밝은 달빛 아래 흙길을 밟고 지나갔다. 닭고기 값은 얼마입니까? 깢깢따 뷁. 학교에 갑니다. 같이 가요.";
    console.log("[KOREAN - Pure Hangul Math & Batchim Extracurriculars]");
    console.log("Input: ", koString);
    console.log("Output:", await romanize(koString, 'ko'));
    console.log();

    const hiString = "नमस्ते, आप कैसे हैं? मुझे हिंदी सीखना बहुत पसंद है। क्षत्रिय, ज्ञान (jnyaana), और विज्ञान। यह अद्भुत है!";
    console.log("[HINDI - Viramas, Anusvaras, and Schwa Deletion]");
    console.log("Input: ", hiString);
    console.log("Output:", await romanize(hiString, 'hi'));
    console.log();
    
    // Hardest Japanese with Kuromoji compound context
    const jaString = "過去形フィルムに縋った僕らは、絶対的現代の代弁者だと気付いたら大人になっていた。";
    console.log("[JAPANESE - Jōyō NLP, Contextual Sokuons & Particles]");
    console.log("Input: ", jaString);
    console.log("Output:", await romanize(jaString, 'ja'));
    console.log();
}
runTests();
