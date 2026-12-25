function fancyBarcode(arr) {

    let countBarcode = Number(arr.shift());
    let pattern = /@([#]{1,})([A-Z][A-Za-z0-9]{4,}[A-Z])@([#]{1,})/;
    let patternForNumber = /[0-9]+/gm;
    let numbArr = [];

    for (let i = 0; i < countBarcode; i++) {

        let all = '';
        let current = arr[i];

        let exec = pattern.exec(current);

        if (exec) {

            let numb = exec[2].match(patternForNumber);

            if (numb === null) {

                numbArr.push('00');

            } else {

                numb.forEach(x => all += x);

                numbArr.push(all);

            }

        } else {

            numbArr.push('Invalid barcode');

        }
    }

    for (let n of numbArr) {

        if (n !== 'Invalid barcode') {

            console.log(`Product group: ${n}`);

        } else {

            console.log('Invalid barcode');

        }
    }
}
fancyBarcode(["3",
    "@#FreshFisH@#",
    "@###Brea0D@###",
    "@##Che4s6E@##"]);
fancyBarcode(["6",
    "@###Val1d1teM@###",
    "@#ValidIteM@#",
    "##InvaliDiteM##",
    "@InvalidIteM@",
    "@#Invalid_IteM@#",
    "@#ValiditeM@#"]);