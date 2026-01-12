const searchInput = document.querySelector("input");
const listItems = document.querySelectorAll("ul li");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    listItems.forEach(function (item) {
        const text = item.textContent.toLowerCase();

        if (text.includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});