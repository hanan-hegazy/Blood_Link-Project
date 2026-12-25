// Dark mode: works on every page
(function () {
    let icon = document.getElementById("dark-icon");
    if (!icon) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.setAttribute("aria-label", "Toggle dark mode");
        btn.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:2000;width:46px;height:46px;border-radius:50%;border:0;background:#b30000;color:#fff;font-size:20px;cursor:pointer";
        document.body.appendChild(btn);
        icon = btn;
    }
    const isButton = icon.tagName === "BUTTON";
    function apply() {
        const dark = localStorage.getItem("theme") === "dark";
        document.body.classList.toggle("dark-theme", dark);
        if (isButton) icon.textContent = dark ? "☀️" : "🌙";
        else {
            icon.classList.toggle("fa-sun", dark);
            icon.classList.toggle("fa-moon", !dark);
        }
    }
    icon.onclick = function () {
        const dark = document.body.classList.contains("dark-theme");
        localStorage.setItem("theme", dark ? "light" : "dark");
        apply();
    };
    apply();
})();
