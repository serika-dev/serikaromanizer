/**
 * Insane Level Devanagari Implementation.
 * Covers Vowels, Consonants, Matras, Halant (virama), Nuqtas, and Anusvara.
 */

// Basic Devanagari range: \u0900 - \u097F
const devanagariVowels: Record<string, string> = {
    'अ':'a', 'आ':'aa', 'इ':'i', 'ई':'ii', 'उ':'u', 'ऊ':'uu', 'ऋ':'ri', 'ॠ':'rii', 'ऌ':'li', 'ॡ':'lii',
    'ए':'e', 'ऐ':'ai', 'ओ':'o', 'औ':'au', 'ऍ':'e', 'ऑ':'o'
};

const devanagariMatras: Record<string, string> = {
    'ा':'aa', 'ि':'i', 'ी':'ii', 'ु':'u', 'ू':'uu', 'ृ':'ri', 'ॄ':'rii',
    'े':'e', 'ै':'ai', 'ो':'o', 'ौ':'au', 'ॅ':'e', 'ॉ':'o'
};

const devanagariConsonants: Record<string, string> = {
    'क':'ka', 'ख':'kha', 'ग':'ga', 'घ':'gha', 'ङ':'nga',
    'च':'cha', 'छ':'chha', 'ज':'ja', 'झ':'jha', 'ञ':'nya',
    'ट':'ta', 'ठ':'tha', 'ड':'da', 'ढ':'dha', 'ण':'na',
    'त':'ta', 'थ':'tha', 'द':'da', 'ध':'dha', 'न':'na',
    'प':'pa', 'फ':'pha', 'ब':'ba', 'भ':'bha', 'म':'ma',
    'य':'ya', 'र':'ra', 'ल':'la', 'ळ':'la', 'व':'va',
    'श':'sha', 'ष':'sha', 'स':'sa', 'ह':'ha',
    
    // Nuqta (dotted) characters
    'क़':'qa', 'ख़':'kha', 'ग़':'ga', 'ज़':'za', 'ड़':'ra', 'ढ़':'rha', 'फ़':'fa'
};

const devanagariModifiers: Record<string, string> = {
    'ं':'n',  // Anusvara
    'ः':'h',  // Visarga
    'ँ':'n',  // Chandrabindu
    '्':''    // Halant (Virama - suppresses inherent 'a')
};

export function romanizeHindi(text: string): string {
    let result = "";
    
    // Process character by character building syllables.
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];
        
        if (devanagariVowels[char]) {
            result += devanagariVowels[char];
        } else if (devanagariConsonants[char]) {
            let syl = devanagariConsonants[char];
            
            // If the next character is a Halant/Virama, remove the inherent 'a'.
            if (nextChar === '्') {
                syl = syl.replace(/a$/, ''); // strip 'a'
                i++; // Skip processing the virama next loop
            }
            // If the next character is a matra (vowel sign), replace the inherent 'a'.
            else if (nextChar && devanagariMatras[nextChar]) {
                syl = syl.replace(/a$/, '') + devanagariMatras[nextChar];
                i++; // Skip the matra next loop
            }
            
            result += syl;
        } else if (devanagariModifiers[char]) {
            // For any standalone modifiers not captured in consonant logic
            result += devanagariModifiers[char];
        } else {
            // Retain spaces, punctuation, numbers, etc.
            result += char;
        }
    }
    
    // Advanced Schwa-deletion heuristic (optional but highly accurate for Hindi contexts)
    // Deletes 'a' at the end of words if preceded by a consonant (excluding 'y' to preserve -ya endings often retained in loans/Sanskrit contexts like kshatriya)
    result = result.replace(/([bcdfghjklmnpqrstvwxz])a(?=\s|$|[.,!?।])/g, '$1');
    
    // Simplification of exact "aa" endings optionally trimmed if needed, but we keep them strict here.

    return result;
}
