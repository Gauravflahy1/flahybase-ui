export const noSpacesRegex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/; // Allows only alphabets and single spaces between words (no leading/trailing spaces)

export const isValidNumber = /[^0-9]/g

export const addSpacesToText = (text, chunkSize = 4) => {
    // Ensure text is a valid string
    if (typeof text !== 'string') {
        return false
    }

    // Match chunks and join with spaces
    const matched = text.match(new RegExp(`.{1,${chunkSize}}`, 'g'));
    return matched ? matched.join(' ') : '';
};

export const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const otpRegex = /^[0-9]{6}$/
