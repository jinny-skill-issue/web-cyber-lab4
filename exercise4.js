function switchTab(tab) {
  const encryptBtn = document.querySelectorAll('button')[0];
  const decryptBtn = document.querySelectorAll('button')[1];
  const encryptSection = document.getElementById('encrypt-section');
  const decryptSection = document.getElementById('decrypt-section');

  if (tab === 'encrypt') {
    encryptBtn.classList.add('text-blue-500', 'border-b-2', 'border-blue-500');
    encryptBtn.classList.remove('text-gray-400');
    decryptBtn.classList.remove('text-blue-500', 'border-b-2', 'border-blue-500');
    decryptBtn.classList.add('text-gray-400');
    encryptSection.classList.remove('hidden');
    decryptSection.classList.add('hidden');
  } else {
    decryptBtn.classList.add('text-blue-500', 'border-b-2', 'border-blue-500');
    decryptBtn.classList.remove('text-gray-400');
    encryptBtn.classList.remove('text-blue-500', 'border-b-2', 'border-blue-500');
    encryptBtn.classList.add('text-gray-400');
    decryptSection.classList.remove('hidden');
    encryptSection.classList.add('hidden');
  }
}

function encryptText() {
  const plainText = document.getElementById('plainText').value;
  const shift = parseInt(document.getElementById('shiftEncrypt').value);
  const encrypted = encrypt(plainText, shift);
  document.getElementById('cipherText').textContent = encrypted;
}

function decryptText() {
  const cipherText = document.getElementById('cipherTextInput').value;
  const shift = parseInt(document.getElementById('shiftDecrypt').value);
  const decrypted = decrypt(cipherText, shift);
  document.getElementById('plainTextOutput').textContent = decrypted;
}

function encrypt(str, shift) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char.match(/[a-z]/i)) {
      let code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        result += String.fromCharCode(((code - 65 + shift) % 26) + 65);
      } else {
        result += String.fromCharCode(((code - 97 + shift) % 26) + 97);
      }
    } else {
      result += char;
    }
  }
  return result;
}

function decrypt(str, shift) {
  return encrypt(str, -shift);
}
