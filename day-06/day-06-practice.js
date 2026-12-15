function hello(name='chris'){
    return `Hello ${name}`;
}

console.log(hello('Arun'));
console.log(hello());

(function (name){
    console.log(`Hello ${name}`);
})

('Arundas');




let greet = name => {console.log(`Hello ${name}`)}

greet('Arun');



let add = (a, b) => {return a + b};

let result = add(25, 35);

console.log(result);



let mul = (x, y) => x * y;

console.log(mul(5, 4));



let originals = [1, 2, 3, 4];

let doubled = originals.map(item => item * 2);

console.log(doubled);

