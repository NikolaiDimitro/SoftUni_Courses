function sameNumbers(n) {

    let str = String(n);
    let value = str[0];
    let isSame = true;
    let sum = Number(value);

    for (let i = 1; i < str.length; i++) {

        if (str[i] !== value) {

            isSame = false;

        }

        sum += Number(str[i]);

    }

    console.log(isSame);
    console.log(sum);

}
sameNumbers(2222222);
sameNumbers(1234);