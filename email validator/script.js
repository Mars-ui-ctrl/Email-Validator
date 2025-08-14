let results = document.getElementById("result");
const Button = document.querySelector(".button");









let result =
{
    "tag": "",
    "free": true,
    "role": false,
    "user": "jitansaw0416",
    "email": "jitansaw0416@gmail.com",
    "score": 0.64,
    "state": "deliverable",
    "domain": "gmail.com",
    "reason": "valid_mailbox",
    "mx_found": true,
    "catch_all": null,
    "disposable": false,
    "smtp_check": true,
    "did_you_mean": "",
    "format_valid": true
};

Button.addEventListener('click', async (e) => {
    e.preventDefault();
    results.innerHTML = '<img src="loading.svg" style="width: 50px; height: 50px; display: block; margin:auto; border-radius:20px">';
    results.style.display = 'block';

    const key = 'ema_live_y3D8OUhyCrzvYiRghrcNqJVsAlV8Das5iYbEYhPM';

    const email = document.getElementById("username").value;
    const url = `https://api.emailvalidation.io/v1/info?apikey=${key}&email=${email}`;

    try {



        let res = await fetch(url);
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }


        result = await res.json();

        results.innerHTML = "";

        for (let key of Object.keys(result)) {

            let value = result[key];
            results.innerHTML += `<div>${key}: ${value}<br></div>`;

        }
    } catch (error) {
        if (!navigator.onLine) {
            results.innerHTML = `<div style="color: red;">Error: Check Internet Connection</div>`;
        } else {
            results.innerHTML = `<div style="color: red;">Error: ${error.message}</div>`;
        }
    }

});





