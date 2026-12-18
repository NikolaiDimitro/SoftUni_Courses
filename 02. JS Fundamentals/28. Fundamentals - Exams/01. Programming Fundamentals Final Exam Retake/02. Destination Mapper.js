function destinationMapper(arr) {

    let destinations = arr.shift();
    let sum = 0;
    let destinasionsArr = [];

    let pattern = /(=|\/)(?<first>[A-Z][A-Za-z]{2,})\1/gm;
    let exec = pattern.exec(destinations);

    while (exec !== null) {

        destinasionsArr.push(exec.groups.first);
        sum += exec.groups.first.length;
        exec = pattern.exec(destinations);

    }

    console.log(`Destinations: ${destinasionsArr.join(', ')}`);
    console.log(`Travel Points: ${sum}`);

}
destinationMapper(['=Hawai=/Cyprus/=Invalid/invalid==i5valid=/I5valid/=i=']);
destinationMapper(['ThisIs some InvalidInput']);