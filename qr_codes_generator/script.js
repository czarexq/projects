let api = "https://api.qrserver.com/v1/create-qr-code/?size=350x350&data="
let user_text = document.getElementById("user_text");
let qr_img = document.getElementById("qr_img")
let link = document.getElementById("download_link");
function generate() {
    if (user_text.value != "") {
        qr_img.src = api+user_text.value;
    }
    else {
        qr_img.src = "";
    }
}