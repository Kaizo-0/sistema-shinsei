// CONFIGURAÇÃO DE ACESSO
const SENHA_MESTRE = "tunnelescape"; 
const validCodenames = [
    "outlaw", "zero", "ashen", "pink rabbit", "star", "ksb", "synterion", 
    "luna", "kitsune", "jinx", "hewies", "lynx", "tsuki", "kj-neo", 
    "seven", "nezha", "django", "cherry", "rina", "kurokaze", 
    "ise", "doyi", "nocturne", "phantom", "vorthas", "m.k", "j.one", 
    "yue", "eris", "viggo", "marina", "maxy", "thundrex", "rubyrose", 
    "miya chinen", "narcisism shutter", "evelynn", "akiva", 
    "scarlet viper", "kuro lotus", "lovegood", "d'roy", "shea", 
    "chinês", "serk"
];

const togglePassword = document.querySelector('#togglePassword');
const passwordField = document.querySelector('#password');

togglePassword.addEventListener('click', () => {
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
});

function checkAccess() {
    const codename = document.getElementById('codename').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    if (validCodenames.includes(codename) && password === SENHA_MESTRE) {
        document.getElementById('sound-granted').play();
        startLoading();
    } else {
        document.getElementById('sound-denied').play();
        document.getElementById('error-msg').innerText = "ERRO: ACESSO NEGADO";
    }
}

function startLoading() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('loader-screen').style.display = 'block';

    let progress = 0;
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress-text');

    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 5) + 2; 
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(showContent, 500);
        }
        bar.style.width = progress + '%';
        text.innerText = progress + '%';
    }, 100);
}

function showContent() {
    document.getElementById('loader-screen').style.display = 'none';
    document.getElementById('content-screen').style.display = 'block';
    document.getElementById('matrix-canvas').style.opacity = "0.15"; // Ativa fundo Matrix
    startMatrix();
    document.getElementById('bg-music').play();
}

function toggleMute() {
    const bgMusic = document.getElementById('bg-music');
    bgMusic.muted = !bgMusic.muted;
    document.getElementById('mute-btn').innerText = bgMusic.muted ? "SISTEMA DE ÁUDIO: 🔇" : "SISTEMA DE ÁUDIO: 🔊";
}

// LÓGICA DA CHUVA MATRIX
function startMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%";
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) drops[i] = 1;

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00ff41";
        ctx.font = fontSize + "px arial";

        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(draw, 33);
}

document.addEventListener('keypress', (e) => { if (e.key === 'Enter') checkAccess(); });