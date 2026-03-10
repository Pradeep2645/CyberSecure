function checkQuiz(){

let score = 0;

// total questions
let total = 15;

for(let i = 1; i <= total; i++){

let answers = document.getElementsByName("q"+i);

for(let j = 0; j < answers.length; j++){

if(answers[j].checked){

if(answers[j].value == "correct"){
score++;
}

}

}

}

let result = document.getElementById("result");

result.innerHTML = "Your Score: " + score + " / " + total;

if(score >= 12){
result.innerHTML += "<br>Excellent! You have strong cybersecurity knowledge.";
}
else if(score >= 8){
result.innerHTML += "<br>Good! But you can improve.";
}
else{
result.innerHTML += "<br>You should learn more about cybersecurity.";
}

}