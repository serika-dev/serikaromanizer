const { romanize } = require('./dist/index.js');

async function test() {
    console.log("=== KOREAN TEST ===");
    console.log(await romanize("안녕하세요! 밝은 달빛 아래 흙길을 밟고 지나갔다. 닭고기 값은 얼마입니까? 깢깢따 뷁.", "ko"));

    console.log("\n=== HINDI TEST ===");
    console.log(await romanize("नमस्ते, आप कैसे हैं? मुझे हिंदी सीखना बहुत पसंद है। क्षत्रिय, ज्ञान, और विज्ञान।", "hi"));
}
test();
