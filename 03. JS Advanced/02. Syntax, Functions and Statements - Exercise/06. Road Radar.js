function roadRadar(speed, area) {

    let status = '';
    let speedLimid = 0;
    let difference = 0;

    switch (area) {

        case 'motorway':

            speedLimid = 130;

            if (speed <= speedLimid) {

                console.log(`Driving ${speed} km/h in a ${speedLimid} zone`);

            } else {

                difference = speed - speedLimid;

            }

            if (difference > 0 && difference <= 20) {

                status = 'speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 20 && difference <= 40) {

                status = 'excessive speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 40) {

                status = 'reckless driving';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            }

            break;

        case 'interstate':

            speedLimid = 90;

            if (speed <= speedLimid) {

                console.log(`Driving ${speed} km/h in a ${speedLimid} zone`);

            } else {

                difference = speed - speedLimid;

            }

            if (difference > 0 && difference <= 20) {

                status = 'speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 20 && difference <= 40) {

                status = 'excessive speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 40) {

                status = 'reckless driving';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            }

            break;

        case 'city':

            speedLimid = 50;

            if (speed <= speedLimid) {

                console.log(`Driving ${speed} km/h in a ${speedLimid} zone`);

            } else {

                difference = speed - speedLimid;

            }

            if (difference > 0 && difference <= 20) {

                status = 'speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 20 && difference <= 40) {

                status = 'excessive speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 40) {

                status = 'reckless driving';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            }

            break;

        case 'residential':

            speedLimid = 20;

            if (speed <= speedLimid) {

                console.log(`Driving ${speed} km/h in a ${speedLimid} zone`);

            } else {

                difference = speed - speedLimid;

            }

            if (difference > 0 && difference <= 20) {

                status = 'speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 20 && difference <= 40) {

                status = 'excessive speeding';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            } else if (difference > 40) {

                status = 'reckless driving';
                console.log(`The speed is ${difference} km/h faster than the allowed speed of ${speedLimid} - ${status}`);

            }

            break;

    }
}
roadRadar(40, 'city');
roadRadar(21, 'residential');
roadRadar(120, 'interstate');
roadRadar(200, 'motorway');