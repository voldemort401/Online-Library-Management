const defaultAccounts = [
    { username: "demo", password: "demo", account_type: "student", mail:"victor@gmail.com"},
    { username: "admin", password: "admin",account_type: "admin" , mail:"admin@library.com"},
]

if ( !JSON.parse(localStorage.getItem("accounts"))){
    localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
}

//const BookRequests = [
//    {Title: "", synopis:"", genre:"", author:"", publisher:"", requested_by:"", days: 0}
//]

//if (!localStorage.getItem("BookRequests")){
//    localStorage.setItem("BookRequests", JSON.stringify(BookRequests));
//}

const accounts =JSON.parse(localStorage.getItem("accounts"));
if (localStorage.getItem("loggedInAs")){
    localStorage.setItem("loggedInAs", "");
}

function checkLogin(){
    const username = document.getElementById("LoginUsername").value;
    const password = document.getElementById("LoginPassword").value;

    for (let index = 0; index < accounts.length; index++) {
        const userAccount = accounts[index];
        if (userAccount.username === username && userAccount.password === password){
            if (username === "admin" && password==="admin"){
                window.location.href="admindashboard.html";
                return;
            }
            window.location.href = "userdashboard.html";
            localStorage.setItem("loggedInAs", userAccount.username);
            return;
        }

        if (index == (accounts.length)-1){
            if (userAccount.username === username && userAccount.password != password){
                document.getElementById("LoginPassword").classList.add('animation-shake');
                document.getElementById("LoginPassword").classList.add('border-danger');
                return;
            }

            if (userAccount.username != username && userAccount.password === password){
                document.getElementById("LoginUsername").classList.add('animation-shake');
                document.getElementById("LoginUsername").classList.add('border-danger');
                return;
            }


            if (userAccount.username != username && userAccount.password != password){
                document.getElementById("LoginUsername").classList.add('animation-shake');
                document.getElementById("LoginUsername").classList.add('border-danger');
                document.getElementById("LoginPassword").classList.add('animation-shake');
                document.getElementById("LoginPassword").classList.add('border-danger');
                return;
            }
        }
    }
}

function CreateAccount(){
    const userName = document.getElementById("NewUserUsername").value;
    const password = document.getElementById("NewUserPassword").value;
    const account_type = document.getElementById("account_type").value;
    const mail = document.getElementById("email").value;

    if (!userName || !password){
        alert("Enter a username and password.");
        return;
    }
    defaultAccounts.push({ username: userName, password: password, account_type: account_type, mail: mail });
    localStorage.setItem("accounts", JSON.stringify(defaultAccounts));
    window.location.href="index.html"
    alert("Account Created Successfully");
}