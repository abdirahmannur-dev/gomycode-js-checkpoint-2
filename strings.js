// Reverses a string by reading its letters from last to first
function reverseString(text) {
  let reversed = "";

  for (let i = text.length - 1; i >= 0; i--) {
    reversed = reversed + text[i];
  }

  return reversed;
}

console.log(reverseString("hello"));

// Counts the characters in a string, including spaces
function countCharacters(text) {
  return text.length;
}

console.log(countCharacters("hello world"));

// Capitalizes the first letter of each word in a sentence
function capitalizeWords(sentence) {
  let words = sentence.split(" ");

  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }

  return words.join(" ");
}

console.log(capitalizeWords("i love writing code"));