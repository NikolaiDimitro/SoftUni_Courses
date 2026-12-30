function validityChecker(x1, y1, x2, y2) {

    let distanceOfX1Y1To00 = Math.sqrt((Math.pow(x1, 2) + Math.pow(y1, 2)));
    let distanceOfX2Y2To00 = Math.sqrt((Math.pow(x2, 2) + Math.pow(y2, 2)));
    let distanceOfX1Y1ToX2Y2 = Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2));

    if (Number.isInteger(distanceOfX1Y1To00)) {

        console.log(`{${x1}, ${y1}} to {0, 0} is valid`);

    } else {

        console.log(`{${x1}, ${y1}} to {0, 0} is invalid`);

    }

    if (Number.isInteger(distanceOfX2Y2To00)) {

        console.log(`{${x2}, ${y2}} to {0, 0} is valid`);

    } else {

        console.log(`{${x2}, ${y2}} to {0, 0} is invalid`);

    }

    if (Number.isInteger(distanceOfX1Y1ToX2Y2)) {

        console.log(`{${x1}, ${y1}} to {${x2}, ${y2}} is valid`);

    } else {

        console.log(`{${x1}, ${y1}} to {${x2}, ${y2}} is invalid`);

    }
}
validityChecker(3, 0, 0, 4);
validityChecker(2, 1, 1, 1);