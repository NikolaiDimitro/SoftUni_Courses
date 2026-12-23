function mirrorWords(arr) {

    let words = arr.shift();
    let pattern = /([@#])((?<first>[A-Za-z]{3,}))\1{2}(?<second>[A-Za-z]{3,})\1/gm;
    let exec = pattern.exec(words);
    let newArr = [];
    let validPair = 0;

    while (exec !== null) {

        let first = exec.groups.first;
        let second = exec.groups.second;

        validPair++;
        second = second.split('').reverse().join('');

        if (first === second) {

            second = second.split('').reverse().join('');
            newArr.push(`${first} <=> ${second}`);

        }

        exec = pattern.exec(words);

    }

    if (validPair > 0) {

        console.log(`${validPair} word pairs found!`);

    } else {

        console.log('No word pairs found!');

    }

    if (newArr.length > 0) {

        console.log(`The mirror words are:`);
        console.log(newArr.join(', '));

    } else {

        console.log('No mirror words!');

    }
}
mirrorWords(['@mix#tix3dj#poOl##loOp#wl@@bong&song%4very$long@thong#Part##traP##@@leveL@@Level@##car#rac##tu@pack@@ckap@#rr#sAw##wAs#r#@w1r']);
mirrorWords(['#po0l##l0op# @bAc##cAB@ @LM@ML@ #xxxXxx##xxxXxx# @aba@@ababa@']);
mirrorWords(['#lol#lol# @#God@@doG@# #abC@@Cba# @Xyu@#uyX#']);