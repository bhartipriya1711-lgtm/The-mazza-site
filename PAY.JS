    const quantity = document.getElementById("quantity");
    const totalPrice = document.getElementById("totalPrice");
    const qtyText = document.getElementById("qtyText");

    const drinkPrice = 80;
    const deliveryCharge = 20;

    quantity.addEventListener("change", updatePrice);

    function updatePrice(){
      let qty = parseInt(quantity.value);

      qtyText.innerText = qty;

      let total = (qty * drinkPrice) + deliveryCharge;

      totalPrice.innerText = "₹" + total;
    }

    // PAYMENT OPTION TOGGLE
    const paymentRadios = document.querySelectorAll('input[name="payment"]');

    paymentRadios.forEach(radio => {
      radio.addEventListener("change", function(){

        document.getElementById("upiBox").style.display = "none";
        document.getElementById("gpayBox").style.display = "none";
        document.getElementById("codBox").style.display = "none";

        if(this.value === "upi"){
          document.getElementById("upiBox").style.display = "block";
        }

        if(this.value === "gpay"){
          document.getElementById("gpayBox").style.display = "block";
        }

        if(this.value === "cod"){
          document.getElementById("codBox").style.display = "block";
        }

      });
    });

    // PAYMENT FUNCTION
    function makePayment(){

      let name = document.getElementById("name").value;
      let phone = document.getElementById("phone").value;
      let address = document.getElementById("address").value;

      let paymentMethod = document.querySelector('input[name="payment"]:checked');

      if(name === "" || phone === "" || address === ""){
        alert("Please fill all customer details");
        return;
      }

      if(!paymentMethod){
        alert("Please select payment method");
        return;
      }

      // UPI Validation
      if(paymentMethod.value === "upi"){
        let upiId = document.getElementById("upiId").value;

        if(upiId === ""){
          alert("Please enter UPI ID");
          return;
        }
      }

      // SIMULATED PAYMENT
      const button = document.querySelector(".pay-btn");

      button.innerHTML = "Processing...";
      button.disabled = true;

      setTimeout(() => {

        button.innerHTML = "Payment Completed";

        document.getElementById("successMsg").style.display = "block";

      }, 2500);

    }