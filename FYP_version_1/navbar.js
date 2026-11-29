
    function toggleMenu(){
        var menu = document.getElementById("section2");

        if(menu.style.display === "flex"){
            menu.style.display = "none";
        } else {
            menu.style.display = "flex";
        }
    }

        fetch("navbar.html")
        .then(r => r.text())
        .then(data => document.getElementById("navbar").innerHTML = data);