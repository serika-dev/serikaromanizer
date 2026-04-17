let str = "namaste, aap kaise hain? mujhe hindii siikhanaa bahut pasanda hai। kshatriya, jnyaana, aur vijnyaana। bhagavaana raama.";
str = str.replace(/([bcdfghjklmnpqrstvwxyz])a(?=\s|$|[.,!?।])/g, '$1');
console.log(str);
