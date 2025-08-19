document.getElementById("startBtn").addEventListener("click", function() {
    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;

    
    if (age && Number >= 5 && age && Number <= 12) {
      window.location.href = "kids_dashboard.html"; // Make sure this file exists
    } else if (age >= 13 && age <= 17) {
      window.location.href = "teens_dashboard.html"; // Make sure this file exists
    } else {
      alert("Age must be between 5 and 17.");
    }

  });

  document.getElementById('lexy Ai').addEventListener('click',
    function(){
      document.getElementById('lexy Ai')
    }
  )