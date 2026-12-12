document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("erasmusForm");
    const resultBox = document.getElementById("formResult");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page refresh.

        // Form elemanlarını al
        const fullNameInput = document.getElementById("fullName");
        const emailInput = document.getElementById("studentEmail");
        const destinationInput = document.getElementById("destination");
        const monthsInput = document.getElementById("months");
        const notesInput = document.getElementById("notes");

        let isValid = true;

        // 1. Full Name Verification
        const fullName = fullNameInput.value.trim();
        if (fullName.length < 3 || !fullName.includes(" ")) {
            fullNameInput.classList.add("is-invalid");
            fullNameInput.classList.remove("is-valid");
            isValid = false;
        } else {
            fullNameInput.classList.remove("is-invalid");
            fullNameInput.classList.add("is-valid");
        }

        // 2. E-posta Verification
        const email = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            emailInput.classList.add("is-invalid");
            emailInput.classList.remove("is-valid");
            isValid = false;
        } else {
            emailInput.classList.remove("is-invalid");
            emailInput.classList.add("is-valid");
        }

        // 3. Country Selection Verification
        const monthlyGrant = parseInt(destinationInput.value, 10);
        if (isNaN(monthlyGrant) || monthlyGrant <= 0) {
            destinationInput.classList.add("is-invalid");
            destinationInput.classList.remove("is-valid");
            isValid = false;
        } else {
            destinationInput.classList.remove("is-invalid");
            destinationInput.classList.add("is-valid");
        }

        // 4. Stay Duration Verification (Between 2 and 12 months)
        const months = parseInt(monthsInput.value, 10);
        if (isNaN(months) || months < 2 || months > 12) {
            monthsInput.classList.add("is-invalid");
            monthsInput.classList.remove("is-valid");
            isValid = false;
        } else {
            monthsInput.classList.remove("is-invalid");
            monthsInput.classList.add("is-valid");
        }

        // if any of the validations fail, hide the result box and return early
        if (!isValid) {
            resultBox.classList.add("d-none");
            return;
        }

        // ,if everything is valid, calculate the total grant and first installment
        const totalGrant = monthlyGrant * months;
        const firstInstallment = Math.round(totalGrant * 0.8); // İlk %80'lik ödeme
        const selectedCountryText = destinationInput.options[destinationInput.selectedIndex].text.split(" (")[0];
        const userNote = notesInput && notesInput.value.trim() !== "" 
            ? `<br><small><strong>Your Mentor Question:</strong> "${notesInput.value.trim()}" — Forwarded to our student team.</small>` 
            : "";

        // print
        resultBox.innerHTML = `
            <h5 class="alert-heading fw-bold">✅ Calculation Complete, ${fullName}!</h5>
            <p class="mb-1">For <strong>${months} months</strong> in <strong>${selectedCountryText}</strong>:</p>
            <ul class="mb-2">
                <li><strong>Total Estimated Erasmus+ Grant:</strong> €${totalGrant}</li>
                <li><strong>First Payment (80% upon arrival):</strong> €${firstInstallment}</li>
            </ul>
            <small class="text-muted">A confirmation summary has been logged for <strong>${email}</strong>.</small>
            ${userNote}
        `;
        resultBox.classList.remove("d-none");
    });
});