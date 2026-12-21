function destinationMapper(destination) {

    let pattern = /([=\/])([A-Z][A-Za-z]{2,})\1/gm
    let exec = pattern.exec(destination);
    let destinationArr = [];
    let sum = 0;

    while (exec !== null) {

        destinationArr.push(exec[2]);
        sum += exec[2].length;
        exec = pattern.exec(destination);

    }

    console.log(`Destinations: ${destinationArr.join(', ')}`);
    console.log(`Travel Points: ${sum}`);

}
destinationMapper("=Hawai=/Cyprus/=Invalid/invalid==i5valid=/I5valid/=i=");
destinationMapper("ThisIs some InvalidInput");