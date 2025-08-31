function Checkvowel() {
    let text = document.getElementById("input").value;
    let vowelcount = 0;

    text = text.toLowerCase();

    for (let i = 0; i < text.length; i++) {
        let char = text.charAt(i);
        if (isvowel(char)) {
            vowelcount++;
        }
    }

    const result = document.getElementById('result'); // lowercase
    result.textContent = "Total Count: " + vowelcount;
}

function isvowel(char) {
    const vowels = ["a", "e", "i", "o", "u"];
    return vowels.includes(char);
}
