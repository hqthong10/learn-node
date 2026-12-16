const CryptoJS = require('crypto-js');

function aesDecryptWithKey(cipherData, $key) {
    if ($key === 'OFF') return cipherData;
    if (!cipherData) return '';
    try {
        // remove special character
        let rtVal = '';
        cipherData = cipherData.replace(/\n|\r|\t/g, '').replace(/ /g, '+');
        const key = CryptoJS.enc.Utf8.parse($key);
        const decrypted = CryptoJS.AES.decrypt(cipherData, key, {
            iv: key
        });
        try {
            rtVal = decrypted.toString(CryptoJS.enc.Utf8);
        } catch (err) {
            rtVal = decrypted.toString();
        }
        return rtVal.trim();
    } catch (error) {
        console.log('-->cipherData', cipherData, '-->key', $key);
        console.log('descrypt->', error);
        return cipherData;
    }
}

// const keyO = 'tXJDjCKrwQi8JXS5';
// const keyO = 'uXmM0r1AfDGhy4U+';
const keyO = 'YnjihSBhpD9nuU+b';
// 26445

const arr = [''];
const text = ''

