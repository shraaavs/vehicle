document
    .getElementById("bookingForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        let pickup =
            document.getElementById("pickup").value.trim();

        let drop =
            document.getElementById("drop").value.trim();

        let msg =
            document.getElementById("bookingMessage");

        if (pickup === "") {
            msg.style.color = "red";
            msg.textContent =
                "Please enter pickup location";
            return;
        }

        if (drop === "") {
            msg.style.color = "red";
            msg.textContent =
                "Please enter drop location";
            return;
        }

        if (
            pickup.toLowerCase() ===
            drop.toLowerCase()
        ) {
            msg.style.color = "red";
            msg.textContent =
                "Pickup and Drop cannot be same";
            return;
        }

        msg.style.color = "green";
        msg.textContent =
            "Ride booked successfully!";

        this.reset();
    });

