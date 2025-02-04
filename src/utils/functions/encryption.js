
import CryptoJS from "crypto-js";
import { handleLogout } from "./helperFunctions";

const SECRET_KEY = process.env.NEXT_PUBLIC_CRYPTO_SECRET_KEY;

export function encryptData(data) {
    const jsonString = typeof data === 'string' ? data : JSON.stringify(data);
    
    return CryptoJS.AES.encrypt(jsonString, SECRET_KEY).toString();
}

export function decryptData(encryptedData) {
    const bytes = CryptoJS.AES.decrypt(encryptedData, SECRET_KEY);
    try {
        return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
        handleLogout()
    }
}
