import { romanizeJapanese } from './japanese';
import { romanizeKorean } from './korean';
import { romanizeHindi } from './hindi';

/**
 * Romanizes text from the specified language natively using TypeScript modules.
 * 
 * @param text The input text to romanize.
 * @param lang The language of the text. Options: 'ja', 'ko', 'hi', or 'any'.
 * @returns The romanized string.
 */
export async function romanize(text: string, lang: 'ja' | 'ko' | 'hi' | 'any' | string = 'any'): Promise<string> {
    if (!text) return "";
    
    let languageCode = lang.toLowerCase();

    switch (languageCode) {
        case 'ja':
        case 'jp':
        case 'japanese':
            return await romanizeJapanese(text);

        case 'ko':
        case 'kr':
        case 'korean':
            return romanizeKorean(text);

        case 'hi':
        case 'hindi':
            return romanizeHindi(text);

        case 'any':
        default:
            // Chain fallback strategy natively through the language pipes
            const hindiOut = romanizeHindi(text);
            const koreanOut = romanizeKorean(hindiOut);
            return await romanizeJapanese(koreanOut);
    }
}

export default { romanize };
