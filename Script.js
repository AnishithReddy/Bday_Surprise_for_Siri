const screens = {
    loader: document.getElementById('screen-loader'),
    intro: document.getElementById('screen-intro'),
    photos: document.getElementById('screen-photos'),
    cake: document.getElementById('screen-cake'),
    message: document.getElementById('screen-message'),
};
let currentScreen = 'loader';
let isCelebrated = false;
let audioContext = null;
let analyser = null;
let microphone = null;
let isBlowing = false;
let isCandlesOut = false;
let totalSwipedCards = 0;
const photos = [
    'PICs_&_GIFs/1.jpeg',
    'PICs_&_GIFs/2.jpeg',
    'PICs_&_GIFs/3.jpeg',
    'PICs_&_GIFs/4.jpeg',
    'PICs_&_GIFs/5.jpeg',
    'PICs_&_GIFs/6.jpeg',
    'PICs_&_GIFs/7.jpeg',
    'PICs_&_GIFs/8.jpeg',
    'PICs_&_GIFs/9.jpeg',
    'PICs_&_GIFs/10.jpeg',
    'PICs_&_GIFs/11.jpeg',
    'PICs_&_GIFs/12.jpeg',
    'PICs_&_GIFs/13.jpeg',
    'PICs_&_GIFs/14.jpeg',
    'PICs_&_GIFs/15.jpeg',
    'PICs_&_GIFs/16.jpeg',
    'PICs_&_GIFs/17.jpeg',
    'PICs_&_GIFs/18.jpeg',
    'PICs_&_GIFs/19.jpeg',
    'PICs_&_GIFs/20.jpeg',
    'PICs_&_GIFs/21.jpeg',
    'PICs_&_GIFs/22.jpeg',
    'PICs_&_GIFs/23.jpeg',
    'PICs_&_GIFs/24.jpeg',
    'PICs_&_GIFs/25.jpeg',
    'PICs_&_GIFs/26.jpeg',
    'PICs_&_GIFs/27.jpeg',
    'PICs_&_GIFs/28.jpeg',
    'PICs_&_GIFs/29.jpeg',
    'PICs_&_GIFs/30.jpeg',
];
const totalPhotos = photos.length;
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
function showScreen(screenName) {
    console.log('Switching to screen:', screenName);
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.add('hidden');
    });
    const targetScreen = screens[screenName];
    if (targetScreen) {
        targetScreen.classList.remove('hidden');
        currentScreen = screenName;
        if (screenName === 'cake') {
            setTimeout(() => {
                createBirthdayBanners();
                animateBalloonsAndRibbons();
            }, 50);
        } else {
            removeBirthdayBanners();
        }
    }
}
function createBirthdayBanners() {
    const bannersContainer = document.getElementById('banners-container');
    if (!bannersContainer) return;
    bannersContainer.innerHTML = '';
    const bannerColors = [
        '#ff0000',
        '#00bfff',
        '#7cfc00',
        '#ffff00',
        '#ff00ff',
        '#fffff0'
    ];
    const bannerHolder = document.createElement('div');
    bannerHolder.className = 'banner-holder';
    const totalBanners = 30;
    for (let i = 0; i < totalBanners; i++) {
        const bannerIndex = i % bannerColors.length;
        const bannerWrapper = document.createElement('div');
        bannerWrapper.className = 'banner-wrapper';
        let leftPosition, topPosition;
        leftPosition = (i * (100 / totalBanners));
        if (i < totalBanners / 2) {
            const archProgress = i / (totalBanners / 2);
            topPosition = 8 * Math.sin(Math.PI * archProgress);
        } else {
            const archProgress = (i - totalBanners / 2) / (totalBanners / 2);
            topPosition = 8 * Math.sin(Math.PI * archProgress);
        }
        bannerWrapper.style.left = `${leftPosition}%`;
        bannerWrapper.style.top = `${topPosition}px`;
        const banner = document.createElement('div');
        banner.className = 'banner-triangle';
        banner.style.borderTopColor = bannerColors[bannerIndex];
        const animationDelay = i * 0.05;
        banner.style.animationDelay = `${animationDelay}s`;
        const bannerText = document.createElement('div');
        bannerText.className = 'banner-text';
        bannerText.textContent = '';
        banner.appendChild(bannerText);
        bannerWrapper.appendChild(banner);
        bannerHolder.appendChild(bannerWrapper);
    }
    bannersContainer.appendChild(bannerHolder);
    bannersContainer.style.display = 'block';
    bannersContainer.style.visibility = 'visible';
    bannersContainer.style.opacity = '1';
    bannersContainer.style.zIndex = '1000';
}
function removeBirthdayBanners() {
    const bannersContainer = document.getElementById('banners-container');
    if (bannersContainer) {
        bannersContainer.innerHTML = '';
        bannersContainer.style.display = 'none';
    }
}
function animateBalloonsAndRibbons() {
    const balloons = document.querySelectorAll('.balloon');
    const ribbonSegments = document.querySelectorAll('.ribbon-segment');
    balloons.forEach((balloon, index) => {
        balloon.style.animation = 'none';
        void balloon.offsetWidth;
        const delay = index * 0.1;
        const duration = 4 + Math.random() * 1;
        balloon.style.animation = `floatBalloon ${duration}s ease-in-out ${delay}s infinite`;
    });
    ribbonSegments.forEach((segment, index) => {
        segment.style.animation = 'none';
        void segment.offsetWidth;
        const delay = index * 0.1;
        const duration = 3 + Math.random() * 0.5;
        segment.style.animation = `ribbonWave ${duration}s ease-in-out ${delay}s infinite`;
    });
}
function renderLoader() {
    const loaderScreen = screens.loader;
    if (!loaderScreen) {
        gotoIntro();
        return;
    }
    loaderScreen.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'center-col';
    container.style.minHeight = '100vh';
    container.style.width = '100%';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.padding = '20px';
    const spinnerContainer = document.createElement('div');
    spinnerContainer.style.position = 'relative';
    spinnerContainer.style.width = '180px';
    spinnerContainer.style.height = '180px';
    spinnerContainer.style.margin = '0 auto';
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    const spinnerInner = document.createElement('div');
    spinnerInner.className = 'spinner1';
    spinner.appendChild(spinnerInner);
    spinnerContainer.appendChild(spinner);
    const numberElement = document.createElement('div');
    numberElement.id = 'loader-number';
    numberElement.className = 'loader-num';
    numberElement.textContent = '3';
    numberElement.style.position = 'absolute';
    numberElement.style.top = '50%';
    numberElement.style.left = '50%';
    numberElement.style.transform = 'translate(-50%, -50%)';
    numberElement.style.zIndex = '2';
    spinnerContainer.appendChild(numberElement);
    const subtitle = document.createElement('h1');
    subtitle.id = 'loader-sub';
    subtitle.className = 'subtitle-pulse';
    subtitle.textContent = 'Preparing your birthday surprise...';
    subtitle.style.marginTop = '3.5rem';
    subtitle.style.textAlign = 'center';
    container.appendChild(spinnerContainer);
    container.appendChild(subtitle);
    loaderScreen.appendChild(container);
    startLoaderCountdown(numberElement);
}
function startLoaderCountdown(numberElement) {
    let count = 3;
    const countdownInterval = setInterval(() => {
        count--;
        if (count >= 0 && numberElement) {
            numberElement.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
            numberElement.style.transform = 'translate(-50%, -50%) scale(0.3)';
            numberElement.style.opacity = '0.3';
            setTimeout(() => {
                numberElement.textContent = count === 0 ? '0' : count;
                numberElement.style.transform = 'translate(-50%, -50%) scale(1)';
                numberElement.style.opacity = '1';
            }, 300);
        }
        if (count < 0) {
            clearInterval(countdownInterval);
            setTimeout(() => {
                gotoIntro();
            }, 800);
        }
    }, 1000);
}
function setupIntro() {
    const startButton = document.getElementById('btn-start');
    if (!startButton) return;
    const newStartButton = startButton.cloneNode(true);
    startButton.parentNode.replaceChild(newStartButton, startButton);
    newStartButton.addEventListener('click', (event) => {
        event.preventDefault();
        newStartButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            newStartButton.style.transform = '';
        }, 150);
        gotoPhotos();
    });
}
function setupPhotos() {
    const swipeArea = document.getElementById('swipe-area');
    const openCakeButton = document.getElementById('btn-open-cake');
    const buttonContainer = document.querySelector('.button-container');
    if (!swipeArea) return;
    swipeArea.innerHTML = '';
    const hintText = document.createElement('div');
    hintText.className = 'swipe-hint-count';
    hintText.style.color = '#f0b4d4';
    hintText.style.fontSize = '0.9rem';
    hintText.style.textAlign = 'center';
    hintText.style.marginTop = '10px';
    hintText.style.marginBottom = '10px';
    hintText.textContent = `Swipe all ${totalPhotos} photos to unlock the cake!`;
    if (buttonContainer && buttonContainer.parentNode) {
        buttonContainer.parentNode.insertBefore(hintText, buttonContainer);
    }
    const progressContainer = document.createElement('div');
    progressContainer.className = 'swipe-progress';
    progressContainer.style.display = 'flex';
    progressContainer.style.justifyContent = 'center';
    progressContainer.style.alignItems = 'center';
    progressContainer.style.gap = '8px';
    progressContainer.style.margin = '10px 0';
    progressContainer.style.color = '#f0b4d4';
    progressContainer.style.fontSize = '0.9rem';
    const progressText = document.createElement('span');
    progressText.id = 'progress-text';
    progressText.textContent = `Progress: 0/${totalPhotos}`;
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'progress-dots';
    dotsContainer.id = 'progress-dots';
    dotsContainer.style.display = 'flex';
    dotsContainer.style.gap = '5px';
    for (let i = 0; i < totalPhotos; i++) {
        const dot = document.createElement('div');
        dot.className = 'progress-dot';
        dot.style.width = '10px';
        dot.style.height = '10px';
        dot.style.borderRadius = '50%';
        dot.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        dot.style.transition = 'background-color 0.3s ease';
        dotsContainer.appendChild(dot);
    }
    progressContainer.appendChild(progressText);
    progressContainer.appendChild(dotsContainer);
    if (buttonContainer && buttonContainer.parentNode) {
        buttonContainer.parentNode.insertBefore(progressContainer, buttonContainer);
    }
    photos.forEach((photoSrc, index) => {
        const card = document.createElement('div');
        card.className = 'slide-card';
        card.setAttribute('data-index', index.toString());
        const img = document.createElement('img');
        img.src = photoSrc;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';
        img.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80';
            this.alt = 'Birthday memory';
            this.style.objectFit = 'cover';
        };
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        img.onload = function() {
            this.style.opacity = '1';
        };
        card.appendChild(img);
        swipeArea.appendChild(card);
    });
    initSwipeCards();
    if (openCakeButton) {
        const newCakeButton = openCakeButton.cloneNode(true);
        openCakeButton.parentNode.replaceChild(newCakeButton, openCakeButton);
        totalSwipedCards = 0;
        checkCakeButtonStatus();
        newCakeButton.addEventListener('click', (event) => {
            event.preventDefault();
            if (totalSwipedCards >= totalPhotos) {
                gotoCake();
            }
        });
    }
}
function checkCakeButtonStatus() {
    const openCakeButton = document.getElementById('btn-open-cake');
    const progressText = document.getElementById('progress-text');
    const progressDots = document.querySelectorAll('.progress-dot');
    const remainingCards = totalPhotos - totalSwipedCards;
    if (progressText) {
        progressText.textContent = `Progress: ${totalSwipedCards}/${totalPhotos}`;
    }
    progressDots.forEach((dot, index) => {
        if (index < totalSwipedCards) {
            dot.style.backgroundColor = '#8b5cf6';
        } else {
            dot.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        }
    });
    if (openCakeButton) {
        if (remainingCards > 0) {
            openCakeButton.disabled = true;
            openCakeButton.style.opacity = '0.6';
            openCakeButton.style.cursor = 'not-allowed';
            openCakeButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M16.5 10.5l-6 6m0 0l-6-6m6 6V4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 19.5v-15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Swiped ${totalSwipedCards}/${totalPhotos} - Keep Going!</span>
            `;
        } else {
            openCakeButton.disabled = false;
            openCakeButton.style.opacity = '1';
            openCakeButton.style.cursor = 'pointer';
            openCakeButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Get Your Birthday Cake!</span>
            `;
            if (window.confetti) {
                setTimeout(() => {
                    confetti({
                        particleCount: 50,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ["#ff3cac", "#f687b3", "#d8b4fe", "#c084fc"]
                    });
                }, 300);
            }
        }
    }
}
function initSwipeCards() {
    const swipeArea = document.getElementById('swipe-area');
    if (!swipeArea) return;
    const cards = swipeArea.querySelectorAll('.slide-card');
    cards.forEach((card, index) => {
        card.style.zIndex = (cards.length - index).toString();
        card.style.cursor = 'grab';
        if (index === 0) {
            card.style.transform = '';
            card.style.opacity = '1';
        } else if (index === 1) {
            card.style.transform = 'translateX(10px) scale(0.96) rotate(-6deg)';
            card.style.opacity = '0.95';
        } else if (index === 2) {
            card.style.transform = 'translateX(20px) scale(0.92) rotate(-12deg)';
            card.style.opacity = '0.9';
        } else if (index === 3) {
            card.style.transform = 'translateX(30px) scale(0.88) rotate(-18deg)';
            card.style.opacity = '0.85';
        }
    });
    addSwipeFunctionality();
}
function addSwipeFunctionality() {
    const swipeArea = document.getElementById('swipe-area');
    let isDragging = false;
    let startX, startY, currentX, currentY;
    let currentCard = null;
    function getTopCard() {
        return swipeArea.querySelector('.slide-card[data-index="0"]');
    }
    function onPointerStart(event) {
        event.preventDefault();
        currentCard = getTopCard();
        if (!currentCard) return;
        isDragging = true;
        const clientX = event.clientX || (event.touches && event.touches[0].clientX);
        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        startX = clientX;
        startY = clientY;
        currentX = startX;
        currentY = startY;
        currentCard.style.transition = 'none';
        currentCard.style.cursor = 'grabbing';
    }
    function onPointerMove(event) {
        if (!isDragging || !currentCard) return;
        event.preventDefault();
        const clientX = event.clientX || (event.touches && event.touches[0].clientX);
        const clientY = event.clientY || (event.touches && event.touches[0].clientY);
        if (!clientX || !clientY) return;
        const deltaX = clientX - startX;
        const deltaY = clientY - startY;
        const rotation = deltaX * 0.1;
        currentCard.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${rotation}deg)`;
        currentCard.style.opacity = Math.max(0.5, 1 - Math.abs(deltaX) / 300);
        currentX = clientX;
        currentY = clientY;
    }
    function onPointerEnd(event) {
        if (!isDragging || !currentCard) return;
        event.preventDefault();
        isDragging = false;
        currentCard.style.cursor = 'grab';
        const deltaX = currentX - startX;
        const deltaY = currentY - startY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        if (distance > 100) {
            const direction = deltaX > 0 ? 1 : -1;
            currentCard.style.transition = 'all 0.5s ease';
            currentCard.style.transform = `translate(${direction * 500}px, ${deltaY}px) rotate(${direction * 30}deg)`;
            currentCard.style.opacity = '0';
            setTimeout(() => {
                if (currentCard && currentCard.parentNode) {
                    currentCard.remove();
                    totalSwipedCards++;
                    updateCardStack();
                    checkCakeButtonStatus();
                }
            }, 500);
        } else {
            currentCard.style.transition = 'all 0.3s ease';
            currentCard.style.transform = '';
            currentCard.style.opacity = '1';
        }
    }
    function updateCardStack() {
        const cards = swipeArea.querySelectorAll('.slide-card');
        cards.forEach((card, index) => {
            card.setAttribute('data-index', index.toString());
            card.style.transition = 'all 0.3s ease';
            if (index === 0) {
                card.style.transform = '';
                card.style.opacity = '1';
                card.style.zIndex = '40';
            } else if (index === 1) {
                card.style.transform = 'translateX(10px) scale(0.96) rotate(-6deg)';
                card.style.opacity = '0.95';
                card.style.zIndex = '30';
            } else if (index === 2) {
                card.style.transform = 'translateX(20px) scale(0.92) rotate(-12deg)';
                card.style.opacity = '0.9';
                card.style.zIndex = '20';
            } else if (index === 3) {
                card.style.transform = 'translateX(30px) scale(0.88) rotate(-18deg)';
                card.style.opacity = '0.85';
                card.style.zIndex = '10';
            }
        });
    }
    swipeArea.addEventListener('mousedown', onPointerStart);
    swipeArea.addEventListener('touchstart', onPointerStart, { passive: false });
    document.addEventListener('mousemove', onPointerMove);
    document.addEventListener('touchmove', onPointerMove, { passive: false });
    document.addEventListener('mouseup', onPointerEnd);
    document.addEventListener('touchend', onPointerEnd, { passive: false });
    swipeArea.addEventListener('contextmenu', (e) => e.preventDefault());
}
function adjustCakeScreenLayout() {
    const cakeContainer = document.querySelector('.cake-container');
    const cakeHolder = document.querySelector('.cake-holder');
    if (cakeContainer && cakeHolder) {
        const viewportHeight = window.innerHeight;
        cakeContainer.style.minHeight = `${viewportHeight}px`;
        cakeHolder.style.minHeight = `${viewportHeight * 0.7}px`;
        const actionSlot = document.querySelector('.action-slot');
        if (actionSlot) {
            const actionsHeight = actionSlot.offsetHeight;
            cakeContainer.style.paddingBottom = `${actionsHeight + 40}px`;
        }
    }
}
let isCandleLit = false;
let isBoxOpened = false;
let isIcingSelected = false;
let isIcingFinalized = false;
let selectedIcingColor = '#fff3e6';
let selectedIcingInnerColor = '#f5ead8';
let selectedDripColor = '#f0e4d0';
function setupCake() {
    createBirthdayBanners();
    if (isBlowing) {
        stopMicrophone();
        isBlowing = false;
        isCandlesOut = false;
    }
    setTimeout(() => {
        animateBalloonsAndRibbons();
        adjustCakeScreenLayout();
    }, 100);
    const openBoxButton = document.getElementById('btn-open-box');
    const giftBox = document.getElementById('gift-box');
    const giftBoxContainer = document.getElementById('gift-box-container');
    const cakeRevealed = document.getElementById('cake-revealed');
    const icingSelection = document.getElementById('icing-selection');
    if (!openBoxButton || !giftBox || !giftBoxContainer || !cakeRevealed || !icingSelection) return;
    isCandleLit = false;
    isBoxOpened = false;
    isIcingSelected = false;
    isIcingFinalized = false;
    cakeRevealed.classList.add('hidden');
    cakeRevealed.classList.remove('revealing');
    icingSelection.classList.add('hidden');
    giftBox.classList.remove('open');
    giftBoxContainer.classList.remove('disappearing');
    giftBoxContainer.style.display = 'flex';
    const lightButton = document.getElementById('btn-light');
    const blowButton = document.getElementById('btn-blow');
    const blowStatus = document.getElementById('blow-status');
    if (lightButton) {
        lightButton.classList.add('hidden');
        lightButton.style.display = 'none';
        lightButton.disabled = false;
        lightButton.style.opacity = '1';
        lightButton.style.cursor = 'pointer';
        lightButton.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2s4 4 4 8a4 4 0 1 1-8 0c0-4 4-8 4-8z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Light the Birthday Candles</span>
        `;
    }
    if (blowButton) {
        blowButton.classList.add('hidden');
        blowButton.style.display = 'none';
        blowButton.disabled = false;
        blowButton.style.opacity = '1';
        blowButton.style.cursor = 'pointer';
        blowButton.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" stroke-width="1.4"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="1.4"/>
                <path d="M12 19v4" stroke="currentColor" stroke-width="1.4"/>
                <path d="M8 23h8" stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span>Blow Out Candles</span>
        `;
    }
    if (blowStatus) {
        blowStatus.classList.add('hidden');
        blowStatus.style.display = 'none';
        blowStatus.innerHTML = `
            <p>🎤 Blow into your microphone to extinguish the flames!</p>
            <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 5px;">
                <div id="mic-level" style="width: 100px; height: 6px; background: rgba(255,255,255,0.2); border-radius: 3px; overflow: hidden;">
                    <div id="mic-level-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #ff3cac, #f687b3); transition: width 0.1s;"></div>
                </div>
                <span id="mic-text" style="font-size: 0.8rem;">Mic: --</span>
            </div>
        `;
    }
    openBoxButton.classList.remove('hidden');
    openBoxButton.style.display = 'inline-flex';
    openBoxButton.disabled = false;
    openBoxButton.style.opacity = '1';
    openBoxButton.style.cursor = 'pointer';
    openBoxButton.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 22V12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3.29 7l8.71 5 8.71-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Open Your Birthday Box!</span>
    `;
    openBoxButton.addEventListener('click', handleOpenBoxClick);
    giftBox.addEventListener('click', handleOpenBoxClick);
    window.addEventListener('resize', function() {
        if (currentScreen === 'cake') {
            adjustCakeScreenLayout();
        }
    });
}
function handleOpenBoxClick(event) {
    event.preventDefault();
    event.stopPropagation();
    if (isBoxOpened) return;
    isBoxOpened = true;
    const openBoxButton = document.getElementById('btn-open-box');
    const giftBox = document.getElementById('gift-box');
    const giftBoxContainer = document.getElementById('gift-box-container');
    const cakeRevealed = document.getElementById('cake-revealed');
    const icingSelection = document.getElementById('icing-selection');
    if (openBoxButton) {
        openBoxButton.disabled = true;
        openBoxButton.style.opacity = '0.7';
        openBoxButton.style.cursor = 'not-allowed';
        openBoxButton.textContent = 'Opening...';
    }
    giftBox.classList.add('open');
    createBoxConfetti();
    setTimeout(() => {
        giftBoxContainer.classList.add('disappearing');
        setTimeout(() => {
            if (openBoxButton) openBoxButton.classList.add('hidden');
            giftBoxContainer.style.display = 'none';
            cakeRevealed.classList.remove('hidden');
            cakeRevealed.classList.add('revealing');
            setTimeout(() => {
                icingSelection.classList.remove('hidden');
                setupIcingSelection();
            }, 500);
        }, 500);
    }, 1500);
}
function setupIcingSelection() {
    const icingOptions = document.querySelectorAll('.icing-option-btn');
    const icingElement = document.getElementById('cake-icing');
    const icingSelection = document.getElementById('icing-selection');
    if (!icingOptions.length || !icingElement) return;
    icingOptions.forEach(option => {
        option.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (isIcingSelected) return;
            icingOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            const flavor = option.getAttribute('data-flavor');
            const color = option.getAttribute('data-color');
            setIcingColors(flavor, color);
            applyIcingToCake();
            isIcingSelected = true;
            if (icingSelection) {
                icingSelection.classList.add('disappearing');
                setTimeout(() => {
                    icingSelection.classList.add('hidden');
                }, 500);
            }
            setTimeout(() => {
                setupIcingDecision();
            }, 300);
        });
    });
}
function setupIcingDecision() {
    const cakeActions = document.getElementById('cake-actions');
    if (!cakeActions) return;
    cakeActions.innerHTML = '';
    const decisionContainer = document.createElement('div');
    decisionContainer.className = 'decision-container';
    decisionContainer.style.display = 'flex';
    decisionContainer.style.gap = '1rem';
    decisionContainer.style.marginTop = '2rem';
    decisionContainer.style.justifyContent = 'center';
    decisionContainer.style.flexWrap = 'wrap';
    const changeIcingBtn = document.createElement('button');
    changeIcingBtn.className = 'gradient-btn';
    changeIcingBtn.style.background = 'linear-gradient(90deg, #ff2424, #dd222bff)';
    changeIcingBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="margin-right: 8px;">
            <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Change Icing</span>
    `;
    const FinalizeBtn = document.createElement('button');
    FinalizeBtn.className = 'gradient-btn';
    FinalizeBtn.style.background = 'linear-gradient(90deg, #10b981, #34d399)';
    FinalizeBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="margin-right: 8px;">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Finalize</span>
    `;
    changeIcingBtn.addEventListener('click', (event) => {
        event.preventDefault();
        changeIcingBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            changeIcingBtn.style.transform = '';
        }, 150);
        isIcingSelected = false;
        isIcingFinalized = false;
        cakeActions.innerHTML = '';
        const icingElement = document.getElementById('cake-icing');
        const drip1 = document.getElementById('drip1');
        const drip2 = document.getElementById('drip2');
        const drip3 = document.getElementById('drip3');
        const candleCenter = document.getElementById('candle-center');
        const candleLeft = document.getElementById('candle-left');
        const candleRight = document.getElementById('candle-right');
        if (icingElement) {
            icingElement.classList.add('hidden');
            const existingInner = icingElement.querySelector('.icing-inner');
            if (existingInner) existingInner.remove();
        }
        if (drip1) drip1.classList.add('hidden');
        if (drip2) drip2.classList.add('hidden');
        if (drip3) drip3.classList.add('hidden');
        const candles = [candleCenter, candleLeft, candleRight];
        candles.forEach(candle => {
            if (candle) {
                candle.classList.add('hidden');
                candle.innerHTML = '';
            }
        });
        const icingOptions = document.querySelectorAll('.icing-option-btn');
        icingOptions.forEach(opt => opt.classList.remove('selected'));
        const icingSelection = document.getElementById('icing-selection');
        if (icingSelection) {
            icingSelection.classList.remove('hidden');
            icingSelection.classList.remove('disappearing');
        }
    });
    FinalizeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        FinalizeBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            FinalizeBtn.style.transform = '';
        }, 150);
        isIcingFinalized = true;
        cakeActions.innerHTML = '';
        const lightButton = document.getElementById('btn-light');
        if (lightButton) {
            lightButton.classList.remove('hidden');
            lightButton.style.display = 'inline-flex';
            lightButton.style.visibility = 'visible';
            lightButton.style.opacity = '1';
            setupCandleLighting();
        } else {
            const newLightButton = document.createElement('button');
            newLightButton.id = 'btn-light';
            newLightButton.className = 'gradient-btn';
            newLightButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 2s4 4 4 8a4 4 0 1 1-8 0c0-4 4-8 4-8z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Light the Birthday Candles</span>
            `;
            cakeActions.appendChild(newLightButton);
            setupCandleLighting();
        }
    });
    decisionContainer.appendChild(changeIcingBtn);
    decisionContainer.appendChild(FinalizeBtn);
    cakeActions.appendChild(decisionContainer);
}
function setIcingColors(flavor, color) {
    switch(flavor) {
        case 'vanilla':
            selectedIcingColor = '#fff3e6';
            selectedIcingInnerColor = '#f5ead8';
            selectedDripColor = '#f0e4d0';
            break;
        case 'strawberry':
            selectedIcingColor = '#ffb6c1';
            selectedIcingInnerColor = '#ffccd5';
            selectedDripColor = '#ffccd5';
            break;
        case 'butterscotch':
            selectedIcingColor = '#ffd700';
            selectedIcingInnerColor = '#ffed4e';
            selectedDripColor = '#ffed4e';
            break;
        case 'chocolate':
            selectedIcingColor = '#8b4513';
            selectedIcingInnerColor = '#a0522d';
            selectedDripColor = '#a0522d';
            break;
        case 'orange':
            selectedIcingColor = '#ffa500';
            selectedIcingInnerColor = '#e69500';
            selectedDripColor = '#e69500';
            break;
        default:
            selectedIcingColor = '#fff3e6';
            selectedIcingInnerColor = '#f5ead8';
            selectedDripColor = '#f0e4d0';
    }
}
function applyIcingToCake() {
    const icingElement = document.getElementById('cake-icing');
    const drip1 = document.getElementById('drip1');
    const drip2 = document.getElementById('drip2');
    const drip3 = document.getElementById('drip3');
    const candleCenter = document.getElementById('candle-center');
    const candleLeft = document.getElementById('candle-left');
    const candleRight = document.getElementById('candle-right');
    if (!icingElement) return;
    icingElement.classList.remove('hidden');
    icingElement.style.backgroundColor = selectedIcingColor;
    const innerIcing = document.createElement('div');
    innerIcing.className = 'icing-inner';
    innerIcing.style.position = 'absolute';
    innerIcing.style.top = '4px';
    innerIcing.style.right = '5px';
    innerIcing.style.bottom = '6px';
    innerIcing.style.left = '5px';
    innerIcing.style.backgroundColor = selectedIcingInnerColor;
    innerIcing.style.borderRadius = '50%';
    innerIcing.style.zIndex = '1';
    innerIcing.style.boxShadow = '0 0 4px currentColor, 0 0 4px currentColor, 0 0 4px currentColor';
    innerIcing.style.transition = 'background-color 0.5s ease';
    const existingInner = icingElement.querySelector('.icing-inner');
    if (existingInner) existingInner.remove();
    icingElement.appendChild(innerIcing);
    if (drip1) {
        drip1.classList.remove('hidden');
        drip1.classList.add('revealing');
        drip1.style.backgroundColor = selectedDripColor;
    }
    if (drip2) {
        drip2.classList.remove('hidden');
        drip2.classList.add('revealing');
        drip2.style.backgroundColor = selectedDripColor;
    }
    if (drip3) {
        drip3.classList.remove('hidden');
        drip3.classList.add('revealing');
        drip3.style.backgroundColor = selectedDripColor;
    }
    const candles = [candleCenter, candleLeft, candleRight];
    candles.forEach((candle, index) => {
        if (candle) {
            candle.classList.remove('hidden');
            candle.style.opacity = '0';
            candle.style.transform = 'translateY(20px)';
            candle.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            setTimeout(() => {
                candle.style.opacity = '1';
                candle.style.transform = 'translateY(0)';
            }, 100 + (index * 100));
        }
    });
    icingElement.style.transform = 'scale(1.05)';
    icingElement.style.opacity = '0';
    icingElement.style.transition = 'transform 0.5s ease, opacity 0.5s ease, background-color 0.5s ease';
    setTimeout(() => {
        icingElement.style.transform = 'scale(1)';
        icingElement.style.opacity = '1';
    }, 50);
    setTimeout(() => {
        if (drip1) drip1.classList.remove('revealing');
        if (drip2) drip2.classList.remove('revealing');
        if (drip3) drip3.classList.remove('revealing');
    }, 1000);
}
function createBoxConfetti() {
    const giftBoxContainer = document.getElementById('gift-box-container');
    if (!giftBoxContainer) return;
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'box-confetti';
    const colors = [
        ['#8B5CF6', '#EC4899'],
        ['#F472B6', '#FB7185'],
        ['#A78BFA', '#C084FC'],
        ['#FBBF24', '#F59E0B'],
        ['#34D399', '#10B981']
    ];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        const colorSet = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.setProperty('--color1', colorSet[0]);
        confetti.style.setProperty('--color2', colorSet[1]);
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.animationDelay = `${Math.random() * 0.5}s`;
        confetti.style.animationDuration = `${1 + Math.random() * 1}s`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confettiContainer.appendChild(confetti);
    }
    giftBoxContainer.appendChild(confettiContainer);
    setTimeout(() => {
        if (confettiContainer.parentNode) {
            confettiContainer.remove();
        }
    }, 2000);
}
function setupCandleLighting() {
    const lightButton = document.getElementById('btn-light');
    const candleCenter = document.getElementById('candle-center');
    const candleLeft = document.getElementById('candle-left');
    const candleRight = document.getElementById('candle-right');
    const birthdayNote = document.getElementById('birthday-note');
    if (!lightButton) return;
    const newLightButton = lightButton.cloneNode(true);
    lightButton.parentNode.replaceChild(newLightButton, lightButton);
    newLightButton.addEventListener('click', (event) => {
        event.preventDefault();
        if (isCandleLit) return;
        isCandleLit = true;
        const candles = [
            { element: candleCenter, delay: 0 },
            { element: candleLeft, delay: 200 },
            { element: candleRight, delay: 400 }
        ];
        candles.forEach(candle => {
            setTimeout(() => {
                const flame = document.createElement('div');
                flame.className = 'flame';
                candle.element.appendChild(flame);
            }, candle.delay);
        });
        newLightButton.disabled = true;
        newLightButton.style.opacity = '0.7';
        newLightButton.style.cursor = 'not-allowed';
        newLightButton.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span>Candles Lit!</span>
        `;
        if (window.confetti) {
            setTimeout(() => {
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.6 },
                    colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6"]
                });
                setTimeout(() => {
                    confetti({
                        particleCount: 120,
                        spread: 70,
                        origin: { y: 0.5 },
                        colors: ["#8B5CF6", "#A78BFA", "#C084FC", "#D8B4FE", "#F0ABFC"]
                    });
                }, 300);
                setTimeout(() => {
                    confetti({
                        particleCount: 80,
                        angle: 60,
                        spread: 80,
                        origin: { x: 0, y: 0.6 },
                        colors: ["#FF3CAC", "#F687B3", "#F472B6"]
                    });
                    confetti({
                        particleCount: 80,
                        angle: 120,
                        spread: 80,
                        origin: { x: 1, y: 0.6 },
                        colors: ["#8B5CF6", "#A78BFA", "#C084FC"]
                    });
                }, 600);
            }, 500);
        }
        setTimeout(() => {
            if (birthdayNote) {
                birthdayNote.innerHTML = '';
                birthdayNote.classList.remove('hidden');
            }
            showBlowOptions();
        }, 1000);
    });
}
function showBlowOptions() {
    const cakeActions = document.getElementById('cake-actions');
    if (!cakeActions) return;
    cakeActions.innerHTML = '';
    const blowOptionsContainer = document.createElement('div');
    blowOptionsContainer.className = 'blow-options-container';
    blowOptionsContainer.style.display = 'flex';
    blowOptionsContainer.style.flexDirection = 'column';
    blowOptionsContainer.style.alignItems = 'center';
    blowOptionsContainer.style.gap = '1rem';
    blowOptionsContainer.style.marginTop = '1rem';
    blowOptionsContainer.style.width = '100%';
    const micRequestButton = document.createElement('button');
    micRequestButton.id = 'mic-request-btn';
    micRequestButton.className = 'gradient-btn mic-enable-btn';
    micRequestButton.style.background = 'linear-gradient(90deg, #8B5CF6, #A78BFA)';
    micRequestButton.style.border = '2px solid rgba(255, 255, 255, 0.3)';
    micRequestButton.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.6)';
    micRequestButton.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" stroke-width="1.4"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="1.4"/>
            <path d="M12 19v4" stroke="currentColor" stroke-width="1.4"/>
            <path d="M8 23h8" stroke="currentColor" stroke-width="1.4"/>
        </svg>
        <span style="font-size: 1.1rem;">Enable Microphone to Blow Out Candles</span>
    `;
    const micStatus = document.createElement('div');
    micStatus.id = 'mic-status';
    micStatus.style.color = 'white';
    micStatus.style.fontSize = '0.9rem';
    micStatus.style.textAlign = 'center';
    micStatus.style.marginTop = '0.5rem';
    micStatus.style.display = 'none';
    micStatus.innerHTML = `
        <div style="text-align: center; margin-bottom: 15px; display: none;" id="mic-activation-message">
            <div style="font-size: 2rem; margin-bottom: 5px;">💨</div>
            <p style="margin: 0; color: white; font-size: 1rem; font-weight: bold;">
                Activating microphone...
            </p>
            <p style="margin: 5px 0 0 0; color: #d1d5db; font-size: 0.9rem;">
                Please wait while microphone is being calibrated
            </p>
        </div>
        <div style="display: flex; align-items: center; justify-content: center; gap: 15px; margin-top: 15px;">
            <div id="mic-level" style="width: 200px; height: 12px; background: rgba(255,255,255,0.1); border-radius: 6px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2);">
                <div id="mic-level-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #10b981, #34d399); transition: width 0.1s; border-radius: 6px;"></div>
            </div>
            <span id="mic-text" style="font-size: 1rem; min-width: 200px; text-align: left; font-weight: 500;">Initializing...</span>
        </div>
    `;
    const buttonContainer = document.createElement('div');
    buttonContainer.style.display = 'flex';
    buttonContainer.style.flexDirection = 'column';
    buttonContainer.style.gap = '0.8rem';
    buttonContainer.style.width = '100%';
    buttonContainer.style.alignItems = 'center';
    buttonContainer.appendChild(micRequestButton);
    blowOptionsContainer.appendChild(buttonContainer);
    blowOptionsContainer.appendChild(micStatus);
    cakeActions.appendChild(blowOptionsContainer);
    micRequestButton.addEventListener('click', async (e) => {
        e.preventDefault();
        micRequestButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            micRequestButton.style.transform = '';
        }, 150);
        const activationMessage = document.getElementById('mic-activation-message');
        if (activationMessage) {
            activationMessage.style.display = 'block';
        }
        micStatus.style.display = 'block';
        micRequestButton.disabled = true;
        micRequestButton.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 21l18-18M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" stroke-width="1.4"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="1.4"/>
                <path d="M12 19v4" stroke="currentColor" stroke-width="1.4"/>
                <path d="M8 23h8" stroke="currentColor" stroke-width="1.4"/>
            </svg>
            <span style="font-size: 1.1rem;">Requesting Microphone Access...</span>
        `;
        micRequestButton.setAttribute('style',
            'background: linear-gradient(90deg, #f59e0b, #d97706) !important; ' +
            'background-image: linear-gradient(90deg, #f59e0b, #d97706) !important; ' +
            'border: 2px solid rgba(255, 255, 255, 0.3) !important; ' +
            'box-shadow: 0 8px 25px rgba(245, 158, 11, 0.6) !important;'
        );
        try {
            await setupMicrophone();
            if (activationMessage) {
                activationMessage.style.display = 'none';
            }
            micRequestButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.4"/>
                </svg>
                <span style="font-size: 1.1rem;">Microphone Ready - Blow Now!</span>
            `;
            micRequestButton.setAttribute('style',
                'background: linear-gradient(90deg, #10b981, #34d399) !important; ' +
                'background-image: linear-gradient(90deg, #10b981, #34d399) !important; ' +
                'border: 2px solid rgba(255, 255, 255, 0.3) !important; ' +
                'box-shadow: 0 8px 25px rgba(16, 185, 129, 0.6) !important;'
            );
        } catch (error) {
            console.error('Microphone setup failed:', error);
            micStatus.innerHTML = `
                <div style="background: rgba(239, 68, 68, 0.1); padding: 10px; border-radius: 8px; border: 2px solid #ef4444; margin-top: 10px;">
                    <p style="color:#ef4444; margin:0; font-weight:bold;">❌ Microphone access denied</p>
                    <p style="color:#fca5a5; margin:5px 0 0 0; font-size:0.85rem;">
                        Please allow microphone access to blow out the candles.
                        <br>Refresh the page and click "Allow" when prompted.
                    </p>
                </div>
            `;
            micStatus.style.display = 'block';
            micRequestButton.disabled = false;
            micRequestButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M12 19v4" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M8 23h8" stroke="currentColor" stroke-width="1.4"/>
                </svg>
                <span style="font-size: 1.1rem;">Try Again - Enable Microphone</span>
            `;
            micRequestButton.setAttribute('style',
                'background: linear-gradient(90deg, #ef4444, #dc2626) !important; ' +
                'background-image: linear-gradient(90deg, #ef4444, #dc2626) !important; ' +
                'border: 2px solid rgba(255, 255, 255, 0.3) !important; ' +
                'box-shadow: 0 8px 25px rgba(239, 68, 68, 0.6) !important;'
            );
        }
    });
}
async function setupMicrophone() {
    const micLevelBar = document.getElementById('mic-level-bar');
    const micText = document.getElementById('mic-text');
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false
            }
        });
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);
        microphone.connect(analyser);
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.3;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        isBlowing = true;
        let ambientSum = 0;
        for (let i = 0; i < 10; i++) {
            analyser.getByteFrequencyData(dataArray);
            let sum = 0;
            for (let j = 0; j < bufferLength; j++) {
                sum += dataArray[j];
            }
            ambientSum += sum / bufferLength;
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        const ambientLevel = ambientSum / 10;
        console.log('Quick calibration complete. Ambient level:', ambientLevel);
        if (micText) {
            micText.textContent = 'Ready! Blow gently now!';
            micText.style.color = '#34d399';
        }
        const micBlowButton = document.querySelector('.blow-options-container .gradient-btn');
        if (micBlowButton) {
            micBlowButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 21l18-18M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M12 19v4" stroke="currentColor" stroke-width="1.4"/>
                    <path d="M8 23h8" stroke="currentColor" stroke-width="1.4"/>
                </svg>
                <span>Microphone Ready - Blow Now!</span>
            `;
            micBlowButton.setAttribute('style',
                'background: linear-gradient(90deg, #10b981, #34d399) !important; ' +
                'background-image: linear-gradient(90deg, #10b981, #34d399) !important; ' +
                'border: 2px solid rgba(255, 255, 255, 0.3) !important; ' +
                'box-shadow: 0 8px 25px rgba(16, 185, 129, 0.6) !important;'
            );
        }
        function startBlowDetection() {
            function checkBlow() {
                if (!isBlowing || isCandlesOut) return;
                analyser.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < bufferLength; i++) {
                    sum += dataArray[i];
                }
                let currentVolume = sum / bufferLength;
                let blowStrength = Math.min(100, (currentVolume / 255) * 100);
                if (micLevelBar) {
                    micLevelBar.style.width = `${blowStrength}%`;
                    if (blowStrength > 15) {
                        micLevelBar.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
                    } else if (blowStrength > 8) {
                        micLevelBar.style.background = 'linear-gradient(90deg, #f59e0b, #d97706)';
                    } else {
                        micLevelBar.style.background = 'linear-gradient(90deg, #10b981, #059669)';
                    }
                }
                if (micText) {
                    if (blowStrength > 15) {
                        micText.textContent = `💨 PERFECT! ${Math.round(blowStrength)}%`;
                        micText.style.color = '#ef4444';
                        if (!isCandlesOut && blowStrength > 15) {
                            setTimeout(() => {
                                blowOutCandles();
                            }, 300);
                        }
                    } else if (blowStrength > 8) {
                        micText.textContent = `🎯 Good breath! ${Math.round(blowStrength)}%`;
                        micText.style.color = '#f59e0b';
                    } else if (blowStrength > 3) {
                        micText.textContent = `👍 Detected: ${Math.round(blowStrength)}%`;
                        micText.style.color = '#10b981';
                    } else {
                        micText.textContent = 'Quiet... Gentle breath works!';
                        micText.style.color = '#9ca3af';
                    }
                }
                requestAnimationFrame(checkBlow);
            }
            checkBlow();
        }
        startBlowDetection();
    } catch (error) {
        console.error('Error accessing microphone:', error);
        if (micText) {
            micText.textContent = '❌ Microphone Error';
            micText.style.color = '#ef4444';
        }
        isBlowing = false;
        throw error;
    }
}
function stopMicrophone() {
    if (microphone) {
        microphone.disconnect();
        microphone = null;
    }
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
    analyser = null;
}
function blowOutCandles() {
    if (isCandlesOut) return;
    console.log('🔥 CANDLES BEING EXTINGUISHED!');
    isCandlesOut = true;
    stopMicrophone();
    isBlowing = false;
    const cakeActions = document.getElementById('cake-actions');
    if (cakeActions) {
        cakeActions.innerHTML = '';
    }
    const candles = [
        document.getElementById('candle-center'),
        document.getElementById('candle-left'),
        document.getElementById('candle-right')
    ];
    candles.forEach((candle, index) => {
        if (candle) {
            setTimeout(() => {
                const flame = candle.querySelector('.flame');
                if (flame) {
                    flame.style.animation = 'flameOut 0.8s ease-out forwards';
                    setTimeout(() => {
                        createSmokeEffect(candle);
                    }, 300);
                }
            }, index * 200);
        }
    });
    setTimeout(() => {
        triggerConfetti();
        setTimeout(() => {
            replaceWithNextButton();
        }, 1500);
    }, 1000);
}
function createSmokeEffect(candleElement) {
    const smoke = document.createElement('div');
    smoke.className = 'smoke-effect';
    smoke.style.position = 'absolute';
    smoke.style.top = '-40px';
    smoke.style.left = '50%';
    smoke.style.transform = 'translateX(-50%)';
    smoke.style.width = '20px';
    smoke.style.height = '20px';
    smoke.style.background = 'radial-gradient(circle, rgba(100,100,100,0.6) 0%, rgba(100,100,100,0) 70%)';
    smoke.style.borderRadius = '50%';
    smoke.style.animation = 'smokeRise 1.5s ease-out forwards';
    candleElement.appendChild(smoke);
    setTimeout(() => {
        if (smoke.parentNode) {
            smoke.remove();
        }
    }, 1500);
}
function triggerConfetti() {
    if (window.confetti) {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6"]
        });
        setTimeout(() => {
            confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.5 },
                colors: ["#8B5CF6", "#A78BFA", "#C084FC", "#D8B4FE", "#F0ABFC"]
            });
        }, 400);
        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 60,
                spread: 80,
                origin: { x: 0, y: 0.6 },
                colors: ["#FF3CAC", "#F687B3", "#F472B6"]
            });
            confetti({
                particleCount: 100,
                angle: 120,
                spread: 80,
                origin: { x: 1, y: 0.6 },
                colors: ["#8B5CF6", "#A78BFA", "#C084FC"]
            });
        }, 800);
    }
}
function replaceWithNextButton() {
    const cakeActions = document.getElementById('cake-actions');
    if (!cakeActions) return;
    cakeActions.innerHTML = '';
    const nextButton = document.createElement('button');
    nextButton.className = 'gradient-btn';
    nextButton.innerHTML = `
        <span>Read Your Special Message</span>
        <svg width="18" height="18" viewBox="0 0 24 24" style="margin-left:8px;">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" stroke-width="1.4" 
                    stroke-linecap="round" stroke-linejoin="round" fill="none"></path>
        </svg>
    `;
    nextButton.addEventListener('click', (event) => {
        event.preventDefault();
        gotoMessage();
    });
    cakeActions.appendChild(nextButton);
}
function triggerMessageConfetti() {
    confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.4 },
        colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6"]
    });
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.5 },
            colors: ["#8B5CF6", "#A78BFA", "#C084FC", "#D8B4FE", "#F0ABFC"]
        });
    }, 400);
    setTimeout(() => {
        confetti({
            particleCount: 80,
            angle: 60,
            spread: 80,
            origin: { x: 0, y: 0.4 },
            colors: ["#FF3CAC", "#F687B3", "#F472B6"]
        });
        confetti({
            particleCount: 80,
            angle: 120,
            spread: 80,
            origin: { x: 1, y: 0.4 },
            colors: ["#8B5CF6", "#A78BFA", "#C084FC"]
        });
    }, 800);
}
function setupMessage() {
    const revealButton = document.getElementById('btn-reveal-message');
    const celebrateButton = document.getElementById('btn-celebrate');
    const messageText = document.getElementById('message-text');
    const messagePlaceholder = document.getElementById('message-placeholder');
    const messageContent = [
        "Happy Birthday, Siri! 🎂✨",
        "It’s kind of crazy to think about how it’s been six years since I first knew you. Back then, I never imagined you’d become someone so meaningful in my life. Getting to know you, talking to you, and just sharing moments always felt so natural and easy.",
        "What I’ve always admired about you is not just how you present yourself, but who you are deep down. Your heart, your values, and your nature. That’s something really rare, and it’s something I’ve always respected a lot.",
        "In many ways, knowing you has influenced me to grow and become better, and I’m genuinely grateful for that. No matter how things are now, I still look back at everything with a lot of respect and good memories.",
        "You’ll always be someone special in your own way, and I truly mean that. “Bangaaram” was never just a word. I’ve always seen you as someone really valuable.",
        "On your special day, I just want to wish you happiness, peace, and everything good that life has to offer. I hope you keep smiling, growing, and doing amazing things.",
        "Have a wonderful year, Siri. Take care and always be happy",
        //"I know things might still not be the same between us, and I understand that. This will be my last message, and I won’t disturb you again after this. I just request you to read it once, till the end.",
        //"Six years ago, when I first saw you, I never thought you would become this important in my life. Back then, you were just someone I knew. But slowly, without even realizing it, you became someone who influenced me deeply. Talking to you, spending time, getting to know you, it all felt natural and effortless, like things were just falling into place on their own.",
        //"As I got to know you better, I realized how special you were to me. Not just because of how you looked or how you spoke, but because of who you are as a person, your heart, your values, and your nature. That’s something I always respected.",
        //"From that point, a lot of the effort I put into myself had a part of you in it. I tried to grow and become better, not to impress you, but because loving you inspired me to. When things ended the way they did, it was difficult for me, but even now, I carry a lot of gratitude for you.",
        //"Thank you for being the most beautiful chapter of my life. You’ve shaped the way I think and the person I am today in many ways. And if I ever hurt you at any point, knowingly or unknowingly, I’m really sorry for that. It was never intentional, and my feelings for you were always genuine.",
        //"It’s not easy to accept how things ended, and I did once imagine a future where we stayed in each other’s lives. But I’ve come to understand that not everything we hope for works out that way. I respect your decision and your space completely. Even if we don’t stay connected, you’ll always be an important memory of my journey.",
        //"No matter where life goes, you’ll always remain someone special to me. Some memories and people stay with us quietly, and you’re one of them. Even writing this brings a lot of emotions, but I guess that just shows how meaningful it all was.",
        //"When I called you \"bangaaram,\" I truly meant it. You are someone valuable in ways I can’t fully explain. You’ll always be in my prayers, and I sincerely wish that life gives you happiness, peace, and everything you deserve.",
        //"With this, I just want to step back and let things be. I won’t be a part of your life anymore, Because this is what you wished for, and since I loved you so much, if you are happy with me being away from your life then you can have it, but I’ll always carry the memories with respect and without any negativity.",
        //"For the one last time, I wish you a very Happy Birthday, Siri. May your life be filled with peace, love, and genuine smiles. Take care of yourself. Always be happy.",
        "Goodbye✌️😁",
        "With lots of love,💖",
        "Anishith Reddy"
    ];
    if (revealButton) {
        revealButton.addEventListener('click', async (event) => {
            event.preventDefault();
            revealButton.disabled = true;
            revealButton.style.opacity = '0.7';
            revealButton.style.cursor = 'not-allowed';
            revealButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 2v6m0 4.01V12m0 10v-6m0-4V12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" stroke-width="1.5"/>
                </svg>
                <span>Revealing Message...</span>
            `;
            if (messagePlaceholder) {
                messagePlaceholder.classList.add('hidden');
            }
            if (messageText) {
                messageText.classList.remove('hidden');
                messageText.innerHTML = '';
                messageText.style.overflow = 'visible';
                messageText.style.maxHeight = 'none';
                const textContainer = document.createElement('div');
                textContainer.className = 'typing-container';
                textContainer.style.width = '100%';
                textContainer.style.boxSizing = 'border-box';
                textContainer.style.minHeight = '250px';
                messageText.appendChild(textContainer);
                for (let i = 0; i < messageContent.length; i++) {
                    const line = messageContent[i];
                    if (line === "") {
                        const emptyLine = document.createElement('p');
                        emptyLine.className = 'typewriter-line';
                        emptyLine.style.height = '1.7rem';
                        emptyLine.style.margin = '0.5rem 0';
                        emptyLine.style.opacity = '0';
                        emptyLine.style.animation = 'fadeIn 0.3s ease forwards';
                        emptyLine.style.width = '100%';
                        emptyLine.style.boxSizing = 'border-box';
                        emptyLine.style.visibility = 'hidden';
                        textContainer.appendChild(emptyLine);
                        await delay(200);
                        continue;
                    }
                    const lineElement = document.createElement('p');
                    lineElement.className = 'typewriter-line';
                    lineElement.style.opacity = '0';
                    lineElement.style.wordWrap = 'break-word';
                    lineElement.style.overflowWrap = 'break-word';
                    lineElement.style.whiteSpace = 'normal';
                    lineElement.style.width = '100%';
                    lineElement.style.boxSizing = 'border-box';
                    lineElement.style.minHeight = '1.7em';
                    lineElement.style.display = 'block';
                    const textSpan = document.createElement('span');
                    textSpan.style.display = 'inline';
                    textSpan.style.width = '100%';
                    lineElement.appendChild(textSpan);
                    textContainer.appendChild(lineElement);
                    for (let j = 0; j <= line.length; j++) {
                        textSpan.textContent = line.substring(0, j);
                        await delay(30 + Math.random() * 20);
                        if (j === line.length) {
                            const cursor = document.createElement('span');
                            cursor.className = 'cursor';
                            cursor.style.visibility = 'visible';
                            lineElement.appendChild(cursor);
                            await delay(300);
                            cursor.remove();
                        }
                    }
                    lineElement.style.opacity = '1';
                    lineElement.style.transition = 'opacity 0.3s ease';
                    if (line.includes("❤️") || line.includes("💗") || i === messageContent.length - 1) {
                        await delay(500);
                    } else {
                        await delay(200);
                    }
                }
                messageText.classList.add('revealed');
                if (celebrateButton) {
                    celebrateButton.classList.remove('hidden');
                    celebrateButton.style.display = 'inline-flex';
                    celebrateButton.style.visibility = 'visible';
                    celebrateButton.style.opacity = '1';
                }
                revealButton.classList.add('hidden');
                setTimeout(() => {
                    if (window.confetti) {
                        triggerMessageConfetti();
                    }
                }, 500);
            }
        });
    }
    if (celebrateButton) {
        celebrateButton.addEventListener('click', async (event) => {
            event.preventDefault();
            isCelebrated = true;
            celebrateButton.disabled = true;
            celebrateButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style="margin-right: 8px;">
                    <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" stroke-width="1.5"/>
                </svg>
                <span>Celebrating...</span>
            `;
            if (window.confetti) {
                confetti({
                    particleCount: 400,
                    spread: 150,
                    origin: { y: 0.6 },
                    colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6", "#8B5CF6", "#EC4899", "#FBBF24", "#34D399"]
                });
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => {
                        confetti({
                            particleCount: 150,
                            spread: 100,
                            origin: { y: 0.5 },
                            colors: ["#FF3CAC", "#F687B3", "#D8B4FE", "#C084FC", "#F472B6", "#8B5CF6"]
                        });
                        confetti({
                            particleCount: 80,
                            angle: 60,
                            spread: 80,
                            origin: { x: 0, y: 0.6 }
                        });
                        confetti({
                            particleCount: 80,
                            angle: 120,
                            spread: 80,
                            origin: { x: 1, y: 0.6 }
                        });
                    }, i * 300);
                }
            }
            setTimeout(() => {
                celebrateButton.classList.add('hidden');
                celebrateButton.style.display = 'none';
            }, 3500);
        });
    }
}
function gotoIntro() {
    showScreen('intro');
    setTimeout(() => {
        setupIntro();
    }, 100);
}
function gotoPhotos() {
    showScreen('photos');
    setTimeout(() => {
        setupPhotos();
    }, 100);
}
function gotoCake() {
    showScreen('cake');
    setTimeout(() => {
        setupCake();
    }, 100);
}
function gotoMessage() {
    removeBirthdayBanners();
    showScreen('message');
    setTimeout(() => {
        const messageBox = document.querySelector('.message-box');
        if (messageBox) {
            messageBox.style.opacity = '0';
            messageBox.style.transform = 'translateY(20px)';
            messageBox.style.transition = 'all 0.5s ease';
            setTimeout(() => {
                messageBox.style.opacity = '1';
                messageBox.style.transform = 'translateY(0)';
            }, 50);
        }
        const messageText = document.getElementById('message-text');
        const messagePlaceholder = document.getElementById('message-placeholder');
        const revealButton = document.getElementById('btn-reveal-message');
        const celebrateButton = document.getElementById('btn-celebrate');
        if (messageText) {
            messageText.classList.add('hidden');
            messageText.classList.remove('revealed');
            messageText.innerHTML = '';
            messageText.style.overflow = 'visible';
            messageText.style.maxHeight = 'none';
        }
        if (messagePlaceholder) {
            messagePlaceholder.classList.remove('hidden');
        }
        if (revealButton) {
            revealButton.classList.remove('hidden');
            revealButton.disabled = false;
            revealButton.style.opacity = '1';
            revealButton.style.cursor = 'pointer';
            revealButton.style.display = 'inline-flex';
            revealButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Reveal the Special Message</span>
            `;
        }
        if (celebrateButton) {
            celebrateButton.classList.add('hidden');
            celebrateButton.disabled = false;
            celebrateButton.style.opacity = '1';
            celebrateButton.style.cursor = 'pointer';
            celebrateButton.style.display = 'inline-flex';
            celebrateButton.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" stroke-width="1.5"/>
                </svg>
                <span>Celebrate Your Birthday!</span>
            `;
        }
        isCelebrated = false;
        setupMessage();
    }, 100);
}
function init() {
    console.log('Initializing birthday experience...');
    showScreen('loader');
    setTimeout(() => {
        renderLoader();
    }, 100);
}
window.addEventListener('load', () => {
    console.log('Window loaded, starting initialization...');
    setTimeout(init, 100);
});
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOMContentLoaded, starting initialization...');
        setTimeout(init, 100);
    });
} else {
    console.log('Document already loaded, starting initialization...');
    setTimeout(init, 100);
}