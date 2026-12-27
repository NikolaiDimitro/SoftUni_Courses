function circleArea(x) {

    if (typeof x === "number") {

        let S = Math.PI * Math.pow(x, 2);
        console.log(S.toFixed(2));

    } else {

        console.log(`We can not calculate the circle area, because we receive a ${typeof x}.`);

    }
}
circleArea(5);
circleArea('name');