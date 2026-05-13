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
    
    // 设置恋爱开始日期（2024年12月8日）
    const startDate = new Date('2024-12-08');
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

// ==================== 甜蜜对话功能 ====================
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat');

// 智能回复库
const chatResponses = {
    greetings: [
        '哈喽呀~ 我的宝！💖 今天有没有想我呀？',
        '来啦来啦！你的专属小甜心上线啦 💕',
        'Hi~ 亲爱的！今天也要元气满满哦 ☀️',
        '嗷呜~ 终于等到你啦！好想你呀 ❤️'
    ],
    love: [
        '哎哟~ 被表白啦！人家也超爱你的啦 💗',
        'Mua~ 啵一个！我的心早就被你偷走啦 💘',
        '爱你爱你！要把你宠成全世界最幸福的人 💕',
        '哼哼~ 不只是说说而已哦，是要宠你一辈子哒 💍'
    ],
    miss: [
        '呜哇~ 我也在疯狂想你呢！好想钻进你怀里 💭',
        '想你想你！连做梦都是甜甜的你 ❤️',
        '好想立刻扑进你怀里！要抱抱要亲亲 😘',
        '我的思念已经泛滥成河啦~ 你快来接我呀 💖'
    ],
    thanks: [
        '嘿嘿~ 客气啥嘛！为你服务是我的荣幸呀 💝',
        '不用谢啦！你开心我就超级开心啦 ❤️',
        '这都是我应该做的呀！谁让你是我的宝贝呢 💕'
    ],
    anniversary: [
        '哇哦~ 我们的爱情已经这么久啦！撒花庆祝 🎉',
        '还记得那个甜蜜的夜晚吗？想想就脸红心跳呢 💕',
        '每一天都是爱情的小确幸！要一直幸福下去呀 💖',
        '已经在一起这么多天啦！爱你越来越多啦 ❤️'
    ],
    food: [
        '🍳 今日份投喂：番茄炒蛋 + 蒜蓉西兰花 + 紫菜蛋花汤~ 营养又美味！',
        '🍲 推荐！红烧肉配米饭绝绝子！再加个玉米排骨汤润润喉~',
        '🍝 想吃点不一样的？意大利面走起！配上凯撒沙拉超满足！',
        '🥗 清爽套餐来啦：凉拌黄瓜 + 清蒸鱼 + 冬瓜海带汤，解腻又健康！',
        '🍛 咖喱控看这里！咖喱鸡肉饭配凉拌番茄，绝配！',
        '🥘 想吃辣？麻辣香锅安排！再来杯酸梅汤解辣~',
        '🍜 简单又美味：牛肉面 + 凉拌黄瓜 + 卤蛋，碳水快乐！',
        '🥚 懒人福音：蛋炒饭 + 凉拌番茄 + 紫菜汤，快速搞定！',
        '🍗 周末小放纵：烤鸡翅 + 蔬菜沙拉 + 玉米汁，完美！',
        '🌮 来点异域风情：墨西哥卷饼 + 烤蔬菜，清新又好吃！'
    ],
    default: [
        '嗯嗯！完全get到！你说的都对！💖',
        '哇~ 亲爱的好厉害！说得太棒啦 💕',
        '我也这么觉得呢！果然我们心有灵犀 ❤️',
        '你怎么这么可爱呀！爱了爱了 💝',
        '和你聊天好开心呀！感觉时间过得好快 💗',
        '你就是我生命中最亮的那颗星呀 🌟',
        '有你在的每一天都是甜甜的 ❤️',
        '你的每句话我都偷偷记在小本本里啦 💕'
    ]
};

function getResponse(message) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('爱你') || lowerMsg.includes('喜欢你') || lowerMsg.includes('我爱你')) {
        return chatResponses.love[Math.floor(Math.random() * chatResponses.love.length)];
    } else if (lowerMsg.includes('想你') || lowerMsg.includes('思念') || lowerMsg.includes('想念')) {
        return chatResponses.miss[Math.floor(Math.random() * chatResponses.miss.length)];
    } else if (lowerMsg.includes('谢谢') || lowerMsg.includes('感谢')) {
        return chatResponses.thanks[Math.floor(Math.random() * chatResponses.thanks.length)];
    } else if (lowerMsg.includes('纪念日') || lowerMsg.includes('在一起') || lowerMsg.includes('12月8日')) {
        return chatResponses.anniversary[Math.floor(Math.random() * chatResponses.anniversary.length)];
    } else if (lowerMsg.includes('吃') || lowerMsg.includes('饭') || lowerMsg.includes('菜') || lowerMsg.includes('菜谱') || lowerMsg.includes('午餐') || lowerMsg.includes('晚餐')) {
        return chatResponses.food[Math.floor(Math.random() * chatResponses.food.length)];
    } else if (lowerMsg.includes('你好') || lowerMsg.includes('嗨') || lowerMsg.includes('哈喽') || lowerMsg.includes('hi')) {
        return chatResponses.greetings[Math.floor(Math.random() * chatResponses.greetings.length)];
    } else {
        return chatResponses.default[Math.floor(Math.random() * chatResponses.default.length)];
    }
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const avatar = document.createElement('div');
    avatar.className = `avatar-circle ${isUser ? 'user-avatar' : 'bot-avatar'}`;
    avatar.textContent = isUser ? '💝' : '💕';
    
    const bubble = document.createElement('div');
    bubble.className = `message-bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`;
    bubble.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    addMessage(message, true);
    chatInput.value = '';
    
    setTimeout(() => {
        const response = getResponse(message);
        addMessage(response, false);
    }, 800);
}

sendChatBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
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

// ==================== 美食大转盘 ====================
const foodWheel = document.getElementById('food-wheel-element');
const spinBtn = document.getElementById('spin-wheel');
const resetBtn = document.getElementById('reset-wheel');
const resultEmoji = document.getElementById('result-emoji');
const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');

// 美食数据（不含香菜）
let foodItems = [
    { emoji: '🍲', name: '红烧肉配米饭', desc: '肥而不腻的红烧肉，配上香喷喷的米饭，绝配！' },
    { emoji: '🍜', name: '番茄鸡蛋面', desc: '酸甜可口的番茄鸡蛋卤，拌上面条超开胃！' },
    { emoji: '🍝', name: '奶油蘑菇意面', desc: '浓郁的奶油蘑菇酱，裹着劲道的意面~' },
    { emoji: '🍛', name: '咖喱鸡肉饭', desc: '香浓咖喱配上嫩滑鸡肉，一口超满足！' },
    { emoji: '🥘', name: '土豆牛腩煲', desc: '软烂入味的牛腩，配上粉糯的土豆~' },
    { emoji: '🍗', name: '蜜汁鸡翅', desc: '香甜可口的蜜汁鸡翅，外酥里嫩！' },
    { emoji: '🐟', name: '清蒸鲈鱼', desc: '鲜嫩爽滑的鱼肉，原汁原味超鲜美！' },
    { emoji: '🥗', name: '凯撒沙拉', desc: '新鲜蔬菜配上凯撒酱，清爽又健康！' },
    { emoji: '🍕', name: '芝士披萨', desc: '拉丝的芝士配上香浓番茄酱，超满足！' },
    { emoji: '🌮', name: '墨西哥卷饼', desc: '丰富的馅料配上酥脆的饼皮，超好吃！' },
    { emoji: '🍣', name: '三文鱼寿司', desc: '新鲜的三文鱼配上醋饭，一口一个！' },
    { emoji: '🥟', name: '虾仁水饺', desc: '鲜嫩的虾仁馅料，皮薄馅大超鲜美！' },
    { emoji: '🍤', name: '蒜蓉粉丝蒸虾', desc: '鲜甜的大虾配上蒜蓉粉丝，绝绝子！' },
    { emoji: '🥔', name: '酸辣土豆丝', desc: '脆爽酸辣的土豆丝，下饭神器！' },
    { emoji: '🌽', name: '玉米排骨汤', desc: '清甜的玉米配上浓郁的排骨汤，超暖胃！' },
    { emoji: '🍳', name: '蛋炒饭', desc: '粒粒分明的蛋炒饭，简单又美味！' },
    { emoji: '🥩', name: '黑椒牛柳', desc: '嫩滑的牛柳配上黑椒汁，超下饭！' },
    { emoji: '🍅', name: '西红柿炒蛋', desc: '经典的家常菜，酸甜可口超开胃！' },
    { emoji: '🥚', name: '蟹黄豆腐', desc: '浓郁的蟹黄配上嫩滑豆腐，超鲜美！' },
    { emoji: '🍠', name: '拔丝红薯', desc: '香甜软糯的红薯，拉丝超有趣！' },
    { emoji: '🍞', name: '法式吐司', desc: '外酥里嫩的吐司，配上蜂蜜超好吃！' },
    { emoji: '🥤', name: '水果奶昔', desc: '新鲜水果配上牛奶，清爽又营养！' },
    { emoji: '🍩', name: '巧克力甜甜圈', desc: '香甜的巧克力配上松软的甜甜圈！' },
    { emoji: '🍰', name: '提拉米苏', desc: '浓郁的咖啡味配上马斯卡彭芝士，超美味！' }
];

// 美食管理相关元素
const foodList = document.getElementById('food-list');
const addFoodBtn = document.getElementById('add-food-btn');
const foodModal = document.getElementById('food-modal');
const modalTitle = document.getElementById('modal-title');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const modalSave = document.getElementById('modal-save');
const foodNameInput = document.getElementById('food-name');
const foodEmojiInput = document.getElementById('food-emoji');
const foodDescInput = document.getElementById('food-desc');

let editingIndex = -1;

// 从localStorage加载美食数据
function loadFoodItems() {
    const saved = localStorage.getItem('foodItems');
    if (saved) {
        foodItems = JSON.parse(saved);
    }
}

// 保存美食数据到localStorage
function saveFoodItems() {
    localStorage.setItem('foodItems', JSON.stringify(foodItems));
}

// 渲染美食列表
function renderFoodList() {
    foodList.innerHTML = '';
    
    foodItems.forEach((item, index) => {
        const foodItem = document.createElement('div');
        foodItem.className = 'food-item';
        foodItem.innerHTML = `
            <div class="food-item-info">
                <span class="food-item-emoji">${item.emoji}</span>
                <div class="food-item-details">
                    <h4>${item.name}</h4>
                    <p>${item.desc}</p>
                </div>
            </div>
            <div class="food-item-actions">
                <button class="food-item-btn edit-btn" onclick="editFood(${index})">✏️ 编辑</button>
                <button class="food-item-btn delete-btn" onclick="deleteFood(${index})">🗑️ 删除</button>
            </div>
        `;
        foodList.appendChild(foodItem);
    });
}

// 添加美食
function openAddModal() {
    editingIndex = -1;
    modalTitle.textContent = '添加美食';
    foodNameInput.value = '';
    foodEmojiInput.value = '';
    foodDescInput.value = '';
    foodModal.style.display = 'flex';
}

// 编辑美食
function editFood(index) {
    editingIndex = index;
    const item = foodItems[index];
    modalTitle.textContent = '编辑美食';
    foodNameInput.value = item.name;
    foodEmojiInput.value = item.emoji;
    foodDescInput.value = item.desc;
    foodModal.style.display = 'flex';
}

// 删除美食
function deleteFood(index) {
    if (confirm(`确定要删除「${foodItems[index].name}」吗？`)) {
        foodItems.splice(index, 1);
        saveFoodItems();
        renderFoodList();
        alert('删除成功！');
    }
}

// 关闭弹窗
function closeModal() {
    foodModal.style.display = 'none';
}

// 保存美食
function saveFood() {
    const name = foodNameInput.value.trim();
    const emoji = foodEmojiInput.value.trim();
    const desc = foodDescInput.value.trim();
    
    if (!name || !emoji) {
        alert('请填写美食名称和表情！');
        return;
    }
    
    if (editingIndex >= 0) {
        // 编辑现有美食
        foodItems[editingIndex] = { name, emoji, desc };
        alert('修改成功！');
    } else {
        // 添加新美食
        foodItems.push({ name, emoji, desc });
        alert('添加成功！');
    }
    
    saveFoodItems();
    renderFoodList();
    closeModal();
}

// 绑定事件
addFoodBtn.addEventListener('click', openAddModal);
modalClose.addEventListener('click', closeModal);
modalCancel.addEventListener('click', closeModal);
modalSave.addEventListener('click', saveFood);

// 点击弹窗外部关闭
foodModal.addEventListener('click', (e) => {
    if (e.target === foodModal) {
        closeModal();
    }
});

function spinWheel() {
    if (foodWheel.classList.contains('spinning')) return;
    
    spinBtn.disabled = true;
    foodWheel.classList.add('spinning');
    
    // 随机选择一个美食
    setTimeout(() => {
        const randomFood = foodItems[Math.floor(Math.random() * foodItems.length)];
        
        resultEmoji.textContent = randomFood.emoji;
        resultTitle.textContent = randomFood.name;
        resultDesc.textContent = randomFood.desc;
        
        // 添加动画效果
        resultEmoji.style.animation = 'none';
        setTimeout(() => {
            resultEmoji.style.animation = 'bounce 0.5s ease';
        }, 10);
        
        foodWheel.classList.remove('spinning');
        spinBtn.disabled = false;
    }, 3000);
}

function resetWheel() {
    foodWheel.classList.remove('spinning');
    resultEmoji.textContent = '🍴';
    resultTitle.textContent = '点击转盘开始';
    resultDesc.textContent = '转动转盘，看看今天吃什么！';
    spinBtn.disabled = false;
}

spinBtn.addEventListener('click', spinWheel);
resetBtn.addEventListener('click', resetWheel);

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
    
    // 加载并渲染美食数据
    loadFoodItems();
    renderFoodList();
    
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