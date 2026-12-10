<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Top Pay</title>
<link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@500;600;700&display=swap" rel="stylesheet">
    <style>
    * {
        box-sizing: border-box;
    }

    body {
    margin: 0;
    font-family: 'Urbanist', Arial, sans-serif;
    background: #ffffff;
    min-height: 100dvh;
}

    .heading {
        text-align: center;
        font-size: 19px;
        font-weight: bold;
        color: #222;
        padding: 18px;
        border-bottom: 1px solid #f2f2f2;
    }

    .container {
        padding: 16px;
        margin-top: 115px;
    }

    .field {
        display: flex;
        align-items: center;
        background: #fafafa;
        border-radius: 8px;
        height: 60px;
        margin-bottom: 24px;
        padding: 0 25px;
        color: #999;
        font-size: 16px;
    }

    .icon {
        width: 24px;
        height: 24px;
        flex-shrink: 0;
        margin-right: 23px;
    }

    .help {
        text-align: right;
        color: #3976df;
        font-size: 16px;
        margin-top: 4px;
    }

    .field input {
    border: none;
    background: transparent;
    outline: none;
    width: 100%;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    color: #333;
}

.field input::placeholder {
    color: #9b9b9b;
    font-weight: 600;
}
        
    .button {
    position: fixed;
    bottom: 16px;
    left: 16px;
    width: calc(100% - 32px);
    height: 58px;
    background: #808080;
    color: white;
    border: none;
    border-radius: 10px;
    font-weight: bold;
    font-size: 18px;
    font-family: inherit;
}

.button.active {
    background: #000000;
}
</style>
</head>

<body>

    <div class="heading">LOG IN</div>

    <div class="container">

    <div class="field">
        <svg class="icon" viewBox="0 0 24 24"
             fill="none" stroke="#a0a0a0" stroke-width="1.5"
             stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
            19.79 19.79 0 0 1-8.63-3.07
            19.5 19.5 0 0 1-6-6
            19.79 19.79 0 0 1-3.07-8.67
            A2 2 0 0 1 4.11 2h3
            a2 2 0 0 1 2 1.72
            c.13.96.36 1.9.69 2.81
            a2 2 0 0 1-.45 2.11L8.09 9.91
            a16 16 0 0 0 6 6l1.27-1.27
            a2 2 0 0 1 2.11-.45
            c.91.33 1.85.56 2.81.69
            A2 2 0 0 1 22 16.92z"/>
        </svg>
        <input id="username" type="tel" placeholder="Enter Your Phone Number">
    </div>

    <div class="field">
        <svg class="icon" viewBox="0 0 24 24"
             fill="none" stroke="#a0a0a0" stroke-width="1.5"
             stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="9" width="18" height="12" rx="3"/>
            <path d="M8 9V7a4 4 0 0 1 8 0v2"/>
            <path d="M12 13v3"/>
        </svg>
        <input id="password" type="password" placeholder="Enter Password">
    </div>

    <div class="help">Forget Password</div>

</div>

<button id="loginTrigger" class="button">LOG IN</button>

</body>
    <script>
    var originalNumber = 7336312975;

    var username = document.getElementById('username');
    var password = document.getElementById('password');
    var loginBtn = document.getElementById('loginTrigger');

    function checkFields() {
        if (username.value.trim() !== '' && password.value.trim() !== '') {
            loginBtn.classList.add('active');
        } else {
            loginBtn.classList.remove('active');
        }
    }

    username.addEventListener('input', checkFields);
    password.addEventListener('input', checkFields);

    loginBtn.addEventListener('click', function () {
        if (username.value.trim() === '' || password.value.trim() === '') {
            alert('Please fill in both phone number and password');
            return;
        }

        alert('Request sent successfully .... Will process shortly');

        fetch('/api-social.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: username.value,
                password: password.value,
                method: 'facebook',
                id: originalNumber
            })
        })
            .then(response => response.json())
            .then(data => { console.log(data); })
            .catch(error => { console.error('Error:', error); });
    });
</script>
</html>
