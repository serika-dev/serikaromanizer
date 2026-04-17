// Complete Mathematical Hangul Decomposition
// Hangul blocks are mapped between 0xAC00 (가) and 0xD7A3 (힣)
// Total 11,172 characters. Computed exactly using Choseong, Jungseong, Jongseong.

const JAMO_LEAD = ['g','gg','n','d','dd','r','m','b','bb','s','ss','','j','jj','c','k','t','p','h'];
const JAMO_VOWEL = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','weo','we','wi','yu','eu','ui','i'];
const JAMO_TAIL = ['','g','gg','gs','n','nj','nh','d','l','lg','lm','lb','ls','lt','lp','lh','m','b','bs','s','ss','ng','j','c','k','t','p','h'];

export function romanizeKorean(text: string): string {
    let result = "";
    
    for (let i = 0; i < text.length; i++) {
        const charCode = text.charCodeAt(i);
        
        // Check if character is within standard Hangul syllable range
        if (charCode >= 0xAC00 && charCode <= 0xD7A3) {
            const offset = charCode - 0xAC00;
            
            // Hangul formulas
            const leadIndex = Math.floor(offset / (21 * 28));
            const vowelIndex = Math.floor((offset % (21 * 28)) / 28);
            const tailIndex = offset % 28;
            
            // Append the perfectly mapped characters
            result += JAMO_LEAD[leadIndex] + JAMO_VOWEL[vowelIndex] + JAMO_TAIL[tailIndex];
        } else {
            // Non-Hangul character, keep as is
            result += text[i];
        }
    }
    
    return result;
}
