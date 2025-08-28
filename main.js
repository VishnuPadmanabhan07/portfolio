const form = document.getElementbyId("contact-form");
form.addEventlistener("submit", formSubmit);

const formSubmit = () => {
    e.preventDefault();
    const formData = new FormData(e.target);

    fetch("https://getform.io/f/apjzpeda", {
        method: "POST",
        body: formData,
        headers: {
            "Accept": "application/json",
        },
    })
        .then(response => console.log(response))
        .catch(error => console.log(error))

    form.reset();
}