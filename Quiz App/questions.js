

const questions = [
    {
        category: "programming",
        questions: [
            {
                question: "Which HTML tag is used to create a hyperlink?",
                options: ["<link>", "<a>", "<href>", "<hyperlink>"],
                correctAnswer: 1,
            },
            {
                question: "Which attribute is used to open a link in a new tab?",
                options: ["target=open", "target=_blank", "target=new", "target=_tab"],
                correctAnswer: 1,
            },
            {
                question: "Which of the following is a semantic HTML tag?",
                options: ["<div>", "<span>", "<article>", "<font>"],
                correctAnswer: 2,
            },
            {
                question: "What is the correct HTML element for inserting a line break?",
                options: ["<break>", "<lb>", "<b>", "<br>"],
                correctAnswer: 3,
            },
            {
                question: "Which HTML tag is used to display an image?",
                options: ["<img>", "<image>", "<scr>", "<pic>"],
                correctAnswer: 0,
            },
            {
                question: "Which CSS property is used to change text color?",
                options: ["font-style", "text-color", "color", "text-style"],
                correctAnswer: 2,
            },
            {
                question: "How do you make text bold in CSS?",
                options: ["font-style: bold;", "font-weight: bold;", "text-decoration: bold;", "transform-style: bold;"],
                correctAnswer: 1,
            },
            {
                question: "Which CSS unit is relative to the parent element’s font size?",
                options: ["px", "%", "rem", "em"],
                correctAnswer: 3,
            },
            {
                question: "Which CSS property is used to control the spacing between letters?",
                options: ["letter-spacing", "word-spacing", "font-spacing", "spacing"],
                correctAnswer: 0,
            },
            {
                question: "What does z-index control in CSS?",
                options: ["Element transparency", "Element stacking order", "Element Position", "Element Size"],
                correctAnswer: 1,
            },
            {
                question: "Which symbol is used for comments in JavaScript?",
                options: ["//", "<!-- -->", "#", "/* */"],
                correctAnswer: 0,
            },
            {
                question: "What is the output of typeof null in JavaScript?",
                options: ["null", "undefined", "object", "number"],
                correctAnswer: 2,
            },
            {
                question: "Which method is used to print data to the console?",
                options: ["log()", "print()", "console.log()", "return"],
                correctAnswer: 2,
            },
            {
                question: "Which operator is used for strict equality in JavaScript?",
                options: ["=", "==", "===", "!="],
                correctAnswer: 2,
            },
            {
                question: "Which JavaScript function is used to select an element by ID?",
                options: ["document.getElement()", "document.getElementById()", "document.querySelector(Id)", "document.getId()"],
                correctAnswer: 1,
            },
            {
                question: "Which JavaScript method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correctAnswer: 0,
            },
            {
                question: "Which HTML attribute is used to provide an alternative text for an image?",
                options: ["title", "src", "img", "alt"],
                correctAnswer: 3,
            },
            {
                question: "What is the default value of this in a JavaScript function (non-strict mode)?",
                options: ["window", "null", "undefined", "globalThis"],
                correctAnswer: 2,
            },
            {
                question: "Which keyword is used to declare a constant in JavaScript?",
                options: ["var", "static", "let", "const"],
                correctAnswer: 3,
            },
            {
                question: "What does the NaN in JavaScript stand for?",
                options: ["Not a Number", "Null and Null", "Name and Number", "Not a Null"],
                correctAnswer: 0,
            },

        ]
    },


     {
        category: "mathematics",
        questions: [
            {
                question: "What is the value of 23 x 2?",
                options: ["36", "46", "48", "38"],
                correctAnswer: 1,
            },
            {
                question: "Which of the following is a prime number",
                options: ["21", "29", "33", "39"],
                correctAnswer: 1,
            },
            {
                question: "The solution of 3x - 7 = 11 is:",
                options: ["6", "7", "5", "9"],
                correctAnswer: 0,
            },
            {
                question: "If a triangle has angles 50° and 60°, the third angle is:",
                options: ["60°", "80°", "50°", "70°"],
                correctAnswer: 3,
            },
            {
                question: "The area of a circle with radius 7 is:",
                options: ["154", "22x7", "49π", "44"],
                correctAnswer: 0,
            },
            {
                question: "What is the probability of getting a head when a coin is tossed once?",
                options: ["1/4", "1/3", "1/2", "1"],
                correctAnswer: 2,
            },
            {
                question: "The sum of interior angles of a pentagon is:",
                options: ["360°", "540°", "720°", "900°"],
                correctAnswer: 1,
            },
            {
                question: "The difference between the highest and lowest values in a data set is called:",
                options: ["Mean", "Median", "Mode", "Range"],
                correctAnswer: 3,
            },
            {
                question: "If 5x = 20, then x = ?",
                options: ["4", "4.7", "3", "3.7"],
                correctAnswer: 0,
            },
            {
                question: "Which of the following is the largest?",
                options: ["0.5", "0.75", "0.25", "0.15"],
                correctAnswer: 1,
            },
            {
                question: "The value of 7 + 8 - 5 is:",
                options: ["10", "11", "12", "13"],
                correctAnswer: 0,
            },
            {
                question: "If 5 pens cost 100 rupees, what is the cost of 1 pen?",
                options: ["10", "15", "20", "25"],
                correctAnswer: 2,
            },
            {
                question: "Which of the following is an irrational number?",
                options: ["0.25", "1.5", "√2", "7"],
                correctAnswer: 2,
            },
            {
                question: "The sum of the first 10 natural numbers is:",
                options: ["45", "50", "55", "58"],
                correctAnswer: 2,
            },
            {
                question: "The exterior angle of a regular hexagon is:",
                options: ["45°", "60°", "90°", "120°"],
                correctAnswer: 1,
            },
            {
                question: "In a right-angled triangle, the longest side is called:",
                options: ["Hypotenuse", "Base", "Perpendicular", "Height"],
                correctAnswer: 0,
            },
            {
                question: "The average of 10, 20, 30, 40 is:",
                options: ["15", "22.5", "23", "25"],
                correctAnswer: 3,
            },
            {
                question: "What is the slope of the line y = 5x + 2?",
                options: ["0", "2", "5", "-5"],
                correctAnswer: 2,
            },
            {
                question: "The value of log(1000) is:",
                options: ["2", "10", "5", "3"],
                correctAnswer: 3,
            },
            {
                question: "The value of tan45° is:",
                options: ["1", "-1", "√3", "Undefined"],
                correctAnswer: 0,
            },

        ]
    },

    
     {
        category: "physics",
        questions: [
            {
                question: "The SI unit of force is:",
                options: ["Joule", "Newton", "Pascal", "Watt"],
                correctAnswer: 1,
            },
            {
                question: "The escape velocity from the surface of Earth is derived from:",
                options: ["Newton’s First Law", "Law of Gravitation", "Kepler’s Law", "Coulomb’s Law"],
                correctAnswer: 1,
            },
            {
                question: "The magnetic flux through a surface is maximum when the angle between magnetic field and area vector is:",
                options: ["0°", "45°", "90°", "120°"],
                correctAnswer: 0,
            },
            {
                question: "The rest mass of a photon is:",
                options: ["0", "1", "Infinite", "Can't be measured"],
                correctAnswer: 0,
            },
            {
                question: "The energy of an electron in the ground state of hydrogen atom is:",
                options: ["-13.6 eV", "-13.6 eV", "-1.51 eV", "0 eV"],
                correctAnswer: 0,
            },
            {
                question: "The entropy of the universe in any spontaneous process:",
                options: ["Decreases", "Stays constant", "Increases", "Becomes zero"],
                correctAnswer: 2,
            },
            {
                question: "The photoelectric effect supports the idea that light behaves as:",
                options: ["Wave", "Particle", "Ray", "Both A & B"],
                correctAnswer: 1,
            },
            {
                question: "Which color of light has the shortest wavelength?",
                options: ["Red", "Green", "Blue", "Violet"],
                correctAnswer: 3,
            },
            {
                question: "Heat transfer in solids takes place mainly by:",
                options: ["Conduction", "Convection", "Radiation", "Reflection"],
                correctAnswer: 0,
            },
            {
                question: "Which instrument is used to measure electric current?",
                options: ["Voltmeter", "Ammeter", "Thermometer", "Ohmmeter"],
                correctAnswer: 1,
            },
            {
                question: "In a series LCR circuit, at resonance:",
                options: ["XL = XC", "XL > XC", "XL < XC", "I = 0"],
                correctAnswer: 0,
            },
            {
                question: "The unit of frequency is:",
                options: ["Newton", "Joule", "Hertz", "Watt"],
                correctAnswer: 2,
            },
            {
                question: "The time taken to complete one oscillation is called:",
                options: ["Frequency", "Amplitude", "Period", "Wavelength"],
                correctAnswer: 2,
            },
            {
                question: "Which of the following is a non-renewable energy source?",
                options: ["Solar Energy", "Wind Energy", "Coal", "Hydroelectric Energy"],
                correctAnswer: 2,
            },
            {
                question: "Which law governs blackbody radiation distribution?",
                options: ["Stefan–Boltzmann Law", "Planck’s Radiation Law", "Rayleigh–Jeans Law", "Wien’s Law"],
                correctAnswer: 1,
            },
            {
                question: "In nuclear physics, the binding energy per nucleon is maximum for:",
                options: ["Iron-56", "Helium", "Hydrogen", "Uranium"],
                correctAnswer: 0,
            },
            {
                question: "The density of states in 3D for free electrons varies as:",
                options: ["Constant", "E", "E/2", "√E"],
                correctAnswer: 3,
            },
            {
                question: "Which type of mirror is used in vehicle side mirrors?",
                options: ["Plane Mirror", "Concave Mirror", "Convex Mirror", "Cylinderical Mirror"],
                correctAnswer: 2,
            },
            {
                question: "The Debye model explains:",
                options: ["Electrical conductivity", "Photoelectric effect", "Relativistic motion", "Specific heat at low temperature"],
                correctAnswer: 3,
            },
            {
                question: "Which effect proves the quantization of angular momentum of electrons?",
                options: ["Stern-Gerlach experiment", "Photoelectric effect", "Hall effect", "Zeeman effect"],
                correctAnswer: 0,
            },

        ]
    },

     {
        category: "science",
        questions: [
            {
                question: "Saturn’s rings are primarily made of:",
                options: ["Dust and carbon", "Ice and Rocks", "Hydrogen Gas", "Helium and Rocks"],
                correctAnswer: 1,
            },
            {
                question: "What is the closest star to Earth after the Sun?",
                options: ["Betelgeuse", "Proxima Centauri", "Sirius", "Vega"],
                correctAnswer: 1,
            },
            {
                question: "Which part of the human eye controls the amount of light entering?",
                options: ["Iris", "Cornea", "Ratina", "Lens"],
                correctAnswer: 0,
            },
            {
                question: "The speed of sound is fastest in:",
                options: ["Steel", "Vaccum", "Water", "Air"],
                correctAnswer: 0,
            },
            {
                question: "What is the main component of natural gas?",
                options: ["Methane", "Ethane", "Propane", "Butane"],
                correctAnswer: 0,
            },
            {
                question: "Which organ purifies blood in the human body?",
                options: ["Heart", "Lungs", "Kidneys", "Liver"],
                correctAnswer: 2,
            },
            {
                question: "Which gas is most abundant in Earth’s atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Ozone"],
                correctAnswer: 1,
            },
            {
                question: "The hardest natural substance on Earth is:",
                options: ["Iron", "Graphite", "Quartz", "Diamond"],
                correctAnswer: 3,
            },
            {
                question: "Which vitamin is produced in human skin when exposed to sunlight?",
                options: ["Vitamin D", "Vitamin B6", "Vitamin A", "Vitamin C"],
                correctAnswer: 0,
            },
            {
                question: "Which blood group is called the universal donor?",
                options: ["AB+ve", "O-ve", "O+ve", "AB-ve"],
                correctAnswer: 1,
            },
            {
                question: "Which metal is liquid at room temperature?",
                options: ["Mercury", "Sodium", "Aluminium", "Potassium"],
                correctAnswer: 0,
            },
            {
                question: "Which part of the human brain controls balance and coordination?",
                options: ["Cerebrum", "Thalamus", "Cerebellum", "Medulla"],
                correctAnswer: 2,
            },
            {
                question: "The Milky Way is classified as which type of galaxy?",
                options: ["Elliptical", "Ring", "Spiral", "Irregular"],
                correctAnswer: 2,
            },
            {
                question: "Which is the largest living species of lizard?",
                options: ["Gecko", "Monitor Lizard", "Komodo Dragon", "Iguana"],
                correctAnswer: 2,
            },
            {
                question: "Which mammal can fly naturally?",
                options: ["Flying squirrel", "Bat", "Lemur", "Colugo"],
                correctAnswer: 1,
            },
            {
                question: "What is the basic unit of heredity in living organisms?",
                options: ["Gene", "DNA", "Chromosome", "Protein"],
                correctAnswer: 0,
            },
            {
                question: "The ozone layer protects us from which harmful radiation?",
                options: ["Infrared rays", "X-rays", "Gamma rays", "Ultraviolet rays"],
                correctAnswer: 3,
            },
            {
                question: "Which dinosaur is believed to have been the largest land carnivore?",
                options: ["Tyrannosaurus rex", "Velociraptor", "Spinosaurus", "Giganotosaurus"],
                correctAnswer: 2,
            },
            {
                question: "What is a supernova?",
                options: ["Birth of a star", "A small planet", "A type of black hole", "Death/explosion of a massive star"],
                correctAnswer: 3,
            },
            {
                question: "Who proposed the theory of evolution by natural selection?",
                options: ["Charles Darwin", "Louis Pasteur", "Albert Einstein", "Isaac Newton"],
                correctAnswer: 0,
            },

        ]
    },
]