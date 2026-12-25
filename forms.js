// Front-end demo: handles forms that have no backend yet
document.addEventListener("submit", function (e) {
    if (e.defaultPrevented) return; // the page already handles this form
    e.preventDefault();
    const form = e.target;
    const msg = document.createElement("div");
    msg.textContent = "✅ Submitted successfully (demo)";
    msg.style.cssText = "position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:3000;background:#198754;color:#fff;padding:12px 24px;border-radius:8px";
    document.body.appendChild(msg);
    setTimeout(function () {
        msg.remove();
        if (form.dataset.next) location.href = form.dataset.next;
    }, 1500);
    if (!form.dataset.next) form.reset();
});
