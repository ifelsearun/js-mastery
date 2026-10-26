// Task 2: Shopping Discount Calculator

let userInput = prompt("Enter purchase amount : ");

if (userInput === null || userInput.trim() === ""){
    console.log("Invalid input. Please enter a purchase amount!");
}else {

    let purchaseAmount = Number(userInput);

    if (!Number.isFinite(purchaseAmount) || purchaseAmount < 0){
        console.log("Enter a valid amount!");
    }else if (purchaseAmount === 0){
        console.log("ohh ohhh! \nPurchase something to get a discount.");
    }else {

        let discount = 0;

        if(purchaseAmount < 1000) {
            discount = 0;
        } else if (purchaseAmount < 3000) {
            discount = 10;
        } else if (purchaseAmount < 5000) {
            discount = 20;
        } else {
            discount = 30;
        }


        let discountAmount = (purchaseAmount * discount)/ 100;
        let finalPrice = purchaseAmount - discountAmount;

        console.log(`Purchase Amount : ₹${purchaseAmount.toFixed(2)}`);
        console.log(`Discount : ${discount.toFixed(2)}%`);
        console.log(`You save : ₹${discountAmount.toFixed(2)}`);
        console.log(`Final price : ₹${finalPrice.toFixed(2)}`);
        console.log("Have a great day.\ncome again!");
    }
}


