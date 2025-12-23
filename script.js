/* ============================================
   Planet Explorer - Interactive Solar System
   Main JavaScript Module
   ============================================ */

// ============================================
// Configuration & Constants
// ============================================
const CONFIG = {
    // Animation settings
    BASE_ORBITAL_SPEED: 0.5, // degrees per frame (at 60fps)
    ANIMATION_FPS: 60,
    
    // Viewport settings
    VIEWPORT_SCALE: 1,
    ZOOM_SCALE: 3,
    
    // Orbit settings
    ORBIT_CENTER_X: 0,
    ORBIT_CENTER_Y: 0,
    BASE_ORBIT_RADIUS: 100, // Base unit for orbit scaling
};

// ============================================
// Planet Data Store
// ============================================
const PLANET_DATA = {
    sun: {
        name: 'Sun',
        shortDescription: 'The star at the center of our solar system',
        diameter_km: 1392700,
        orbital_period_days: 0, // Sun doesn't orbit
        num_moons: 0,
        color: '#ff9800',
        scaledRadius: 40,
        scaledOrbitRadius: 0,
        trivia: 'The Sun contains 99.86% of the solar system\'s mass!',
        type: 'star'
    },
    mercury: {
        name: 'Mercury',
        shortDescription: 'The smallest planet and closest to the Sun',
        diameter_km: 4879,
        orbital_period_days: 88,
        num_moons: 0,
        color: '#8c7853',
        scaledRadius: 6,
        scaledOrbitRadius: 120,
        trivia: 'Mercury has extreme temperature variations: 427°C during the day, -173°C at night.',
        type: 'planet'
    },
    venus: {
        name: 'Venus',
        shortDescription: 'The hottest planet with a thick, toxic atmosphere',
        diameter_km: 12104,
        orbital_period_days: 225,
        num_moons: 0,
        color: '#ffc649',
        scaledRadius: 9,
        scaledOrbitRadius: 160,
        trivia: 'Venus rotates backwards and a day on Venus is longer than its year!',
        type: 'planet'
    },
    earth: {
        name: 'Earth',
        shortDescription: 'Our home planet, the only known world with life',
        diameter_km: 12756,
        orbital_period_days: 365,
        num_moons: 1,
        color: '#4a90e2',
        scaledRadius: 11,
        scaledOrbitRadius: 200,
        trivia: 'Earth is the only planet not named after a Greek or Roman god.',
        type: 'planet',
        moons: [{
            name: 'Moon',
            scaledRadius: 3,
            scaledOrbitRadius: 25,
            orbital_period_days: 27.3
        }]
    },
    mars: {
        name: 'Mars',
        shortDescription: 'The Red Planet, future home for human exploration',
        diameter_km: 6792,
        orbital_period_days: 687,
        num_moons: 2,
        color: '#cd5c5c',
        scaledRadius: 8,
        scaledOrbitRadius: 280,
        trivia: 'Mars has the largest volcano in the solar system: Olympus Mons, three times taller than Mount Everest!',
        type: 'planet'
    },
    jupiter: {
        name: 'Jupiter',
        shortDescription: 'The largest planet, a gas giant with a Great Red Spot',
        diameter_km: 142984,
        orbital_period_days: 4333,
        num_moons: 95,
        color: '#d8ca9d',
        scaledRadius: 25,
        scaledOrbitRadius: 400,
        trivia: 'Jupiter acts as a cosmic vacuum cleaner, protecting inner planets from asteroids and comets.',
        type: 'planet'
    },
    saturn: {
        name: 'Saturn',
        shortDescription: 'Famous for its spectacular ring system',
        diameter_km: 120536,
        orbital_period_days: 10759,
        num_moons: 146,
        color: '#fad5a5',
        scaledRadius: 22,
        scaledOrbitRadius: 520,
        trivia: 'Saturn\'s rings are made mostly of ice particles and rocky debris, and are only about 10 meters thick!',
        type: 'planet'
    },
    uranus: {
        name: 'Uranus',
        shortDescription: 'An ice giant that rotates on its side',
        diameter_km: 51118,
        orbital_period_days: 30687,
        num_moons: 27,
        color: '#4fd0e7',
        scaledRadius: 16,
        scaledOrbitRadius: 640,
        trivia: 'Uranus rotates at a 98-degree angle, making it appear to roll around the Sun!',
        type: 'planet'
    },
    neptune: {
        name: 'Neptune',
        shortDescription: 'The windiest planet with supersonic storms',
        diameter_km: 49528,
        orbital_period_days: 60190,
        num_moons: 16,
        color: '#4169e1',
        scaledRadius: 15,
        scaledOrbitRadius: 760,
        trivia: 'Neptune has winds reaching speeds of up to 2,100 km/h, the fastest in the solar system!',
        type: 'planet'
    },
    pluto: {
        name: 'Pluto',
        shortDescription: 'A dwarf planet in the Kuiper Belt',
        diameter_km: 2374,
        orbital_period_days: 90553,
        num_moons: 5,
        color: '#c0c0c0',
        scaledRadius: 5,
        scaledOrbitRadius: 900,
        trivia: 'Pluto was reclassified as a dwarf planet in 2006, but it will always be special to many!',
        type: 'dwarf-planet'
    }
};

// ============================================
// Application State
// ============================================
const AppState = {
    isPlaying: true,
    speed: 1,
    currentZoom: null,
    showOrbits: false,
    theme: 'dark',
    reduceMotion: false,
    fontSize: 1,
    useRealData: true,
    animationFrameId: null,
    time: 0
};

// ============================================
// DOM References
// ============================================
const elements = {
    solarViewport: document.getElementById('solarViewport'),
    solarSystem: document.getElementById('solarSystem'),
    sun: document.getElementById('sun'),
    infoPanel: document.getElementById('infoPanel'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    speedSlider: document.getElementById('speedSlider'),
    speedValue: document.getElementById('speedValue'),
    themeToggle: document.getElementById('themeToggle'),
    orbitsToggle: document.getElementById('orbitsToggle'),
    zoomedOverlay: document.getElementById('zoomedOverlay'),
    backBtn: document.getElementById('backBtn'),
    zoomedContent: document.getElementById('zoomedContent'),
    orbitsOverlay: document.getElementById('orbitsOverlay'),
    fontSizeSlider: document.getElementById('fontSizeSlider'),
    reduceMotionBtn: document.getElementById('reduceMotionBtn'),
    quizBtn: document.getElementById('quizBtn'),
    quizModal: document.getElementById('quizModal'),
    quizCloseBtn: document.getElementById('quizCloseBtn'),
    quizBody: document.getElementById('quizBody'),
    dataToggleBtn: document.getElementById('dataToggleBtn')
};

// ============================================
// Initialization
// ============================================
function init() {
    setupEventListeners();
    createPlanets();
    drawOrbits();
    startAnimation();
    loadSettings();
    setupAccessibility();
}

// ============================================
// Planet Creation
// ============================================
function createPlanets() {
    const planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    
    planetOrder.forEach(planetKey => {
        const planetData = PLANET_DATA[planetKey];
        const planet = createPlanetElement(planetKey, planetData);
        elements.solarSystem.appendChild(planet);
        
        // Create moons if they exist
        if (planetData.moons) {
            planetData.moons.forEach((moon, index) => {
                const moonElement = createMoonElement(planetKey, moon, index);
                planet.appendChild(moonElement);
            });
        }
    });
}

function createPlanetElement(key, data) {
    const planet = document.createElement('div');
    planet.className = `celestial-body planet ${key}`;
    planet.id = key;
    planet.setAttribute('role', 'button');
    planet.setAttribute('tabindex', '0');
    planet.setAttribute('aria-label', `${data.name} - Click to view details`);
    planet.setAttribute('data-body', key);
    planet.style.setProperty('--planet-size', `${data.scaledRadius}px`);
    
    const glow = document.createElement('div');
    glow.className = 'body-glow';
    planet.appendChild(glow);
    
    const label = document.createElement('span');
    label.className = 'body-label';
    label.textContent = data.name;
    planet.appendChild(label);
    
    // Set initial position
    const angle = Math.random() * 360; // Random starting position
    updatePlanetPosition(planet, data.scaledOrbitRadius, angle);
    
    return planet;
}

function createMoonElement(planetKey, moonData, index) {
    const moon = document.createElement('div');
    moon.className = 'celestial-body moon';
    moon.setAttribute('data-moon', `${planetKey}-${index}`);
    moon.style.setProperty('--planet-size', `${moonData.scaledRadius}px`);
    
    const glow = document.createElement('div');
    glow.className = 'body-glow';
    moon.appendChild(glow);
    
    return moon;
}

// ============================================
// Animation Loop
// ============================================
function startAnimation() {
    if (AppState.animationFrameId) {
        cancelAnimationFrame(AppState.animationFrameId);
    }
    
    function animate() {
        if (AppState.isPlaying && !AppState.reduceMotion) {
            AppState.time += AppState.speed * CONFIG.BASE_ORBITAL_SPEED;
            
            const planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
            
            planetOrder.forEach(planetKey => {
                const planetData = PLANET_DATA[planetKey];
                const planetElement = document.getElementById(planetKey);
                
                if (planetElement && planetData.scaledOrbitRadius > 0) {
                    // Calculate orbital period (simplified)
                    const period = planetData.orbital_period_days || 365;
                    const speedFactor = 365 / period; // Normalize to Earth's period
                    const angle = (AppState.time * speedFactor) % 360;
                    
                    updatePlanetPosition(planetElement, planetData.scaledOrbitRadius, angle);
                    
                    // Update moon positions
                    if (planetData.moons) {
                        planetData.moons.forEach((moon, index) => {
                            const moonElement = planetElement.querySelector(`[data-moon="${planetKey}-${index}"]`);
                            if (moonElement) {
                                const moonAngle = (AppState.time * (365 / moon.orbital_period_days) * 10) % 360;
                                updateMoonPosition(moonElement, moon.scaledOrbitRadius, moonAngle);
                            }
                        });
                    }
                }
            });
        }
        
        AppState.animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();
}

function updatePlanetPosition(element, orbitRadius, angle) {
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * orbitRadius;
    const y = Math.sin(rad) * orbitRadius;
    
    element.style.transform = `translate(${x}px, ${y}px)`;
}

function updateMoonPosition(element, orbitRadius, angle) {
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * orbitRadius;
    const y = Math.sin(rad) * orbitRadius;
    
    element.style.transform = `translate(${x}px, ${y}px)`;
}

// ============================================
// Orbit Visualization
// ============================================
function drawOrbits() {
    const svg = elements.orbitsOverlay;
    svg.innerHTML = '';
    
    const planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
    
    planetOrder.forEach(planetKey => {
        const data = PLANET_DATA[planetKey];
        if (data.scaledOrbitRadius > 0) {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '50%');
            circle.setAttribute('cy', '50%');
            circle.setAttribute('r', data.scaledOrbitRadius);
            svg.appendChild(circle);
        }
    });
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
    // Play/Pause
    elements.playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Speed control
    elements.speedSlider.addEventListener('input', (e) => {
        AppState.speed = parseFloat(e.target.value);
        elements.speedValue.textContent = `${AppState.speed}x`;
    });
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Orbits toggle
    elements.orbitsToggle.addEventListener('click', toggleOrbits);
    
    // Planet clicks
    document.addEventListener('click', handlePlanetClick);
    document.addEventListener('keydown', handleKeyboard);
    
    // Back button
    elements.backBtn.addEventListener('click', closeZoomedView);
    
    // Accessibility
    elements.fontSizeSlider.addEventListener('input', (e) => {
        AppState.fontSize = parseFloat(e.target.value);
        document.documentElement.style.fontSize = `${16 * AppState.fontSize}px`;
    });
    
    elements.reduceMotionBtn.addEventListener('click', toggleReduceMotion);
    
    // Quiz
    elements.quizBtn.addEventListener('click', openQuiz);
    elements.quizCloseBtn.addEventListener('click', closeQuiz);
    
    // Data toggle
    elements.dataToggleBtn.addEventListener('click', toggleDataMode);
    
    // Modal backdrop click
    elements.quizModal.addEventListener('click', (e) => {
        if (e.target === elements.quizModal) {
            closeQuiz();
        }
    });
}

function handlePlanetClick(e) {
    const celestialBody = e.target.closest('.celestial-body');
    if (celestialBody && !celestialBody.classList.contains('moon')) {
        const bodyKey = celestialBody.getAttribute('data-body') || celestialBody.id;
        if (bodyKey && PLANET_DATA[bodyKey]) {
            selectPlanet(bodyKey);
        }
    }
}

function handleKeyboard(e) {
    if (e.key === 'Escape') {
        if (AppState.currentZoom) {
            closeZoomedView();
        } else if (elements.quizModal.classList.contains('active')) {
            closeQuiz();
        }
    }
    
    // Tab navigation for planets
    if (e.key === 'Enter' && document.activeElement.classList.contains('celestial-body')) {
        const bodyKey = document.activeElement.getAttribute('data-body') || document.activeElement.id;
        if (bodyKey && PLANET_DATA[bodyKey]) {
            selectPlanet(bodyKey);
        }
    }
}

// ============================================
// Planet Selection & Zoom
// ============================================
function selectPlanet(planetKey) {
    const planetData = PLANET_DATA[planetKey];
    if (!planetData) return;
    
    AppState.currentZoom = planetKey;
    const wasPlaying = AppState.isPlaying;
    
    if (wasPlaying) {
        togglePlayPause();
    }
    
    // Zoom to planet
    const planetElement = document.getElementById(planetKey);
    if (planetElement) {
        const rect = planetElement.getBoundingClientRect();
        const viewportRect = elements.solarViewport.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2 - viewportRect.left - viewportRect.width / 2;
        const centerY = rect.top + rect.height / 2 - viewportRect.top - viewportRect.height / 2;
        
        elements.solarSystem.style.transform = `translate(${-centerX}px, ${-centerY}px) scale(${CONFIG.ZOOM_SCALE})`;
    }
    
    // Show zoomed overlay
    showPlanetInfo(planetData);
    elements.zoomedOverlay.classList.add('active');
    elements.zoomedOverlay.setAttribute('aria-hidden', 'false');
}

function closeZoomedView() {
    AppState.currentZoom = null;
    elements.zoomedOverlay.classList.remove('active');
    elements.zoomedOverlay.setAttribute('aria-hidden', 'true');
    elements.solarSystem.style.transform = 'translate(0, 0) scale(1)';
    updateInfoPanel(null);
}

function showPlanetInfo(planetData) {
    const content = elements.zoomedContent;
    content.innerHTML = `
        <h2 id="zoomedTitle" style="font-size: 3rem; margin-bottom: 1rem; color: ${planetData.color}">
            ${planetData.name}
        </h2>
        <p style="font-size: 1.5rem; color: var(--text-secondary); margin-bottom: 2rem;">
            ${planetData.shortDescription}
        </p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem;">
            <div>
                <strong>Diameter:</strong><br>
                ${formatNumber(planetData.diameter_km)} km
            </div>
            <div>
                <strong>Orbital Period:</strong><br>
                ${planetData.orbital_period_days ? formatNumber(planetData.orbital_period_days) + ' days' : 'N/A'}
            </div>
            <div>
                <strong>Moons:</strong><br>
                ${planetData.num_moons}
            </div>
        </div>
        <p style="margin-top: 2rem; font-style: italic; color: var(--text-secondary);">
            ${planetData.trivia}
        </p>
    `;
    
    updateInfoPanel(planetData);
}

function updateInfoPanel(planetData) {
    const panelContent = elements.infoPanel.querySelector('.info-panel-content');
    
    if (!planetData) {
        panelContent.innerHTML = `
            <div class="info-placeholder">
                <p>Click on any planet to view detailed information</p>
            </div>
        `;
        elements.infoPanel.classList.remove('active');
        return;
    }
    
    elements.infoPanel.classList.add('active');
    
    const diameter = AppState.useRealData 
        ? formatNumber(planetData.diameter_km) + ' km'
        : `${planetData.scaledRadius * 10} units`;
    
    const orbitalPeriod = planetData.orbital_period_days
        ? (AppState.useRealData 
            ? formatNumber(planetData.orbital_period_days) + ' days'
            : `${Math.round(planetData.orbital_period_days / 100)} units`)
        : 'N/A';
    
    panelContent.innerHTML = `
        <div class="planet-info">
            <div class="planet-info-header">
                <h2 class="planet-info-title">${planetData.name}</h2>
                <p class="planet-info-subtitle">${planetData.type === 'star' ? 'Star' : planetData.type === 'dwarf-planet' ? 'Dwarf Planet' : 'Planet'}</p>
            </div>
            
            <div class="planet-info-image">
                <div style="color: var(--text-muted);">Image placeholder for ${planetData.name}</div>
            </div>
            
            <div class="planet-info-stats">
                <div class="stat-item">
                    <div class="stat-label">Diameter</div>
                    <div class="stat-value">${diameter}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Orbital Period</div>
                    <div class="stat-value">${orbitalPeriod}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Moons</div>
                    <div class="stat-value">${planetData.num_moons}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Type</div>
                    <div class="stat-value">${planetData.type === 'star' ? 'Star' : planetData.type === 'dwarf-planet' ? 'Dwarf' : 'Planet'}</div>
                </div>
            </div>
            
            <p class="planet-info-description">
                ${planetData.shortDescription}
            </p>
            
            <div class="planet-info-trivia">
                💡 ${planetData.trivia}
            </div>
            
            <a href="#" class="planet-info-link" onclick="alert('Learn more about ${planetData.name}'); return false;">
                Learn more about ${planetData.name} →
            </a>
        </div>
    `;
}

// ============================================
// Controls
// ============================================
function togglePlayPause() {
    AppState.isPlaying = !AppState.isPlaying;
    elements.playPauseBtn.querySelector('.icon').textContent = AppState.isPlaying ? '⏸' : '▶';
    elements.playPauseBtn.setAttribute('aria-label', AppState.isPlaying ? 'Pause animation' : 'Play animation');
}

function toggleTheme() {
    AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', AppState.theme);
    elements.themeToggle.querySelector('.icon').textContent = AppState.theme === 'dark' ? '🌙' : '☀️';
    saveSettings();
}

function toggleOrbits() {
    AppState.showOrbits = !AppState.showOrbits;
    elements.orbitsOverlay.classList.toggle('visible', AppState.showOrbits);
    elements.orbitsToggle.classList.toggle('active', AppState.showOrbits);
    saveSettings();
}

function toggleReduceMotion() {
    AppState.reduceMotion = !AppState.reduceMotion;
    document.documentElement.setAttribute('data-reduce-motion', AppState.reduceMotion);
    elements.reduceMotionBtn.textContent = AppState.reduceMotion ? 'Enable Motion' : 'Reduce Motion';
    saveSettings();
}

function toggleDataMode() {
    AppState.useRealData = !AppState.useRealData;
    elements.dataToggleBtn.textContent = `Toggle: ${AppState.useRealData ? 'Simplified' : 'Real'} Data`;
    if (AppState.currentZoom) {
        const planetData = PLANET_DATA[AppState.currentZoom];
        if (planetData) {
            updateInfoPanel(planetData);
        }
    }
}

// ============================================
// Quiz System
// ============================================
const QUIZ_QUESTIONS = [
    {
        question: 'Which planet is closest to the Sun?',
        options: ['Mercury', 'Venus', 'Earth', 'Mars'],
        correct: 0
    },
    {
        question: 'Which planet has the most moons?',
        options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
        correct: 1
    },
    {
        question: 'What is the largest planet in our solar system?',
        options: ['Saturn', 'Jupiter', 'Neptune', 'Uranus'],
        correct: 1
    },
    {
        question: 'Which planet is known as the Red Planet?',
        options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
        correct: 1
    },
    {
        question: 'How many moons does Earth have?',
        options: ['0', '1', '2', '3'],
        correct: 1
    }
];

let currentQuiz = {
    questions: [],
    currentQuestion: 0,
    answers: [],
    score: 0
};

function openQuiz() {
    currentQuiz = {
        questions: [...QUIZ_QUESTIONS],
        currentQuestion: 0,
        answers: [],
        score: 0
    };
    showQuizQuestion();
    elements.quizModal.classList.add('active');
    elements.quizModal.setAttribute('aria-hidden', 'false');
}

function closeQuiz() {
    elements.quizModal.classList.remove('active');
    elements.quizModal.setAttribute('aria-hidden', 'true');
}

function showQuizQuestion() {
    if (currentQuiz.currentQuestion >= currentQuiz.questions.length) {
        showQuizResults();
        return;
    }
    
    const question = currentQuiz.questions[currentQuiz.currentQuestion];
    const html = `
        <div class="quiz-question">
            <div class="quiz-question-text">
                Question ${currentQuiz.currentQuestion + 1} of ${currentQuiz.questions.length}: ${question.question}
            </div>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option" data-index="${index}">
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
    
    elements.quizBody.innerHTML = html;
    
    // Add event listeners
    elements.quizBody.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedIndex = parseInt(e.target.getAttribute('data-index'));
            selectQuizAnswer(selectedIndex);
        });
    });
}

function selectQuizAnswer(selectedIndex) {
    const question = currentQuiz.questions[currentQuiz.currentQuestion];
    const options = elements.quizBody.querySelectorAll('.quiz-option');
    
    // Disable all options
    options.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove('selected');
    });
    
    // Mark selected
    options[selectedIndex].classList.add('selected');
    
    // Check answer
    const isCorrect = selectedIndex === question.correct;
    if (isCorrect) {
        options[selectedIndex].classList.add('correct');
        currentQuiz.score++;
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
    }
    
    currentQuiz.answers.push(selectedIndex);
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuiz.currentQuestion++;
        showQuizQuestion();
    }, 2000);
}

function showQuizResults() {
    const percentage = Math.round((currentQuiz.score / currentQuiz.questions.length) * 100);
    const html = `
        <div class="quiz-results">
            <div class="quiz-score">
                Score: ${currentQuiz.score} / ${currentQuiz.questions.length} (${percentage}%)
            </div>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
                ${percentage >= 80 ? '🌟 Excellent! You know your planets!' : 
                  percentage >= 60 ? '👍 Good job! Keep exploring!' : 
                  '📚 Keep learning about our solar system!'}
            </p>
            <button class="footer-btn" onclick="closeQuiz(); openQuiz();" style="margin-top: 1rem;">
                Try Again
            </button>
        </div>
    `;
    
    elements.quizBody.innerHTML = html;
}

// ============================================
// Settings & Persistence
// ============================================
function loadSettings() {
    const saved = localStorage.getItem('planetExplorerSettings');
    if (saved) {
        const settings = JSON.parse(saved);
        AppState.theme = settings.theme || 'dark';
        AppState.showOrbits = settings.showOrbits || false;
        AppState.reduceMotion = settings.reduceMotion || false;
        AppState.fontSize = settings.fontSize || 1;
        AppState.speed = settings.speed || 1;
        
        document.documentElement.setAttribute('data-theme', AppState.theme);
        document.documentElement.setAttribute('data-reduce-motion', AppState.reduceMotion);
        document.documentElement.style.fontSize = `${16 * AppState.fontSize}px`;
        elements.speedSlider.value = AppState.speed;
        elements.speedValue.textContent = `${AppState.speed}x`;
        elements.fontSizeSlider.value = AppState.fontSize;
        elements.orbitsOverlay.classList.toggle('visible', AppState.showOrbits);
        elements.themeToggle.querySelector('.icon').textContent = AppState.theme === 'dark' ? '🌙' : '☀️';
        elements.reduceMotionBtn.textContent = AppState.reduceMotion ? 'Enable Motion' : 'Reduce Motion';
    }
}

function saveSettings() {
    const settings = {
        theme: AppState.theme,
        showOrbits: AppState.showOrbits,
        reduceMotion: AppState.reduceMotion,
        fontSize: AppState.fontSize,
        speed: AppState.speed
    };
    localStorage.setItem('planetExplorerSettings', JSON.stringify(settings));
}

// ============================================
// Accessibility
// ============================================
function setupAccessibility() {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        AppState.reduceMotion = true;
        document.documentElement.setAttribute('data-reduce-motion', 'true');
    }
    
    // Save settings on change
    elements.speedSlider.addEventListener('change', saveSettings);
    elements.fontSizeSlider.addEventListener('change', saveSettings);
}

// ============================================
// Utility Functions
// ============================================
function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
}

// ============================================
// Initialize App
// ============================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

