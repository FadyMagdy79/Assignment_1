var createCounter = function(init) {
    let presentNumber = init;
    return {
        increment : () => ++presentNumber,
        decrement : () => --presentNumber,
        reset : () => presentNumber = init
    }
};

const counter = createCounter(3);
console.log(counter.increment()); 
console.log(counter.increment());
console.log(counter.decrement()); 
console.log(counter.reset());    
console.log(counter.reset());    
