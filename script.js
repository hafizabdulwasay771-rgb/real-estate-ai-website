console.log("script.js loaded successfully");const form = document.getElementById("leadForm");

function scrollToProperties() {
    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });
}

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        city: document.getElementById("city").value,
        property_type: document.getElementById("property_type").value,
        budget: document.getElementById("budget").value,
        purpose: document.getElementById("purpose").value,
        timeline: document.getElementById("timeline").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch("https://abdulwasay123agents.app.n8n.cloud/webhook/real-estate-lead", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            alert("✅ Inquiry submitted successfully!");
            form.reset();
        } else {
            alert("❌ Something went wrong.");
        }

    } catch (error) {
        console.error("Error:", error);
        alert("❌ Unable to connect to the server.");
    }

});