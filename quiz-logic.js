// Course database with trait requirements
const courses = {
    // Biology & Life Sciences
    "BS Biology": {
        traits: { biology: 10, lab: 5, research: 3, field: 2 },
        description: "Study living organisms and life processes through laboratory research and field observation. Perfect for those passionate about understanding life at all levels.",
        why: ["Strong interest in biological systems", "Enjoy lab and field research", "Curious about life processes", "Foundation for many careers in science and health"]
    },
    "BS Biochemistry": {
        traits: { biology: 6, chemistry: 8, lab: 6, research: 4, precision: 3 },
        description: "Explore life at the molecular level, studying how chemical processes drive biological functions. Ideal for detail-oriented students who love both chemistry and biology.",
        why: ["Fascinated by molecular mechanisms", "Strong chemistry and biology skills", "Enjoy precise laboratory work", "Interest in pharmaceutical or biotech research"]
    },
    "BS Environmental Science": {
        traits: { environmental: 10, biology: 4, earth: 4, field: 5, applied: 3 },
        description: "Study ecosystems, climate change, and sustainability to protect our planet. Combines fieldwork with lab analysis to solve environmental challenges.",
        why: ["Passionate about environmental protection", "Enjoy interdisciplinary science", "Like both fieldwork and lab analysis", "Want to make positive environmental impact"]
    },
    "BS Neuroscience": {
        traits: { neuroscience: 10, biology: 6, research: 5, precision: 4 },
        description: "Investigate the brain and nervous system to understand cognition, behavior, and neurological disorders. Perfect for those fascinated by the mind.",
        why: ["Fascinated by brain function", "Strong interest in biology and psychology", "Enjoy complex problem-solving", "Motivated by neuroscience research"]
    },

    // Physical Sciences
    "BS Chemistry": {
        traits: { chemistry: 10, lab: 6, precision: 5, math: 4 },
        description: "Study matter, reactions, and molecular structures through hands-on laboratory work. Essential for pharmaceuticals, materials, and chemical industries.",
        why: ["Love working with chemical reactions", "Enjoy precise laboratory work", "Strong analytical skills", "Interested in molecular science"]
    },
    "BS Physics": {
        traits: { physics: 10, math: 8, theoretical: 6, precision: 4 },
        description: "Understand the fundamental laws governing the universe through mathematics and experimentation. Perfect for those who love challenging theoretical concepts.",
        why: ["Fascinated by how the universe works", "Excellent mathematical skills", "Enjoy abstract thinking", "Love complex problem-solving"]
    },
    "BS Astronomy": {
        traits: { astronomy: 10, physics: 6, math: 6, theoretical: 5, research: 4 },
        description: "Study stars, galaxies, and the cosmos using physics and mathematics. Ideal for those captivated by space and celestial phenomena.",
        why: ["Fascinated by space and the universe", "Strong physics and math skills", "Enjoy theoretical concepts", "Passionate about astronomical research"]
    },

    // Health Sciences
    "BS Nursing": {
        traits: { health: 10, people: 10, clinical: 8, applied: 5 },
        description: "Provide direct patient care and health education in clinical settings. Perfect for compassionate individuals who want hands-on healthcare work.",
        why: ["Want to help patients directly", "Comfortable in clinical settings", "Excellent interpersonal skills", "Can handle high-pressure situations"]
    },
    "BS Medical Technology": {
        traits: { health: 8, lab: 8, precision: 6, biology: 5, technical: 4 },
        description: "Perform diagnostic laboratory tests that physicians use to detect and treat diseases. Ideal for detail-oriented students interested in healthcare behind the scenes.",
        why: ["Interested in diagnostic medicine", "Enjoy precise laboratory work", "Prefer technical work over direct patient care", "Strong attention to detail"]
    },
    "BS Physical Therapy": {
        traits: { health: 8, people: 7, applied: 6, clinical: 5, biology: 4 },
        description: "Help patients recover movement and function through rehabilitation. Perfect for active individuals who enjoy motivating others.",
        why: ["Want to help people recover physically", "Enjoy patient interaction", "Interested in movement and anatomy", "Patient and motivational personality"]
    },
    "BS Public Health": {
        traits: { health: 7, people: 6, applied: 5, data: 4, environmental: 3 },
        description: "Improve community health through programs, policy, and prevention strategies. Ideal for those wanting broad impact on population health.",
        why: ["Want to improve community health", "Interested in health policy and programs", "Enjoy working with populations", "Focus on prevention over treatment"]
    },

    // Engineering
    "BS Civil Engineering": {
        traits: { civil: 10, engineering: 8, math: 6, applied: 6, design: 5 },
        description: "Design and build infrastructure like buildings, roads, and bridges. Perfect for those who want to shape the physical world around us.",
        why: ["Interested in infrastructure and construction", "Enjoy structural design", "Strong problem-solving skills", "Want tangible, lasting impact"]
    },
    "BS Mechanical Engineering": {
        traits: { engineering: 10, mechanical: 8, physics: 6, applied: 6, design: 5 },
        description: "Design, build, and improve mechanical systems and machines. One of the most versatile engineering fields with broad applications.",
        why: ["Fascinated by how machines work", "Enjoy physics and mechanics", "Like hands-on design work", "Want versatile engineering career"]
    },
    "BS Electrical Engineering": {
        traits: { engineering: 10, physics: 7, math: 7, technical: 6, precision: 5 },
        description: "Design electrical systems, circuits, and electronics for power, communications, and automation. Perfect for logical, analytical thinkers.",
        why: ["Interested in electricity and electronics", "Strong math and physics skills", "Enjoy complex technical problems", "Interested in automation and control"]
    },
    "BS Chemical Engineering": {
        traits: { engineering: 9, chemistry: 9, math: 6, applied: 6, industrial: 4 },
        description: "Transform raw materials into valuable products through chemical processes. Bridges chemistry and large-scale industrial applications.",
        why: ["Love chemistry applied to industry", "Interested in process design", "Enjoy system optimization", "Want to work in manufacturing or pharmaceuticals"]
    },
    "BS Industrial Engineering": {
        traits: { industrial: 10, engineering: 7, math: 5, data: 6, business: 5 },
        description: "Optimize processes, systems, and workflows for efficiency. Perfect for analytical thinkers interested in business and engineering.",
        why: ["Enjoy improving efficiency", "Like data-driven decision making", "Interested in operations and logistics", "Want to bridge engineering and business"]
    },
    "BS Biomedical Engineering": {
        traits: { engineering: 8, health: 8, biology: 6, innovation: 5, technical: 5 },
        description: "Design medical devices and technologies to improve healthcare. Ideal for those wanting to apply engineering to medicine.",
        why: ["Want to help patients through technology", "Enjoy both engineering and biology", "Interested in medical devices", "Motivated by healthcare innovation"]
    },
    "BS Computer Engineering": {
        traits: { engineering: 8, computing: 8, technical: 6, math: 5, innovation: 4 },
        description: "Design computer hardware and integrate it with software systems. Perfect for those interested in both hardware and programming.",
        why: ["Enjoy both hardware and software", "Strong technical skills", "Interested in computer systems", "Like working with digital technology"]
    },

    // Computing & IT
    "BS Computer Science": {
        traits: { computing: 10, math: 7, theoretical: 5, innovation: 5 },
        description: "Study algorithms, programming, and computational theory to solve complex problems. Foundation for software development and tech innovation.",
        why: ["Love programming and coding", "Enjoy algorithmic thinking", "Strong problem-solving skills", "Interested in software development"]
    },
    "BS Information Technology": {
        traits: { computing: 8, technical: 7, applied: 6, people: 4 },
        description: "Manage and implement technology systems for organizations. Perfect for those who enjoy practical applications of technology.",
        why: ["Enjoy working with tech systems", "Like solving practical IT problems", "Interested in networks and databases", "Prefer applied over theoretical computing"]
    },
    "BS Data Science": {
        traits: { data: 10, computing: 7, math: 8, analysis: 6 },
        description: "Extract insights from large datasets using statistics, machine learning, and programming. Ideal for analytical minds who love patterns.",
        why: ["Fascinated by data and patterns", "Strong math and programming skills", "Enjoy statistical analysis", "Interested in machine learning"]
    },

    // Mathematics & Statistics
    "BS Mathematics": {
        traits: { math: 10, theoretical: 8, precision: 5, research: 4 },
        description: "Study pure and applied mathematics from algebra to calculus. Perfect for those who love abstract mathematical thinking.",
        why: ["Love pure mathematics", "Enjoy abstract reasoning", "Strong logical thinking", "Fascinated by mathematical theory"]
    },
    "BS Statistics": {
        traits: { math: 8, data: 9, analysis: 7, applied: 5 },
        description: "Analyze data and probability to make informed decisions. Essential for research, business, and data-driven fields.",
        why: ["Enjoy working with data", "Strong analytical skills", "Like applied mathematics", "Interested in research methods"]
    },

    // Agriculture & Environment
    "BS Agriculture": {
        traits: { agriculture: 10, biology: 5, field: 6, applied: 6 },
        description: "Study crop production, soil science, and farming systems to improve food security. Perfect for those interested in sustainable food systems.",
        why: ["Interested in food production", "Enjoy working with plants", "Like fieldwork and outdoor settings", "Want to support agriculture industry"]
    },
    "BS Forestry": {
        traits: { environmental: 8, field: 8, biology: 5, applied: 5 },
        description: "Manage forest resources for conservation and sustainable use. Ideal for those passionate about trees and ecosystems.",
        why: ["Love forests and natural ecosystems", "Enjoy outdoor fieldwork", "Interested in conservation", "Want to protect forest resources"]
    }
};

// Quiz state
let currentQuestion = 0;
let responses = {};
let traitScores = {};

// Initialize quiz
function initQuiz() {
    currentQuestion = 0;
    responses = {};
    traitScores = {};
    document.getElementById('quizSection').classList.remove('hidden');
    document.getElementById('resultSection').classList.add('hidden');
    displayQuestion();
}

// Display current question
function displayQuestion() {
    const question = quizQuestions[currentQuestion];
    document.getElementById('questionText').textContent = question.text;
    
    // Create scale options
    const container = document.getElementById('scaleContainer');
    container.innerHTML = '';
    
    scaleOptions.forEach(option => {
        const div = document.createElement('div');
        div.className = 'scale-option';
        if (responses[question.id] === option.value) {
            div.classList.add('selected');
        }
        
        div.innerHTML = `
            <input type="radio" name="q${question.id}" value="${option.value}" 
                   id="opt${option.value}" ${responses[question.id] === option.value ? 'checked' : ''}>
            <label for="opt${option.value}">${option.label}</label>
        `;
        
        div.onclick = () => selectOption(question.id, option.value);
        container.appendChild(div);
    });
    
    // Update progress
    updateProgress();
    
    // Update buttons
    document.getElementById('backBtn').style.display = currentQuestion === 0 ? 'none' : 'block';
    document.getElementById('nextBtn').textContent = currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next';
    document.getElementById('nextBtn').disabled = responses[question.id] === undefined;
}

// Select an option
function selectOption(questionId, value) {
    responses[questionId] = value;
    
    // Update visual selection
    document.querySelectorAll('.scale-option').forEach(opt => opt.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
}

// Next question
function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        calculateResults();
    }
}

// Previous question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

// Calculate results
function calculateResults() {
    // Reset trait scores
    traitScores = {};
    
    // Calculate trait scores
    quizQuestions.forEach(question => {
        const response = responses[question.id];
        if (response !== undefined) {
            Object.keys(question.traits).forEach(trait => {
                if (!traitScores[trait]) traitScores[trait] = 0;
                traitScores[trait] += question.traits[trait] * response;
            });
        }
    });
    
    // Find best matching course
    let bestMatch = null;
    let highestScore = -Infinity;
    
    Object.keys(courses).forEach(courseName => {
        const course = courses[courseName];
        let score = 0;
        
        Object.keys(course.traits).forEach(trait => {
            if (traitScores[trait]) {
                score += course.traits[trait] * traitScores[trait];
            }
        });
        
        if (score > highestScore) {
            highestScore = score;
            bestMatch = courseName;
        }
    });
    
    // Display results
    displayResults(bestMatch);
}

// Display results
function displayResults(courseName) {
    const course = courses[courseName];
    
    document.getElementById('quizSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
    
    document.getElementById('resultCourse').textContent = courseName;
    document.getElementById('resultDescription').textContent = course.description;
    
    const traitsList = document.getElementById('resultTraits');
    traitsList.innerHTML = '';
    course.why.forEach(reason => {
        const li = document.createElement('li');
        li.textContent = reason;
        traitsList.appendChild(li);
    });
}

// Restart quiz
function restartQuiz() {
    initQuiz();
}

// Initialize on page load
window.onload = initQuiz;