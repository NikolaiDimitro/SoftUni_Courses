function fruit(fruit, weight, price) {

    let kg = weight / 1000;
    let priceForKg = kg * price;

    console.log(`I need $${priceForKg.toFixed(2)} to buy ${kg.toFixed(2)} kilograms ${fruit}.`);

}
fruit('orange', 2500, 1.80);
fruit('apple', 1563, 2.35);