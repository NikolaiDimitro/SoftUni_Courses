
function worldTour(arr) {

    let stops = arr.shift();
    let index = 0;

    while (arr[index] !== 'Travel') {

        let [command, ...params] = arr[index].split(':');

        if (command === 'Add Stop') {

            let [indx, string] = params;

            indx = Number(indx);

            if (indx >= 0 && indx < stops.length) {

                stops = stops.split('');
                stops.splice(indx, 0, string);
                stops = stops.join('');

            }

            console.log(stops);

        } else if (command === 'Remove Stop') {

            let [startIndex, endIndex] = params;

            startIndex = Number(startIndex);
            endIndex = Number(endIndex);

            if (startIndex >= 0 && startIndex < stops.length && endIndex >= 0 && endIndex < stops.length && startIndex <= endIndex) {

                stops = stops.split('');
                stops.splice(startIndex, endIndex - startIndex + 1);
                stops = stops.join('');

            }

            console.log(stops);

        } else if (command === 'Switch') {

            let [oldString, newString] = params;

            if (stops.includes(oldString)) {
                stops = stops.split(oldString).join(newString);
            }

            console.log(stops);

        }

        index++;

    }

    console.log(`Ready for world tour! Planned stops: ${stops}`);

}
worldTour(["Hawai::Cyprys-Greece",
    "Add Stop:7:Rome",
    "Remove Stop:11:16",
    "Switch:Hawai:Bulgaria",
    "Travel"]);
worldTour(["Albania:Bulgaria:Cyprus:Deuchland",
    "Add Stop:3:Nigeria",
    "Remove Stop:4:8",
    "Switch:Albania: Azərbaycan",
    "Travel"]);