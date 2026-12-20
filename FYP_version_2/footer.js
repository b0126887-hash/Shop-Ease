    fetch("footer.html")
        .then(r => r.text())
        .then(data => document.getElementById("footer").innerHTML = data);