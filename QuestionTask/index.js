document.getElementById("form-Quiz").addEventListener("submit",function(e){
    e.preventDefault();

    const question = document.getElementById("question").value.trim();
    const answer1 = document.getElementById("ans1").value.trim();
    const answer2 = document.getElementById("ans2").value.trim();

    const e1 = document.getElementById("error1");
    const e2 = document.getElementById("error2");
    const e3 = document.getElementById("error3");

    e1.textContent = "";
    e2.textContent = "";
    e3.textContent = "";

    let valid = true;

    if(!question){
        e1.textContent = "Question fill are required "
        valid = false
    }
    if(!answer1){
        e2.textContent = "answer1 are required"
        valid = false
    }
    if(!answer2){
        e3.textContent = "answer2 are required"
        valid = false
    }

    if(valid){
        const li = document.createElement("li");
        li.innerHTML = `<strong>Q:</strong> ${question} <br> <strong>Answer1</strong> ${answer1} <br> <strong>Answer2</strong> ${answer2}`
        document.getElementById("quiz-list").append(li);

        document.getElementById("form-Quiz").reset();
    }

})