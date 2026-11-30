function santasSecretHelper(arr) {

    let code = Number(arr.shift());
    let index = 0;

    let pattern = /@(?<name>[A-Za-z]+)([^@\-!:>])*!(?<gift>[GN])!/;

    while (arr[index] !== 'end') {

        let current = arr[index];
        let decryptedMessage = '';

        for (let letter of current) {

            let asciiCode = letter.charCodeAt() - code;
            decryptedMessage += String.fromCharCode(asciiCode);

        }

        let match = pattern.exec(decryptedMessage);

        if (match && (match.groups.gift === 'G')) {

            console.log(match.groups.name);

        }

        index++;

    }
}
santasSecretHelper(['3',
    'CNdwhamigyenumje$J$',
    'CEreelh-nmguuejnW$J$',
    'CVwdq&gnmjkvng$Q$',
    'end']);
santasSecretHelper(['3',
    'N}eideidmk$\'(mnyenmCNlpamnin$J$',
    'ddddkkkkmvkvmCFrqqru-nvevek$J$nmgievnge',
    'ppqmkkkmnolmnnCEhq/vkievk$Q$',
    'yyegiivoguCYdohqwlqh/kguimhk$J$',
    'end']);