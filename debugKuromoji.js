const kuromoji = require('kuromoji');
kuromoji.builder({ dicPath: require.resolve('kuromoji').replace(/src\/.*$/, 'dict') }).build((err, tokenizer) => {
    console.log(tokenizer.tokenize("過去形フィルムに縋った僕らは"));
});
