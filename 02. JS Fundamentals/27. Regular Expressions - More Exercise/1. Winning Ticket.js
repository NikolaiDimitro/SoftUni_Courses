function winingTicket(str) {

    let tickets = str.split(/,\s+/);
    let patternForValid = /^.{20}$/;
    let patternForMatches = /([@#$^])\1{5,}/g;

    for (let ticket of tickets) {

        if (!patternForValid.test(ticket)) {

            console.log('invalid ticket');
            continue;

        }

        let leftHalf = ticket.slice(0, 10);
        let rightHalf = ticket.slice(10);

        let leftMatches = [...leftHalf.matchAll(patternForMatches)];
        let rightMatches = [...rightHalf.matchAll(patternForMatches)];

        let bestMatch = 0;
        let bestSymbol = '';

        for (let left of leftMatches) {

            for (let right of rightMatches) {

                if (left[0][0] === right[0][0]) {

                    let currentLength = Math.min(left[0].length, right[0].length);

                    if (currentLength > bestMatch) {

                        bestMatch = currentLength;
                        bestSymbol = left[0][0];

                    }
                }
            }
        }

        if (bestMatch === 10) {

            console.log(`ticket "${ticket}" - 10${bestSymbol} Jackpot!`);


        } else if (bestMatch >= 6) {

            console.log(`ticket "${ticket}" - ${bestMatch}${bestSymbol}`);


        } else {

            console.log(`ticket "${ticket}" - no match`);

        }
    }
}
winingTicket('Cash$$$$$$Ca$$$$$$sh');
winingTicket('$$$$$$$$$$$$$$$$$$$$, aabb  , th@@@@@@eemo@@@@@@ey');
winingTicket('validticketnomatch:(');