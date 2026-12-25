// Back arrow for inner pages: returns to the previously opened page
(function () {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerHTML = "&#8592;";
    btn.title = "Back";
    btn.setAttribute("aria-label", "Back");
    const bar = document.querySelector("header.navbar, nav.navbar");
    const side = document.querySelector(".sidebar");
    btn.style.cssText = "position:" + (bar || side ? "absolute" : "fixed") + ";top:12px;left:12px;z-index:2000;width:40px;height:40px;border-radius:50%;border:2px solid #fff;background:#8B0000;color:#fff;font-size:22px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)";
    btn.onclick = function () {
        // document.referrer is empty for local files, so rely on history only
        if (history.length > 1) history.back();
        else location.href = "index.html";
    };
    // keep the arrow from covering the navbar brand or sidebar title
    if (bar) bar.style.paddingLeft = "64px";
    else if (side) side.style.paddingTop = "64px";
    document.body.appendChild(btn);
})();
