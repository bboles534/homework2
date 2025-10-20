(function() {
  function reverseString(str) {
    var output = "";
    for (var i = str.length - 1; i >= 0; i--) {
      output += str[i];
    }
    return output;
  }

  var input = document.getElementById("textInput");
  var button = document.getElementById("btn");
  var result = document.getElementById("result");

  button.addEventListener("click", function() {
    var value = input.value;
    var reversed = reverseString(value);
    result.textContent = reversed;
  });
})();
