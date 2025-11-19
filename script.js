function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

function displayCookie() {
    let cookieValue = getCookie("userAcceptedCookies");
    document.getElementById("cookieDisplay").innerHTML =
        "Cookie Value: " + (cookieValue || "(none yet)");
}

document.getElementById("acceptBtn").addEventListener("click", function() {
    setCookie("userAcceptedCookies", "yes", 7);
    document.getElementById("cookiePopup").style.display = "none";
    displayCookie();
});

document.getElementById("cookiePopup").style.display = "block";

displayCookie();
