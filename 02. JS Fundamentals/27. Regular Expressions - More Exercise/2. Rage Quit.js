function rageQuit(arr) {

    let str = arr[0];
    let patternForSymbolsWithOutDigits = /[^0-9]+/g;
    let patternForDigits = /[0-9]+/g;
    let set = new Set();

    let matcWithoutDigits = str.match(patternForSymbolsWithOutDigits);
    let matchDigits = str.match(patternForDigits);

    let strResult = '';

    for (let i = 0; i < matchDigits.length; i++) {

        let symbols = matcWithoutDigits[i];
        let repeatCount = Number(matchDigits[i]);
        strResult += symbols.repeat(repeatCount);

    }

    strResult = strResult.toUpperCase();

    for (let letters of strResult) {

        set.add(letters);

    }


    console.log(`Unique symbols used: ${set.size}`);
    console.log(strResult);

}
rageQuit(['a3']);
rageQuit(['aSd2&5s@1']);