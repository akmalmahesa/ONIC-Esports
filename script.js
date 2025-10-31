document.getElementById("infoBtn").addEventListener("click", function () {
    alert("Itsss ONIC time!!!");
});

document.getElementById("joinForm").addEventListener("submit", function (e) {
    e.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("Isi data nya dulu yaa!");
    } else {
        alert(`Selamat bergabung menjadi SONIC, ${name}.`);
        this.reset();
    }
});
