// Streamlined quiz questions - 30 questions covering all major STEM dimensions
const quizQuestions = [
    // Work Environment Preferences (5 questions)
    {
        id: 1,
        text: "I prefer working in laboratory settings over outdoor fieldwork.",
        traits: { lab: 1, field: -1 }
    },
    {
        id: 2,
        text: "I enjoy hands-on work with tools, machines, or physical systems.",
        traits: { applied: 1, theoretical: -1 }
    },
    {
        id: 3,
        text: "I prefer working directly with people (patients, clients, students) rather than working alone on technical problems.",
        traits: { people: 1, technical: -1 }
    },
    {
        id: 4,
        text: "I am comfortable working in high-pressure or emergency situations.",
        traits: { clinical: 1, research: -1 }
    },
    {
        id: 5,
        text: "I prefer designing and building things over analyzing data.",
        traits: { design: 1, analysis: -1 }
    },

    // Subject Interest (8 questions)
    {
        id: 6,
        text: "I enjoy studying living organisms, cells, and biological processes.",
        traits: { biology: 2, physics: -1, chemistry: -1 }
    },
    {
        id: 7,
        text: "I enjoy working with chemical reactions, formulas, and compounds.",
        traits: { chemistry: 2, biology: -1 }
    },
    {
        id: 8,
        text: "I enjoy mathematics, equations, and quantitative problem-solving.",
        traits: { math: 2, biology: -1 }
    },
    {
        id: 9,
        text: "I am interested in how machines, circuits, and electronic systems work.",
        traits: { engineering: 2, health: -1 }
    },
    {
        id: 10,
        text: "I enjoy programming, coding, and working with software.",
        traits: { computing: 2, mechanical: -1 }
    },
    {
        id: 11,
        text: "I am fascinated by space, stars, planets, and the universe.",
        traits: { astronomy: 2, biology: -1, applied: -1 }
    },
    {
        id: 12,
        text: "I enjoy studying Earth processes like rocks, minerals, weather, or oceans.",
        traits: { earth: 2, biology: -1 }
    },
    {
        id: 13,
        text: "I am interested in human health, diseases, and medical treatments.",
        traits: { health: 2, engineering: -1 }
    },

    // Application Focus (5 questions)
    {
        id: 14,
        text: "I prefer solving real-world practical problems over theoretical research.",
        traits: { applied: 1, theoretical: -1 }
    },
    {
        id: 15,
        text: "I want my work to have direct impact on improving people's health or quality of life.",
        traits: { health: 1, abstract: -1 }
    },
    {
        id: 16,
        text: "I am interested in environmental protection and sustainability.",
        traits: { environmental: 2 }
    },
    {
        id: 17,
        text: "I enjoy optimizing processes, improving efficiency, and systems thinking.",
        traits: { industrial: 2, research: -1 }
    },
    {
        id: 18,
        text: "I am interested in developing new materials, products, or technologies.",
        traits: { innovation: 1, clinical: -1 }
    },

    // Work Style (6 questions)
    {
        id: 19,
        text: "I enjoy detailed, precise work that requires careful attention.",
        traits: { precision: 1 }
    },
    {
        id: 20,
        text: "I prefer working on long-term projects rather than short-term tasks.",
        traits: { research: 1, clinical: -1 }
    },
    {
        id: 21,
        text: "I like combining creativity with technical or scientific knowledge.",
        traits: { design: 1, routine: -1 }
    },
    {
        id: 22,
        text: "I enjoy analyzing large datasets and finding patterns in data.",
        traits: { data: 2 }
    },
    {
        id: 23,
        text: "I prefer troubleshooting and fixing problems over designing new systems.",
        traits: { applied: 1, research: -1 }
    },
    {
        id: 24,
        text: "I enjoy teaching or explaining concepts to others.",
        traits: { people: 1, solitary: -1 }
    },

    // Specialized Interests (6 questions)
    {
        id: 25,
        text: "I am interested in how the brain and nervous system work.",
        traits: { neuroscience: 2, mechanical: -1 }
    },
    {
        id: 26,
        text: "I am interested in agriculture, plants, or food production systems.",
        traits: { agriculture: 2, computing: -1 }
    },
    {
        id: 27,
        text: "I enjoy studying animal behavior and wildlife conservation.",
        traits: { wildlife: 2, engineering: -1 }
    },
    {
        id: 28,
        text: "I am interested in business aspects of science and technology.",
        traits: { business: 1, research: -1 }
    },
    {
        id: 29,
        text: "I enjoy abstract mathematical thinking and pure theory.",
        traits: { theoretical: 2, applied: -1 }
    },
    {
        id: 30,
        text: "I am interested in how structures like buildings, bridges, and infrastructure are designed.",
        traits: { civil: 2, biology: -1 }
    }
];

// Scale options for agreement
const scaleOptions = [
    { value: -2, label: "Strongly Disagree" },
    { value: -1, label: "Disagree" },
    { value: 0, label: "Neutral" },
    { value: 1, label: "Agree" },
    { value: 2, label: "Strongly Agree" }
];