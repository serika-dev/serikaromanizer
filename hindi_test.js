let str = "namaste, aap kaise hain? mujhe hindii siikhanaa bahut pasanda hai। kshatriya, jnyaana, aur vijnyaana। bhagavaana raama.";
// Remove trailing 'a' after consonants at word boundaries (end of string, spaces, or certain punctuation)
// Negative lookbehind for 'a' to avoid stripping 'aa'. The consonant group ensures it only removes schwa, not part of 'aa'.
str = str.replace(/([bcdfghjklmnpqrstvwxyz])a(?=\s|$|[.,!?।])/g, '$1');
// Internal schwa deletion heuristics (e.g. siikhanaa -> siikhnaa)
str = str.replace(/([bcdfghjklmnpqrstvwxyz])a([bcdfghjklmnpqrstvwxyz])([aeiou])/g, '$1$2$3');
console.log(str);
