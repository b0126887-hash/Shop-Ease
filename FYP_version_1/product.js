let old = document.querySelector("#pictures_1 img");
    old.style.border = "2px solid #059669";

    function show(img) {
        document.querySelector("#main_picture img").src = img.src;

        old.style.border = "1px solid #D8EDE4";
        img.style.border = "2px solid #059669";

        old = img;
    }

    function plus() {
        let q = document.getElementById("qty");
        if (q.value < 10) {
            q.value = Number(q.value) + 1;
        }
    }

    function minus() {
        let q = document.getElementById("qty");
        if (q.value > 1) {
            q.value = Number(q.value) - 1;
        }
    }

document.getElementById("cart_btn").addEventListener("click", function () {
    var id = this.dataset.id;
    var p = products[id];

    addToCart({
        id: id,
        name: p.name,
        price: p.price,
        img: p.img,
        qty: Number(document.getElementById("qty").value)
    });
    location.href = "cart.html";
});