document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const formData = {
        fullName: e.target.fullName.value,
        phoneNumber: e.target.phoneNumber.value,
        treatment: e.target.treatment.value,
        message: e.target.message.value
    };

    fetch("https://script.google.com/macros/s/AKfycbxjZHmveLAzHD-CrBwgWwwbBsIUPblqTyWD-txlvsMEuOLBGDPaQ6x3zxTb4U0JleJQuQ/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    })
    .then(() => {
        document.getElementById("successMessage").classList.remove("d-none");
        e.target.reset();
        setTimeout(() => {
          document.getElementById("successMessage").classList.add("d-none");
        }, 5000);
    })
    .catch(err => alert("Error: " + err));
});

// Add 3D effect to Buy and Book Now buttons
document.querySelectorAll('#products .btn-gold, #pricing .btn-gold').forEach(button => {
    button.addEventListener('click', function() {
        this.classList.toggle('active-3d');
    });
});
