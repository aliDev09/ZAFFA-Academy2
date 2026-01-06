function showTab(event, panelId) {
    let tabPanes = document.getElementsByClassName("tab-pane");
    for (let i = 0; i < tabPanes.length; i++) {
        tabPanes[i].classList.remove("selected");
        tabPanes[i].style.height = "0";
    }

    let tabItems = document.getElementsByClassName("tab-item");
    for (let i = 0; i < tabItems.length; i++) {
        tabItems[i].classList.remove("selected");
    }

    const activeTab = document.getElementById(panelId);
    activeTab.classList.add("selected");
    activeTab.style.height = activeTab.scrollHeight + "px"; // Set the exact height
    event.currentTarget.classList.add("selected");
}

// Open the first tab by default
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".tab-item").click();
});

function toggleAccordion(event) {
    const toggleButton = event.currentTarget;
    const content = toggleButton.nextElementSibling;

    toggleButton.classList.toggle("selected"); // Add or remove "selected" class for arrow rotation

    if (content.style.height) {
        content.style.height = null;
        content.style.paddingTop = 0;
        content.style.paddingBottom = 0;
    } else {
        content.style.height = content.scrollHeight + "px";
        content.style.paddingTop = "15px";
        content.style.paddingBottom = "15px";
    }
}