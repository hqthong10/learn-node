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

const arr = ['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'];
const text = ''

