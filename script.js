// Gerenciador do Olhinho
const togglePassword = document.querySelector('#togglePassword');
const passwordField = document.querySelector('#password');

togglePassword.addEventListener('click', () => {
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
    togglePassword.textContent = type === 'password' ? '👁️' : '🕶️';
});

function checkAccess() {
    const codename = document.getElementById('codename').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    
    // Lista de Codinomes Autorizados
    const validCodenames = ["outlaw", "zero", "kyuukky", "ashen", "pink rabbit", "star", "ksb", "synterion", "luna", "kitsune", "kaze", "jinx", "solvain", "mu'du", "kinesis", "zeldris", "hewies", "lynx", "tsuki", "kj-neo", "seven", "hades", "nezha", "django", "berserker", "cherry", "rina", "kurokaze", "max verstapen", "harriet", "suki-metal", "ise", "dama de la noche", "saturno", "doyi", "nocturne", "phantom", "fuchs", "warner", "dex", "vorthas", "ghost", "hachi", "m.k", "j.one", "yue", "eris", "viggo", "marina"];

    if (validCodenames.includes(codename) && password === "shinseidriftcircuit") {
        document.getElementById('sound-granted').play();
        startLoading();
    } else {
        document.getElementById('sound-denied').play();
        const container = document.querySelector('.container');
        container.classList.add('shake');
        setTimeout(() => container.classList.remove('shake'), 400);
        document.getElementById('error-msg').innerText = "IDENTIDADE INVÁLIDA";
    }
}

function startLoading() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('loader-screen').style.display = 'block';

    let progress = 0;
    const bar = document.getElementById('progress-bar');
    const text = document.getElementById('progress-text');

    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 2; 
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(showContent, 600);
        }
        bar.style.width = progress + '%';
        text.innerText = progress + '%';
    }, 140);
}

function showContent() {
    document.getElementById('loader-screen').style.display = 'none';
    document.getElementById('content-screen').style.display = 'block';
    
    const bgMusic = document.getElementById('bg-music');
    bgMusic.play().catch(e => console.log("Navegador bloqueou áudio automático."));
}

// Atalho Tecla Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkAccess();
});