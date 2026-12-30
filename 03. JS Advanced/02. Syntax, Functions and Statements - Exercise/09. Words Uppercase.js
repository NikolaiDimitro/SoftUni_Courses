function wordsUppercase(str) {

    let arr = str.match(/\w+/g);
    console.log(arr.map(word => word.toUpperCase()).join(', '));

}
wordsUppercase('Hi, how are you?');
wordsUppercase('hello');