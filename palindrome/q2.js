(function() {
  function cleanInput(str) {
    var text = "";
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (c >= "0" && c <= "9") {
        text += c;
      }
    }
    return text;
  }

  function isPalindrome(s) {
    var left = 0;
    var right = s.length - 1;
    while (left < right) {
      if (s[left] !== s[right]) {
        return false;
      }
      left++;
      right--;
    }
    return true;
  }

  var input = document.getElementById("numInput");
  var button = document.getElementById("checkBtn");
  var status = document.getElementById("status");

  button.addEventListener("click", function() {
    var value = cleanInput(input.value);
    if (value.length === 0) {
      status.textContent = "Enter numbers";
      return;
    }
    var result = isPalindrome(value);
    status.textContent = result ? "Palindrome" : "Not a palindrome";
  });
})();
