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


