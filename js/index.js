function price1(){
    let purchaseAmount = Number(document.getElementById("purchaseAmount").value);
    let FinalPrice = purchaseAmount > 100 ? purchaseAmount * 0.8: purchaseAmount > 50 ? purchaseAmount * 0.9 : purchaseAmount;
    if(document.getElementById("hasCoupon").value === "true") FinalPrice *= 0.9;
    document.getElementById("price1").textContent = "Your final price is :" + FinalPrice.toFixed(2);
}