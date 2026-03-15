// setInterval(callback, delay): This starts the timer. It executes a function repeatedly at every specified interval (in milliseconds).
// clearInterval(intervalID): This stops the timer. Without this, your interval will run forever (or until the page closes), which can cause memory leaks.

function quizCountdown(){
    quizTime -= 1;
    if (quizTime < 0){
        clearInterval(quizIntervalId)
    } else {
        let mins = Math.floor(quizTime/60);
        let secs = quizTime%60;
        const quizTimer = document.getElementById('quizTimer');
        quizTimer.textContent = `Time: ${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }

}

function startQuizTimer(){
    quizCountdown()
    quizIntervalId = setInterval(quizCountdown,1000);
}

function questionCountdown(){
    questionTime -= 1;
    if (questionTime < 0){
        clearInterval(questionIntervalId)
        nextQuestion()
    } else {
        let mins = Math.floor(questionTime/60);
        let secs = questionTime%60;
        const questionTimer = document.getElementById('questionTimer');
        questionTimer.textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }
}

function startQuestionTimer(){
    clearInterval(questionIntervalId)
    questionTime = 30
    document.getElementById('questionTimer').textContent = "00:30";
    questionIntervalId = setInterval(questionCountdown,1000)
}

function scoreCalculator(){
    const selectedOption = document.querySelector('input[name="mcq"]:checked');
    const currentQuestion = document.getElementsByClassName('question')[0]
    if(selectedOption){
        if (selectedOption.value === answerKey[currentQuestion.id]){
            score += 1;
        }
    }
}

function clearRadioButtons() {
    const options = document.querySelectorAll(`input[name="mcq"]`);
    
    options.forEach(radio => {
        radio.checked = false;
    });
}

function nextQuestion(){
    scoreCalculator()
    clearRadioButtons()

    if (i<10){
        const currentQuestion = document.getElementsByClassName('question')[0];
        currentQuestion.id = questionList[i].id;

        const qText = document.getElementById('qText')
        qText.textContent = `Q${i+1}    ` +questionList[i].qText;

        const optionA = document.querySelector('label[for="optionA"]')
        optionA.textContent = questionList[i].optionA;

        const optionB = document.querySelector('label[for="optionB"]')
        optionB.textContent = questionList[i].optionB;

        const optionC = document.querySelector('label[for="optionC"]')
        optionC.textContent = questionList[i].optionC;

        const optionD = document.querySelector('label[for="optionD"]')
        optionD.textContent = questionList[i].optionD;

        startQuestionTimer()

        i+=1;
    } else {
        resultSummary()
    }

    
}

function shuffleArray(array){
    for (let i=array.length-1;i>0;i--){
        let j = Math.floor(Math.random()*(i+1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

function resultSummary(){
    document.getElementsByClassName('question')[0].classList.add('hidden');
    document.getElementById('quizTimer').add('hidden');
    document.getElementById('questionTimer').add('hidden');
    document.getElementsByClassName('Result')[0].remove('hidden')
    const scoreText = document.getElementById('Score')
    scoreText.textContent = `${score}`
}

const questionBank = [
    { id: 'q1', qText: "Who is the leader of the Avengers?", optionA: 'Daredevil', optionB: 'Hulk', optionC: 'Captain America', optionD: 'Spider-Man' },
    { id: 'q2', qText: "What is the name of Thor's hammer?", optionA: 'Mjolnir', optionB: 'Stormbreaker', optionC: 'Gungnir', optionD: 'Hofund' },
    { id: 'q3', qText: "What is Tony Stark's latest AI in the MCU?", optionA: 'JARVIS', optionB: 'FRIDAY', optionC: 'EDITH', optionD: 'KAREN' },
    { id: 'q4', qText: "Where does Matt Murdock live?", optionA: 'Queens', optionB: 'Hell\'s Kitchen', optionC: 'Harlem', optionD: 'Brooklyn' },
    { id: 'q5', qText: "What is Wolverine’s real name?", optionA: 'Logan', optionB: 'Victor Creed', optionC: 'James Howlett', optionD: 'Wade Wilson' },
    { id: 'q6', qText: "Who is the primary villain in Daredevil S1?", optionA: 'Kingpin', optionB: 'Bullseye', optionC: 'Elektra', optionD: 'The Hand' },
    { id: 'q7', qText: "Which stone is in the Vision’s forehead?", optionA: 'Power', optionB: 'Space', optionC: 'Time', optionD: 'Mind' },
    { id: 'q8', qText: "What planet is Thanos from?", optionA: 'Titan', optionB: 'Xandar', optionC: 'Vormir', optionD: 'Asgard' },
    { id: 'q9', qText: "Which character can talk to fish?", optionA: 'Aquaman', optionB: 'Namor', optionC: 'Triton', optionD: 'Neptune' },
    { id: 'q10', qText: "What is the name of Peter Quill's ship?", optionA: 'The Milano', optionB: 'The Benatar', optionC: 'The Bowie', optionD: 'The Ravager' },
    { id: 'q11', qText: "Who is Jessica Jones’ best friend?", optionA: 'Patsy Walker', optionB: 'Claire Temple', optionC: 'Karen Page', optionD: 'Trish Walker' },
    { id: 'q12', qText: "Which company created the Sentinels?", optionA: 'Stark Industries', optionB: 'Trask Industries', optionC: 'Oscorp', optionD: 'Roxxon' },
    { id: 'q13', qText: "Who is the Winter Soldier?", optionA: 'Bucky Barnes', optionB: 'Steve Rogers', optionC: 'Sam Wilson', optionD: 'Helmut Zemo' },
    { id: 'q14', qText: "What is the name of Doctor Strange's cloak?", optionA: 'Cape of Levitation', optionB: 'Cloak of Binding', optionC: 'Cloak of Agamotto', optionD: 'Mantle of Sorcery' },
    { id: 'q15', qText: "Which team does Luke Cage lead in Netflix?", optionA: 'The Avengers', optionB: 'The Defenders', optionC: 'The Midnight Sons', optionD: 'X-Men' },
    { id: 'q16', qText: "What is the name of the symbiote in Venom?", optionA: 'Carnage', optionB: 'Riot', optionC: 'Venom', optionD: 'Toxin' },
    { id: 'q17', qText: "Who created the Fantastic Four?", optionA: 'Stan Lee & Jack Kirby', optionB: 'Stan Lee & Steve Ditko', optionC: 'Bob Kane', optionD: 'Gerry Conway' },
    { id: 'q18', qText: "What is the name of Shang-Chi's sister?", optionA: 'Xialing', optionB: 'Wenwu', optionC: 'Ying Nan', optionD: 'Li' },
    { id: 'q19', qText: "What year did the first Iron Man movie come out?", optionA: '2006', optionB: '2007', optionC: '2008', optionD: '2009' },
    { id: 'q20', qText: "Who is the King of Wakanda?", optionA: 'Killmonger', optionB: 'T\'Chaka', optionC: 'T\'Challa', optionD: 'M\'Baku' },
    { id: 'q21', qText: "What is the name of the pub in Jessica Jones?", optionA: 'Alias Investigations', optionB: 'Josie\'s', optionC: 'The Bar', optionD: 'Luke\'s Place' },
    { id: 'q22', qText: "Who is the Silver Surfer's master?", optionA: 'Thanos', optionB: 'Galactus', optionC: 'Mephisto', optionD: 'Dormammu' },
    { id: 'q23', qText: "Which comic series features the Multiverse of Madness?", optionA: 'Secret Wars', optionB: 'House of M', optionC: 'Infinity Gauntlet', optionD: 'Dr. Strange' },
    { id: 'q24', qText: "What is Spider-Man's aunt's name?", optionA: 'May', optionB: 'Martha', optionC: 'Peggy', optionD: 'Betty' },
    { id: 'q25', qText: "Who is the arch-nemesis of Deadpool?", optionA: 'Ajax', optionB: 'Cable', optionC: 'Taskmaster', optionD: 'Domino' },
    { id: 'q26', qText: "Which Infinity Stone is orange?", optionA: 'Reality', optionB: 'Soul', optionC: 'Power', optionD: 'Mind' },
    { id: 'q27', qText: "Who is Danny Rand?", optionA: 'Iron Fist', optionB: 'Daredevil', optionC: 'Punisher', optionD: 'Luke Cage' },
    { id: 'q28', qText: "What is the name of the organization Shield?", optionA: 'SHIELD', optionB: 'SWORD', optionC: 'HYDRA', optionD: 'AIM' },
    { id: 'q29', qText: "Which mutant can manipulate metal?", optionA: 'Professor X', optionB: 'Magneto', optionC: 'Cyclops', optionD: 'Beast' },
    { id: 'q30', qText: "Who says I am inevitable?", optionA: 'Ultron', optionB: 'Loki', optionC: 'Thanos', optionD: 'Red Skull' }
];

const answerKey = {
    q1: 'C',
    q2: 'A',
    q3: 'A',
    q4: 'B',
    q5: 'C',
    q6: 'A',
    q7: 'D',
    q8: 'A',
    q9: 'B',
    q10: 'A',
    q11: 'D',
    q12: 'B',
    q13: 'A',
    q14: 'A',
    q15: 'B',
    q16: 'C',
    q17: 'A',
    q18: 'A',
    q19: 'C',
    q20: 'C',
    q21: 'B',
    q22: 'B',
    q23: 'A',
    q24: 'A',
    q25: 'A',
    q26: 'B',
    q27: 'A',
    q28: 'A',
    q29: 'B',
    q30: 'C'
};

let quizTime = 300;
let questionTime = 30;
let quizIntervalId;
let questionIntervalId;
let shuffled = shuffleArray(questionBank);
let questionList = shuffled.slice(0,10);
let score = 0;
let i = 0;

const quizBtn = document.getElementById('quizButton')
const questionBtn = document.getElementById('questionButton')
const scoreBtn = document.getElementById('scoreButton')
const nextBtn = document.getElementById('nextButton')
const submitBtn = document.getElementById('submitButton')


quizBtn.addEventListener('click',() => {
    let currentQuestion = document.getElementsByClassName('question')[0];
    currentQuestion.id = questionList[i].id;

    const qText = document.getElementById('qText')
    qText.textContent = `Q${i+1}    ` +questionList[i].qText;

    const optionA = document.querySelector('label[for="optionA"]')
    optionA.textContent = questionList[i].optionA;

    const optionB = document.querySelector('label[for="optionB"]')
    optionB.textContent = questionList[i].optionB;

    const optionC = document.querySelector('label[for="optionC"]')
    optionC.textContent = questionList[i].optionC;

    const optionD = document.querySelector('label[for="optionD"]')
    optionD.textContent = questionList[i].optionD;

    currentQuestion.classList.remove('hidden');
    i+=1;

    startQuestionTimer();
})
quizBtn.addEventListener('click',startQuizTimer)
quizBtn.addEventListener('click',() => {
    quizBtn.remove();
})
nextBtn.addEventListener('click',nextQuestion)