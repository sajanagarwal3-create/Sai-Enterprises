
function enquiry(product) {

    let phone = "917597412346";

    let message = "Hello SAI ENTERPRISES, " +
        "I am interested in purchasing " +
        product +
        " in wholesale quantity. Please share the price details.";

    let url = "https://web.whatsapp.com/send/?phone=" +
        phone +
        "&text=" + encodeURIComponent(message);

    window.open(url, "_blank");

}
