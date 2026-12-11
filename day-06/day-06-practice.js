function pow(x, n){
    let result = x;

    for (let i = 1; i < n; i++){
        result *= x;
    }
    return result;
}

const x = +prompt('X : ');
const n = +prompt('N : ');

if (n < 1){
    console.log(`Pow ${n} is nt supported, please use positive numbers.`);;
}else {
    console.log(pow(x, n));
}