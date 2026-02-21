const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
counter.innerText = '0';

const updateCounter = () => {
const target = +counter.getAttribute('data-target');
const c = +counter.innerText;
const increment = target / 200;

if(c < target){
counter.innerText = `${Math.ceil(c + increment)}`;
setTimeout(updateCounter, 10);
}else{
counter.innerText = target;
}
};

updateCounter();
});

document.querySelector("#contactForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
        name: form.name.value,
        phone: form.phone.value,
        message: form.message.value
    };

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Message Sent Successfully!");
            form.reset();
        } else {
            alert(result.message);
        }
    } catch (error) {
        alert("Server not connected!");
        console.error(error);
    }
});