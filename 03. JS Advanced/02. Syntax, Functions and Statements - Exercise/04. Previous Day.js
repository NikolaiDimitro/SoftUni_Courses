function previousDay(years, months, days) {

    let date = new Date(years, months - 1, days -1);
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();

    console.log(`${year}-${month}-${day}`);

}
previousDay(2016, 9, 30);
previousDay(2015, 5, 10);