let score = 0;
let currentQuestion = 1;
const totalQuestions = 3;

function nextQuestion(questionNum, questionScore) {
    score += questionScore;
    document.getElementById('question' + questionNum).style.display = 'none';
    currentQuestion++;
    
    if (currentQuestion <= totalQuestions) {
        document.getElementById('question' + currentQuestion).style.display = 'block';
    } else {
        showResult();
    }
}

function showResult() {
    const resultElement = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    
    let message = '';
    if (score <= 10) {
        message = 'Excelente! Suas escolhas de viagem têm um impacto ambiental muito baixo. Continue assim!';
    } else if (score <= 20) {
        message = 'Bom trabalho! Suas viagens têm um impacto ambiental moderado. Pequenas mudanças podem torná-las ainda mais sustentáveis.';
    } else {
        message = 'Há espaço para melhorias! Considere algumas das dicas neste guia para reduzir o impacto ambiental de suas viagens.';
    }
    
    resultText.textContent = message;
    resultElement.style.display = 'block';
}
