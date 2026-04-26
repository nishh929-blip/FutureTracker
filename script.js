let user = {};
function login(){
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if(email && pass){
        user.email = email;
        goTo('profile',40);
    } else {
        alert("Enter valid details!");
    }
}
function analyze(){
    document.getElementById("profileData").innerText =
        "Name: " + user.name + 
        " | Age: " + user.age + 
        " | College: " + user.college +
        " | Email: " + user.email;
}

function savePersonal(){
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let college = document.getElementById("college").value;

    if(name && age && college){
        user.name = name;
        user.age = age;
        user.college = college;
        goTo('profile',50);
    } else {
        alert("Fill all details!");
    }
}
function goTo(page, progress){
    document.querySelectorAll('.container').forEach(p => p.classList.add('hidden'));
    document.getElementById(page).classList.remove('hidden');
    document.getElementById("progressBar").style.width = progress + "%";
}

function login(){
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if(email && pass){
        user.email = email;
        goTo('profile',40);
    } else {
        alert("Enter valid details!");
    }
}

function nextPage(){
    let t = document.getElementById("tenth").value;
    let tw = document.getElementById("twelfth").value;

    if(t && tw){
        goTo('interest',70);
    } else {
        alert("Fill required fields!");
    }
}

function analyze(){
    goTo('loading',90);

    setTimeout(() => {

        let t = parseFloat(document.getElementById("tenth").value);
        let tw = parseFloat(document.getElementById("twelfth").value);
        let cg = parseFloat(document.getElementById("cgpa").value) || 0;
        let domain = document.getElementById("domain").value;

        let score = (t + tw + cg*10)/3;

        let result = "";
        let roadmap = [];

        if(score > 80) result = "🔥 High Performer";
        else if(score > 60) result = "👍 Average";
        else result = "⚠️ Improve basics";

        if(domain === "AI / ML"){
            roadmap = ["Python","Maths","ML","Deep Learning"];
        } else if(domain === "Web Development"){
            roadmap = ["HTML","CSS","JS","React"];
        } else if(domain === "Cybersecurity"){
            roadmap = ["Networking","Linux","Ethical Hacking"];
        } else if(domain === "App Development"){
            roadmap = ["Java/Kotlin","Android","Firebase"];
        } else {
            roadmap = ["Python","Pandas","Data Analysis"];
        }

        document.getElementById("analysisText").innerText =
            "Score: " + score.toFixed(1) + " → " + result;

        let list = document.getElementById("roadmap");
        list.innerHTML = "";
        roadmap.forEach(r=>{
            let li = document.createElement("li");
            li.innerText = r;
            list.appendChild(li);
        });

        goTo('result',100);

    },1500);
}

function restart(){
    goTo('home',0);
}