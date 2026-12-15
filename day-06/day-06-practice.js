function hello(name='chris'){
    return `Hello ${name}`;
}

console.log(hello('Arun'));
console.log(hello());

(function (name){
    alert(`Hello ${name}`);
})

('Arundas');