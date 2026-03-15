function quizCountdown(){
    quizTime -= 1;
    if (quizTime < 0){
        clearInterval(quizIntervalId)
        resultSummary()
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
    questionTime = 12
    document.getElementById('questionTimer').textContent = "00:12";
    questionIntervalId = setInterval(questionCountdown,1000)
}

function scoreCalculator(){
    const selectedOption = document.querySelector('input[name="mcq"]:checked')
    const currentQuestion = document.getElementsByClassName('question')[0]
    
    if(selectedOption){
        chosenOption[i] = selectedOption.value
        if (selectedOption.value === answerKey[currentQuestion.id]){
            score += 1;
        }
    } else{
        chosenOption[i] = '-'
    }

    i += 1;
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

    if (i==9) {
        nextBtn.classList.add('hidden')
        submitBtn.classList.remove('hidden')
    }

    if (i<10){
        const currentQuestion = document.getElementsByClassName('question')[0];
        currentQuestion.id = questionList[i].id;

        const qText = document.getElementById('qText')
        qText.textContent = `Q${i+1}    ` +questionList[i].qText;

        const optionA = document.querySelector('label[for="optionA"]')
        optionA.textContent = questionList[i].A;

        const optionB = document.querySelector('label[for="optionB"]')
        optionB.textContent = questionList[i].B;

        const optionC = document.querySelector('label[for="optionC"]')
        optionC.textContent = questionList[i].C;

        const optionD = document.querySelector('label[for="optionD"]')
        optionD.textContent = questionList[i].D;

        startQuestionTimer()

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
    scoreCalculator()
    document.getElementById('submitButton').classList.add('hidden');
    document.getElementsByClassName('question')[0].classList.add('hidden');
    document.getElementById('questionTimer').classList.add('hidden');
    clearInterval(questionIntervalId)
    document.getElementById('quizTimer').textContent = "Quiz Time: 00:00"
    clearInterval(quizIntervalId)
    document.getElementById('Result').classList.remove('resultHidden');
    document.getElementById('Result').classList.add('resultActive');    
    const scoreText = document.getElementById('score')
    scoreText.textContent = `${score}`
    for(let i=0;i<10;i++){
        let tick;
        let chosen;

        if (chosenOption[i]==='-'){
            chosen = '-'
        } else {
            chosen = questionList[i][chosenOption[i]]
        }

        if(answerKey[questionList[i].id]===chosenOption[i]){
            tick = '✅';
        }
        else{
            tick= '❌';
        }
        document.getElementById('summary').innerHTML += `<tr><td>${i+1}</td><td>${questionList[i].qText}</td><td>${chosen}</td><td>${questionList[i][answerKey[questionList[i].id]]}</td><td>${tick}</td></tr>`
    }
}

const questionBank = [
    { id: 'q1', qText: "Who is the leader of the Avengers?", A: 'Daredevil', B: 'Hulk', C: 'Captain America', D: 'Spider-Man' },
    { id: 'q2', qText: "What is the name of Thor's hammer?", A: 'Mjolnir', B: 'Stormbreaker', C: 'Gungnir', D: 'Hofund' },
    { id: 'q3', qText: "What is Tony Stark's latest AI in the MCU?", A: 'JARVIS', B: 'FRIDAY', C: 'EDITH', D: 'KAREN' },
    { id: 'q4', qText: "Where does Matt Murdock live?", A: 'Queens', B: 'Hell\'s Kitchen', C: 'Harlem', D: 'Brooklyn' },
    { id: 'q5', qText: "What is Wolverine’s real name?", A: 'Logan', B: 'Victor Creed', C: 'James Howlett', D: 'Wade Wilson' },
    { id: 'q6', qText: "Who is the primary villain in Daredevil S1?", A: 'Kingpin', B: 'Bullseye', C: 'Elektra', D: 'The Hand' },
    { id: 'q7', qText: "Which stone is in the Vision’s forehead?", A: 'Power', B: 'Space', C: 'Time', D: 'Mind' },
    { id: 'q8', qText: "What planet is Thanos from?", A: 'Titan', B: 'Xandar', C: 'Vormir', D: 'Asgard' },
    { id: 'q9', qText: "Which character can talk to fish?", A: 'Aquaman', B: 'Namor', C: 'Triton', D: 'Neptune' },
    { id: 'q10', qText: "What is the name of Peter Quill's ship?", A: 'The Milano', B: 'The Benatar', C: 'The Bowie', D: 'The Ravager' },
    { id: 'q11', qText: "Who is Jessica Jones’ best friend?", A: 'Patsy Walker', B: 'Claire Temple', C: 'Karen Page', D: 'Trish Walker' },
    { id: 'q12', qText: "Which company created the Sentinels?", A: 'Stark Industries', B: 'Trask Industries', C: 'Oscorp', D: 'Roxxon' },
    { id: 'q13', qText: "Who is the Winter Soldier?", A: 'Bucky Barnes', B: 'Steve Rogers', C: 'Sam Wilson', D: 'Helmut Zemo' },
    { id: 'q14', qText: "What is the name of Doctor Strange's cloak?", A: 'Cape of Levitation', B: 'Cloak of Binding', C: 'Cloak of Agamotto', D: 'Mantle of Sorcery' },
    { id: 'q15', qText: "Which team does Luke Cage lead in Netflix?", A: 'The Avengers', B: 'The Defenders', C: 'The Midnight Sons', D: 'X-Men' },
    { id: 'q16', qText: "What is the name of the symbiote in Venom?", A: 'Carnage', B: 'Riot', C: 'Venom', D: 'Toxin' },
    { id: 'q17', qText: "Who created the Fantastic Four?", A: 'Stan Lee & Jack Kirby', B: 'Stan Lee & Steve Ditko', C: 'Bob Kane', D: 'Gerry Conway' },
    { id: 'q18', qText: "What is the name of Shang-Chi's sister?", A: 'Xialing', B: 'Wenwu', C: 'Ying Nan', D: 'Li' },
    { id: 'q19', qText: "What year did the first Iron Man movie come out?", A: '2006', B: '2007', C: '2008', D: '2009' },
    { id: 'q20', qText: "Who is the King of Wakanda?", A: 'Killmonger', B: 'T\'Chaka', C: 'T\'Challa', D: 'M\'Baku' },
    { id: 'q21', qText: "What is the name of the pub in Jessica Jones?", A: 'Alias Investigations', B: 'Josie\'s', C: 'The Bar', D: 'Luke\'s Place' },
    { id: 'q22', qText: "Who is the Silver Surfer's master?", A: 'Thanos', B: 'Galactus', C: 'Mephisto', D: 'Dormammu' },
    { id: 'q23', qText: "Which comic series features the Multiverse of Madness?", A: 'Secret Wars', B: 'House of M', C: 'Infinity Gauntlet', D: 'Dr. Strange' },
    { id: 'q24', qText: "What is Spider-Man's aunt's name?", A: 'May', B: 'Martha', C: 'Peggy', D: 'Betty' },
    { id: 'q25', qText: "Who is the arch-nemesis of Deadpool?", A: 'Ajax', B: 'Cable', C: 'Taskmaster', D: 'Domino' },
    { id: 'q26', qText: "Which Infinity Stone is orange?", A: 'Reality', B: 'Soul', C: 'Power', D: 'Mind' },
    { id: 'q27', qText: "Who is Danny Rand?", A: 'Iron Fist', B: 'Daredevil', C: 'Punisher', D: 'Luke Cage' },
    { id: 'q28', qText: "What is the name of the organization Shield?", A: 'SHIELD', B: 'SWORD', C: 'HYDRA', D: 'AIM' },
    { id: 'q29', qText: "Which mutant can manipulate metal?", A: 'Professor X', B: 'Magneto', C: 'Cyclops', D: 'Beast' },
    { id: 'q30', qText: "Who says I am inevitable?", A: 'Ultron', B: 'Loki', C: 'Thanos', D: 'Red Skull' },
    { id: 'q31', qText: "What is the name of the Black Panther's sister?", A: 'Nakia', B: 'Okoye', C: 'Shuri', D: 'Ramonda' },
    { id: 'q32', qText: "Which actor plays Captain America?", A: 'Chris Hemsworth', B: 'Chris Evans', C: 'Chris Pratt', D: 'Chris Pine' },
    { id: 'q33', qText: "What is the name of the Hulk's alter ego?", A: 'Bruce Banner', B: 'Tony Stark', C: 'Steve Rogers', D: 'Thor' },
    { id: 'q34', qText: "Which hero is also known as the God of Thunder?", A: 'Loki', B: 'Odin', C: 'Thor', D: 'Baldur' },
    { id: 'q35', qText: "Who is the creator of the MCU's multiverse?", A: 'He Who Remains', B: 'Doctor Strange', C: 'Wanda Maximoff', D: 'Thanos' },
    { id: 'q36', qText: "What is the name of the Inhuman city?", A: 'Attilan', B: 'Knowhere', C: 'Sakaar', D: 'Xandar' },
    { id: 'q37', qText: "Which hero possesses a magical Lasso of Truth (DC, but let's test)?", A: 'Wonder Woman', B: 'Black Widow', C: 'Gamora', D: 'Nebula' },
    { id: 'q38', qText: "Who is the villain in Ant-Man (first movie)?", A: 'Yellowjacket', B: 'Kang', C: 'Ultron', D: 'Thanos' },
    { id: 'q39', qText: "What does the 'A' in SHIELD stand for?", A: 'Administration', B: 'Agency', C: 'Alliance', D: 'Assault' },
    { id: 'q40', qText: "Who is the director of the Guardians of the Galaxy movies?", A: 'James Gunn', B: 'Taika Waititi', C: 'Russo Brothers', D: 'Jon Favreau' },
    { id: 'q41', qText: "What is the name of Captain Marvel's cat?", A: 'Goose', B: 'Maverick', C: 'Chewie', D: 'Rocket' },
    { id: 'q42', qText: "Which Infinity Stone did Thanos acquire first in Infinity War?", A: 'Power', B: 'Space', C: 'Reality', D: 'Time' },
    { id: 'q43', qText: "What is the name of the Hawkeye's base in the MCU?", A: 'The Farm', B: 'The Compound', C: 'The Raft', D: 'The Hub' },
    { id: 'q44', qText: "Which Avenger does not have a solo movie?", A: 'Hulk', B: 'Black Widow', C: 'Hawkeye', D: 'Falcon' },
    { id: 'q45', qText: "Who is the main antagonist of Thor: Ragnarok?", A: 'Hela', B: 'Loki', C: 'Malekith', D: 'Surtur' },
    { id: 'q46', qText: "What is the name of the dimension where Dormammu lives?", A: 'Dark Dimension', B: 'Mirror Dimension', C: 'Negative Zone', D: 'Quantum Realm' },
    { id: 'q47', qText: "Who is the founder of Stark Industries?", A: 'Howard Stark', B: 'Tony Stark', C: 'Obadiah Stane', D: 'Edwin Jarvis' },
    { id: 'q48', qText: "What is the name of the substance that gives Black Panther his powers?", A: 'Heart-Shaped Herb', B: 'Vibranium', C: 'Super Soldier Serum', D: 'Gamma Radiation' },
    { id: 'q49', qText: "Which hero uses the bow and arrow?", A: 'Hawkeye', B: 'Black Widow', C: 'Falcon', D: 'War Machine' },
    { id: 'q50', qText: "What is the name of the prison where the Guardians met?", A: 'The Kyln', B: 'The Raft', C: 'The Vault', D: 'The Triskelion' }
];

const answerKey = {
    q1: 'C', q2: 'A', q3: 'C', q4: 'B', q5: 'C',
    q6: 'A', q7: 'D', q8: 'A', q9: 'A', q10: 'A',
    q11: 'D', q12: 'B', q13: 'A', q14: 'A', q15: 'B',
    q16: 'C', q17: 'A', q18: 'A', q19: 'C', q20: 'C',
    q21: 'B', q22: 'B', q23: 'D', q24: 'A', q25: 'A',
    q26: 'B', q27: 'A', q28: 'A', q29: 'B', q30: 'C',
    q31: 'C', q32: 'B', q33: 'A', q34: 'C', q35: 'A',
    q36: 'A', q37: 'A', q38: 'A', q39: 'B', q40: 'A',
    q41: 'A', q42: 'A', q43: 'A', q44: 'C', q45: 'A',
    q46: 'A', q47: 'A', q48: 'A', q49: 'A', q50: 'A'
};

let quizTime = 120;
let questionTime = 12;
let quizIntervalId;
let questionIntervalId;
let shuffled = shuffleArray(questionBank);
let questionList = shuffled.slice(0,10);
let chosenOption = []
let score = 0;
let i = 0;

const quizBtn = document.getElementById('quizButton')
const questionBtn = document.getElementById('questionButton')
const scoreBtn = document.getElementById('scoreButton')
const nextBtn = document.getElementById('nextButton')
const submitBtn = document.getElementById('submitButton')

quizBtn.addEventListener('click',() => {
    document.getElementById('instructions').classList.remove('instructionsActive');
    document.getElementById('instructions').classList.add('instructionsHidden');

    let currentQuestion = document.getElementsByClassName('question')[0];
    currentQuestion.id = questionList[i].id;

    const qText = document.getElementById('qText')
    qText.textContent = `Q${i+1} ` + questionList[i].qText;

    const optionA = document.querySelector('label[for="optionA"]')
    optionA.textContent = questionList[i].A;

    const optionB = document.querySelector('label[for="optionB"]')
    optionB.textContent = questionList[i].B;

    const optionC = document.querySelector('label[for="optionC"]')
    optionC.textContent = questionList[i].C;

    const optionD = document.querySelector('label[for="optionD"]')
    optionD.textContent = questionList[i].D;

    currentQuestion.classList.remove('hidden');

    startQuestionTimer();
})
quizBtn.addEventListener('click',startQuizTimer)
quizBtn.addEventListener('click',() => {
    quizBtn.remove();
})
nextBtn.addEventListener('click',nextQuestion)
submitBtn.addEventListener('click',resultSummary)