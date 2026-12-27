function stringLength(f, s, t) {

    let sum = f.length + s.length + t.length;
    let averageLength = sum / 3;

    console.log(sum);
    console.log(Math.floor(averageLength));

}
stringLength('chocolate', 'ice cream', 'cake');
stringLength('pasta', '5', '22.3');