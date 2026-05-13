// ==================== 全局变量 ====================
let score = 0;
let time = 30;
let gameInterval = null;
let currentGame = null;

// ==================== 导航切换功能 ====================
const navButtons = document.querySelectorAll('.nav-btn');
const tabContents = document.querySelectorAll('.tab-content');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        navButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        button.classList.add('active');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// ==================== 背景爱心飘落 ====================
function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💖', '💕', '💗', '💘', '💝'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (5 + Math.random() * 5) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (15 + Math.random() * 15) + 'px';
        heart.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(heart);
    }
}

// ==================== 星星闪烁效果 ====================
function createStars() {
    const container = document.getElementById('stars-container');
    const starEmojis = ['✨', '⭐', '🌟', '💫'];
    
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.textContent = starEmojis[Math.floor(Math.random() * starEmojis.length)];
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.fontSize = (10 + Math.random() * 15) + 'px';
        star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        star.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(star);
    }
}

// ==================== 浮动气泡效果 ====================
function createBubbles() {
    const container = document.getElementById('bubbles-container');
    
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = 20 + Math.random() * 40;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDuration = (6 + Math.random() * 6) + 's';
        bubble.style.animationDelay = Math.random() * 6 + 's';
        bubble.style.animationTimingFunction = 'ease-in-out';
        container.appendChild(bubble);
    }
}

// ==================== 光标跟随爱心 ====================
function initCursorHeart() {
    const cursorHeart = document.getElementById('cursor-heart');
    const heartEmojis = ['❤️', '💖', '💕', '💗'];
    
    document.addEventListener('mousemove', (e) => {
        cursorHeart.style.left = e.clientX + 'px';
        cursorHeart.style.top = e.clientY + 'px';
        cursorHeart.classList.add('visible');
        cursorHeart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    });
    
    document.addEventListener('mouseleave', () => {
        cursorHeart.classList.remove('visible');
    });
}

// ==================== 开机弹窗 ====================
function initPopup() {
    const popupOverlay = document.getElementById('popup-overlay');
    const popupMessage = document.getElementById('popup-message');
    const popupClose = document.getElementById('popup-close');
    
    const messages = [
        "亲爱的，遇见你是我此生最幸运的事 ❤️",
        "亲爱的，我永远爱你 💖",
        "想你在每一个清晨和夜晚 💕",
        "亲爱的，你是我生命中最美的阳光 ☀️",
        "我爱你，不是说说而已，是一辈子的承诺 💝"
    ];
    
    popupMessage.textContent = messages[Math.floor(Math.random() * messages.length)];
    
    popupClose.addEventListener('click', () => {
        popupOverlay.style.opacity = '0';
        setTimeout(() => {
            popupOverlay.style.display = 'none';
        }, 500);
    });
}

// ==================== 侧边想念语录 ====================
function initSideQuote() {
    const missQuote = document.getElementById('miss-quote');
    
    const quotes = [
        "亲爱的，想你了...",
        "好想立刻见到你 ❤️",
        "你在干嘛呢？",
        "今天也很爱你 💖",
        "期待和你见面",
        "有你真好 💕",
        "每天都在想你",
        "爱你每一天 💗"
    ];
    
    let index = 0;
    setInterval(() => {
        index = (index + 1) % quotes.length;
        missQuote.textContent = quotes[index];
    }, 3000);
}

// ==================== 时间联动文案 ====================
function updateTimeMessage() {
    const greetingText = document.getElementById('greeting-text');
    const now = new Date();
    const hour = now.getHours();
    
    let message = "";
    
    if (hour >= 5 && hour < 12) {
        // 早晨
        const messages = [
            "🌅 早安，亲爱的！新的一天也要元气满满哦！",
            "🌞 清晨的阳光和对你的爱一样温暖 💕",
            "🌄 早安，我的爱人！今天也要想我呀 ❤️"
        ];
        message = messages[Math.floor(Math.random() * messages.length)];
    } else if (hour >= 12 && hour < 18) {
        // 下午
        const messages = [
            "🌤️ 下午好，亲爱的！记得好好休息 💖",
            "☀️ 午后的时光，想你了 💕",
            "💝 下午也要元气满满，我爱你！"
        ];
        message = messages[Math.floor(Math.random() * messages.length)];
    } else {
        // 晚上
        const messages = [
            "🌙 晚上好，亲爱的！今天辛苦了 💖",
            "✨ 愿今夜有好梦，梦里有我 ❤️",
            "🌃 晚安，我的爱人！想你在每一个夜晚 💕"
        ];
        message = messages[Math.floor(Math.random() * messages.length)];
    }
    
    greetingText.textContent = message;
}

// ==================== 点击爱心效果 ====================
function initClickHearts() {
    const clickHearts = document.getElementById('click-hearts');
    const heartEmojis = ['❤️', '💖', '💕', '💗', '💘'];
    
    document.addEventListener('click', (e) => {
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('span');
            heart.className = 'click-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = e.clientX + (Math.random() - 0.5) * 100 + 'px';
            heart.style.top = e.clientY + (Math.random() - 0.5) * 100 + 'px';
            heart.style.animationDelay = Math.random() * 0.2 + 's';
            clickHearts.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 800);
        }
    });
}

// ==================== 纪念日计算 ====================
function updateAnniversary() {
    const daysTogether = document.querySelector('#days-together .highlight');
    
    // 设置恋爱开始日期（可自定义）
    const startDate = new Date('2023-01-01');
    const now = new Date();
    const diffTime = now - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    daysTogether.textContent = diffDays;
}

// ==================== 爱的消息功能 ====================
const msgButtons = document.querySelectorAll('.msg-btn');
const loveMessageContent = document.getElementById('love-message-content');
const sendButton = document.getElementById('send-message');

const loveMessages = {
    morning: [
        "早安，我的爱人亲爱的！☀️ 新的一天开始了，我对你的爱如同阳光般温暖灿烂",
        "亲爱的，早安！💖 每天醒来想到的第一个人就是你",
        "早安呀，我最爱的亲爱的！🌷 愿今天的你充满快乐和幸福",
        "亲爱的，早安！💕 你的笑容是我每天最好的开始"
    ],
    night: [
        "晚安，亲爱的！🌙 愿我的爱伴你入眠，做个甜甜的梦",
        "亲爱的，晚安！💤 想你在每一个宁静的夜晚",
        "晚安啦，我的爱人！🌟 梦里也要记得我爱你",
        "亲爱的，晚安！💝 愿我们的爱如同星星般永恒闪耀"
    ],
    random: [
        "亲爱的，我爱你！💗 这份爱意从未改变，永远真挚",
        "亲爱的，你是我生命中最美的遇见 💕",
        "亲爱的，遇见你是我最大的幸运 🍀",
        "我的心永远属于你，亲爱的 💖",
        "你是我生命的阳光，照亮我前行的路 ☀️",
        "爱你不是一时冲动，而是一生的承诺 💍",
        "亲爱的，有你的每一天都是情人节 💝",
        "你是我生命中最重要的人，永远爱你 💕"
    ]
};

msgButtons.forEach(button => {
    button.addEventListener('click', () => {
        const type = button.getAttribute('data-type');
        const messages = loveMessages[type];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        loveMessageContent.textContent = randomMessage;
    });
});

sendButton.addEventListener('click', () => {
    const currentMessage = loveMessageContent.textContent;
    if (currentMessage !== "点击上方按钮，发送爱的消息给亲爱的 ❤️") {
        alert(`💕 爱的消息已发送给亲爱的！\n\n${currentMessage}`);
    } else {
        alert("请先选择一条爱的消息！❤️");
    }
});

// ==================== 每日表白功能 ====================
const generateBtn = document.getElementById('generate-affirmation');
const affirmationCard = document.getElementById('affirmation-card');

const affirmations = [
    "亲爱的，你值得被全世界温柔以待 💖",
    "你的爱让我变得更加美好 ✨",
    "我为能拥有你这样的爱人而感到骄傲 🌟",
    "每一天我都比昨天更爱你 💗",
    "你是我生命中最珍贵的礼物 🎁",
    "我们的爱情会越来越美好 🌈",
    "你让我的生活充满色彩和意义 🎨",
    "我会永远守护你，爱你如初 💕",
    "亲爱的，遇见你是我此生最大的幸运 🍀",
    "你的笑容是我见过最美的风景 🌅",
    "和你在一起的每一天都是幸福的 💝",
    "我愿意陪你走过人生的每一个阶段 🚶‍♀️🚶‍♂️"
];

generateBtn.addEventListener('click', () => {
    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    affirmationCard.innerHTML = `<p class="affirmation-text">${randomAffirmation}</p>`;
});

// ==================== 趣味游戏 ====================
function startGame(gameType) {
    currentGame = gameType;
    score = 0;
    time = 30;
    
    document.querySelector('.games-grid').style.display = 'none';
    document.getElementById('game-area').style.display = 'block';
    document.getElementById('score').textContent = score;
    document.getElementById('time').textContent = time;
    
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = '';
    
    if (gameType === 'click') {
        startClickGame();
    } else if (gameType === 'catch') {
        startCatchGame();
    } else if (gameType === 'memory') {
        startMemoryGame();
    }
    
    gameInterval = setInterval(() => {
        time--;
        document.getElementById('time').textContent = time;
        
        if (time <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {
    clearInterval(gameInterval);
    
    document.querySelector('.games-grid').style.display = 'grid';
    document.getElementById('game-area').style.display = 'none';
    
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = '';
    
    if (score > 0) {
        alert(`💕 游戏结束！\n得分: ${score}\n继续加油哦！❤️`);
    }
}

// 点击爱心游戏
function startClickGame() {
    const gameContent = document.getElementById('game-content');
    
    function createHeart() {
        const heart = document.createElement('span');
        heart.className = 'game-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * (gameContent.offsetWidth - 40) + 'px';
        heart.style.top = Math.random() * (gameContent.offsetHeight - 40) + 'px';
        heart.style.animation = 'none';
        
        heart.addEventListener('click', () => {
            score++;
            document.getElementById('score').textContent = score;
            heart.remove();
        });
        
        gameContent.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 1500);
    }
    
    setInterval(() => {
        if (time > 0) {
            createHeart();
        }
    }, 300);
}

// 接住爱心游戏
function startCatchGame() {
    const gameContent = document.getElementById('game-content');
    
    // 创建篮子
    const basket = document.createElement('div');
    basket.style.position = 'absolute';
    basket.style.bottom = '20px';
    basket.style.left = '50%';
    basket.style.transform = 'translateX(-50%)';
    basket.style.fontSize = '40px';
    basket.textContent = '🧺';
    gameContent.appendChild(basket);
    
    document.addEventListener('mousemove', moveBasket);
    
    function moveBasket(e) {
        const rect = gameContent.getBoundingClientRect();
        const x = e.clientX - rect.left;
        basket.style.left = Math.max(20, Math.min(x - 20, rect.width - 60)) + 'px';
    }
    
    function createFallingHeart() {
        const heart = document.createElement('span');
        heart.className = 'game-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * (gameContent.offsetWidth - 40) + 'px';
        heart.style.top = '-40px';
        
        gameContent.appendChild(heart);
        
        let top = 0;
        const fallInterval = setInterval(() => {
            top += 3;
            heart.style.top = top + 'px';
            
            const basketTop = gameContent.offsetHeight - 60;
            const basketLeft = parseInt(basket.style.left);
            
            if (top >= basketTop - 20 && 
                parseInt(heart.style.left) >= basketLeft - 20 && 
                parseInt(heart.style.left) <= basketLeft + 40) {
                score++;
                document.getElementById('score').textContent = score;
                heart.remove();
                clearInterval(fallInterval);
            } else if (top > gameContent.offsetHeight) {
                heart.remove();
                clearInterval(fallInterval);
            }
        }, 30);
    }
    
    setInterval(() => {
        if (time > 0) {
            createFallingHeart();
        }
    }, 800);
}

// 记忆配对游戏
function startMemoryGame() {
    const gameContent = document.getElementById('game-content');
    const pairs = ['❤️', '💖', '💕', '💗', '💘', '💝'];
    const cards = [...pairs, ...pairs];
    
    // 洗牌
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    let flippedCards = [];
    let matchedPairs = 0;
    
    const gridSize = Math.ceil(Math.sqrt(cards.length));
    gameContent.style.display = 'grid';
    gameContent.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    gameContent.style.gap = '10px';
    
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.style.width = '60px';
        card.style.height = '60px';
        card.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)';
        card.style.borderRadius = '10px';
        card.style.display = 'flex';
        card.style.alignItems = 'center';
        card.style.justifyContent = 'center';
        card.style.fontSize = '30px';
        card.style.cursor = 'pointer';
        card.style.backfaceVisibility = 'hidden';
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        
        card.addEventListener('click', () => {
            if (flippedCards.length >= 2 || card.classList.contains('flipped')) return;
            
            card.style.background = '#fff5f7';
            card.textContent = emoji;
            card.classList.add('flipped');
            flippedCards.push(card);
            
            if (flippedCards.length === 2) {
                if (flippedCards[0].dataset.emoji === flippedCards[1].dataset.emoji) {
                    // 配对成功
                    score += 10;
                    document.getElementById('score').textContent = score;
                    matchedPairs++;
                    
                    flippedCards[0].style.background = 'linear-gradient(135deg, #90EE90 0%, #32CD32 100%)';
                    flippedCards[1].style.background = 'linear-gradient(135deg, #90EE90 0%, #32CD32 100%)';
                    flippedCards = [];
                    
                    if (matchedPairs === pairs.length) {
                        alert(`🎉 恭喜！所有配对完成！\n得分: ${score}`);
                        endGame();
                    }
                } else {
                    // 配对失败
                    setTimeout(() => {
                        flippedCards[0].style.background = 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)';
                        flippedCards[0].textContent = '';
                        flippedCards[0].classList.remove('flipped');
                        
                        flippedCards[1].style.background = 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)';
                        flippedCards[1].textContent = '';
                        flippedCards[1].classList.remove('flipped');
                        
                        flippedCards = [];
                    }, 500);
                }
            }
        });
        
        gameContent.appendChild(card);
    });
}

// ==================== 页面加载完成后执行 ====================
document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    createStars();
    createBubbles();
    initCursorHeart();
    initPopup();
    initSideQuote();
    updateTimeMessage();
    initClickHearts();
    updateAnniversary();
    
    // 随机显示表白
    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    affirmationCard.innerHTML = `<p class="affirmation-text">${randomAffirmation}</p>`;
    
    // 每分钟更新时间消息
    setInterval(updateTimeMessage, 60000);
    
    // 动态更新爱心位置
    setInterval(() => {
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach(heart => {
            if (Math.random() > 0.95) {
                heart.style.left = Math.random() * 100 + '%';
            }
        });
    }, 3000);
});