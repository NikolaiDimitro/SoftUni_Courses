
function emojiDetector(arr) {

    let emoji = arr.shift();
    let patternForEmoji = /(::|\*\*)([A-Z][a-z]{2,})\1/g;
    let patternForNumbers = /[0-9]/g;

    let arrForEmoji = [];
    let arrForNumbers = [];
    let coolThreshold = 1;
    let countEmoji = 0;

    let match = emoji.match(patternForNumbers);
    let exec = patternForEmoji.exec(emoji);

    match.forEach(x => arrForNumbers.push(x));

    for (let numb of arrForNumbers) {

        coolThreshold *= Number(numb);

    }

    console.log(`Cool threshold: ${coolThreshold}`);

    while (exec !== null) {

        let total = 0;
        countEmoji++;

        for (let letter of exec[2]) {

            let ascii = letter.charCodeAt();
            total += ascii;

        }

        if (Number(total) > coolThreshold) {

            arrForEmoji.push(exec[0]);

        }

        exec = patternForEmoji.exec(emoji);

    }

    console.log(`${countEmoji} emojis found in the text. The cool ones are:`);

    for (let emoji of arrForEmoji) {

        console.log(emoji);

    }
}
emojiDetector(["In the Sofia Zoo there are 311 animals in total! ::Smiley:: This includes 3 **Tigers**, 1 ::Elephant:, 12 **Monk3ys**, a **Gorilla::, 5 ::fox:es: and 21 different types of :Snak::Es::. ::Mooning:: **Shy**"]);
emojiDetector(["5, 4, 3, 2, 1, go! The 1-th consecutive banana-eating contest has begun! ::Joy:: **Banana** ::Wink:: **Vali** ::valid_emoji::"]);
emojiDetector(["It is a long established fact that 1 a reader will be distracted by 9 the readable content of a page when looking at its layout. The point of using ::LoremIpsum:: is that it has a more-or-less normal 3 distribution of 8 letters, as opposed to using 'Content here, content 99 here', making it look like readable **English**."]);