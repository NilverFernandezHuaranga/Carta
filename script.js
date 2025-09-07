// Função para abrir e fechar o envelope
function abrirEnvelope() {
  const envelope = document.getElementById('envelope');
  envelope.classList.toggle('aberto');
}

// Função para gerar corações flutuantes no fundo
function gerarCoracoes() {
  const backgroundHearts = document.querySelector('.background-hearts');
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('span');
    heart.textContent = '💖';  // Emoji de coração
    heart.style.left = `${Math.random() * 100}%`;  // Posição aleatória
    heart.style.animationDelay = `${Math.random() * 5}s`;  // Atraso aleatório para animação
    heart.style.fontSize = `${Math.random() * 15 + 10}px`;  // Tamanho aleatório do coração
    backgroundHearts.appendChild(heart);
  }
}

// Chama a função para gerar corações flutuantes assim que a página carrega
document.addEventListener('DOMContentLoaded', () => {
  gerarCoracoes();
});