function dayInAMonth(month, year) {

    let date = new Date(year, month, 0);
    console.log(date.getDate());

}
dayInAMonth(1, 2012);
dayInAMonth(2, 2021);