(function() {
  function toNumber(x) {
    var n = parseFloat(x);
    if (isNaN(n)) {
      return 0;
    }
    return n;
  }

  var subtotal = document.getElementById("sub");
  var percent = document.getElementById("pct");
  var button = document.getElementById("calc");
  var total = document.getElementById("total");

  button.addEventListener("click", function() {
    var s = toNumber(subtotal.value);
    var p = toNumber(percent.value);
    var totalAmount = s * (1 + p / 100);
    total.textContent = totalAmount.toFixed(2);
  });
})();
