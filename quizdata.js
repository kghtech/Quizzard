/* ===================================
   QUIZ DATA - Questions organized by category and difficulty
   =================================== */
const quizData = {
    sports: {
        easy: [
            { question: "How many players are on a football (soccer) team?", options: ["9", "10", "11", "12"], answer: 2 },
            { question: "In which sport would you perform a slam dunk?", options: ["Tennis", "Basketball", "Volleyball", "Baseball"], answer: 1 },
            { question: "How many rings are on the Olympic flag?", options: ["4", "5", "6", "7"], answer: 1 },
            { question: "What color card does a referee show for a serious foul in football?", options: ["Yellow", "Red", "Green", "Blue"], answer: 1 },
            { question: "How many holes are played in a standard round of golf?", options: ["9", "12", "18", "24"], answer: 2 },
            { question: "In tennis, what is a score of zero called?", options: ["Love", "Nil", "Zero", "Nothing"], answer: 0 },
            { question: "Which sport uses a puck?", options: ["Baseball", "Cricket", "Ice Hockey", "Rugby"], answer: 2 },
            { question: "How many points is a touchdown worth in American football?", options: ["3", "6", "7", "10"], answer: 1 },
            { question: "What is the diameter of a basketball hoop in inches?", options: ["16", "18", "20", "22"], answer: 1 },
            { question: "In which sport would you use a shuttlecock?", options: ["Tennis", "Badminton", "Squash", "Table Tennis"], answer: 1 }
        ],
        medium: [
            { question: "Who has won the most Grand Slam tennis titles (as of 2024)?", options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"], answer: 2 },
            { question: "In cricket, how many players are on each team?", options: ["10", "11", "12", "13"], answer: 1 },
            { question: "What is the maximum break in snooker?", options: ["147", "150", "155", "160"], answer: 0 },
            { question: "Which country won the first FIFA World Cup?", options: ["Brazil", "Argentina", "Uruguay", "Italy"], answer: 2 },
            { question: "How long is an Olympic swimming pool in meters?", options: ["25", "40", "50", "100"], answer: 2 },
            { question: "In boxing, how many weight classes are there?", options: ["8", "12", "17", "20"], answer: 2 },
            { question: "What is the height of a regulation NBA basketball hoop?", options: ["9 feet", "10 feet", "11 feet", "12 feet"], answer: 1 },
            { question: "Which country has won the most Olympic gold medals?", options: ["China", "Russia", "USA", "Germany"], answer: 2 },
            { question: "In Formula 1, how many points does the race winner receive?", options: ["20", "25", "30", "35"], answer: 1 },
            { question: "What is the distance of a marathon in kilometers?", options: ["40.195", "42.195", "44.195", "46.195"], answer: 1 }
        ],
        hard: [
            { question: "Who was the first gymnast to score a perfect 10 at the Olympics?", options: ["Simone Biles", "Nadia Comaneci", "Mary Lou Retton", "Olga Korbut"], answer: 1 },
            { question: "What is the maximum number of clubs allowed in a golf bag during a tournament?", options: ["12", "14", "16", "18"], answer: 1 },
            { question: "Which baseball player has the most career home runs?", options: ["Babe Ruth", "Hank Aaron", "Barry Bonds", "Alex Rodriguez"], answer: 2 },
            { question: "In which year was the first modern Olympic Games held?", options: ["1892", "1896", "1900", "1904"], answer: 1 },
            { question: "What is the fastest recorded tennis serve speed?", options: ["153.2 mph", "163.4 mph", "173.6 mph", "183.8 mph"], answer: 1 },
            { question: "Who holds the record for most goals in a single World Cup tournament?", options: ["Pele", "Ronaldo", "Just Fontaine", "Gerd Muller"], answer: 2 },
            { question: "In cricket, what is a 'googly'?", options: ["A type of catch", "A bowling delivery", "A batting technique", "A fielding position"], answer: 1 },
            { question: "How many dimples does an average golf ball have?", options: ["252", "336", "384", "432"], answer: 1 },
            { question: "What is the oldest tennis tournament in the world?", options: ["US Open", "French Open", "Wimbledon", "Australian Open"], answer: 2 },
            { question: "In basketball, who holds the record for most points scored in a single NBA game?", options: ["Michael Jordan", "Kobe Bryant", "Wilt Chamberlain", "LeBron James"], answer: 2 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"], answer: 1 },
            { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: 2 },
            { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"], answer: 1 },
            { question: "Which ancient wonder is still standing?", options: ["Colossus of Rhodes", "Hanging Gardens", "Great Pyramid of Giza", "Lighthouse of Alexandria"], answer: 2 },
            { question: "Who discovered America in 1492?", options: ["Amerigo Vespucci", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"], answer: 1 },
            { question: "What year did the Titanic sink?", options: ["1910", "1911", "1912", "1913"], answer: 2 },
            { question: "Who was the first man on the moon?", options: ["Buzz Aldrin", "Neil Armstrong", "Michael Collins", "John Glenn"], answer: 1 },
            { question: "In which country did the Renaissance begin?", options: ["France", "Spain", "Italy", "England"], answer: 2 },
            { question: "What was the name of the ship on which the Pilgrims traveled to America?", options: ["The Mayflower", "The Santa Maria", "The Victory", "The Endeavour"], answer: 0 },
            { question: "Who was the Egyptian queen who had relationships with Julius Caesar and Mark Antony?", options: ["Nefertiti", "Hatshepsut", "Cleopatra", "Isis"], answer: 2 }
        ],
        medium: [
            { question: "Which empire built Machu Picchu?", options: ["Aztec", "Maya", "Inca", "Olmec"], answer: 2 },
            { question: "What year did the Berlin Wall fall?", options: ["1987", "1988", "1989", "1990"], answer: 2 },
            { question: "Who was the longest-reigning British monarch before Elizabeth II?", options: ["Queen Victoria", "King George III", "King Henry VIII", "Queen Elizabeth I"], answer: 0 },
            { question: "In which year did India gain independence?", options: ["1945", "1946", "1947", "1948"], answer: 2 },
            { question: "Who wrote the Communist Manifesto?", options: ["Vladimir Lenin", "Joseph Stalin", "Karl Marx", "Mao Zedong"], answer: 2 },
            { question: "What was the name of the first artificial satellite launched into space?", options: ["Apollo 1", "Sputnik 1", "Explorer 1", "Vostok 1"], answer: 1 },
            { question: "Which war was fought between the North and South regions of the United States?", options: ["Revolutionary War", "War of 1812", "Civil War", "Spanish-American War"], answer: 2 },
            { question: "Who was the first Holy Roman Emperor?", options: ["Otto I", "Charlemagne", "Frederick Barbarossa", "Charles V"], answer: 1 },
            { question: "What was the capital of the Byzantine Empire?", options: ["Athens", "Rome", "Constantinople", "Alexandria"], answer: 2 },
            { question: "In which year did the French Revolution begin?", options: ["1785", "1787", "1789", "1791"], answer: 2 }
        ],
        hard: [
            { question: "Who was the last Tsar of Russia?", options: ["Alexander III", "Nicholas II", "Peter III", "Paul I"], answer: 1 },
            { question: "What treaty ended World War I?", options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Vienna", "Treaty of Westphalia"], answer: 1 },
            { question: "Who was the founder of the Mongol Empire?", options: ["Kublai Khan", "Genghis Khan", "Ogedei Khan", "Timur"], answer: 1 },
            { question: "In which year did the Battle of Hastings take place?", options: ["1056", "1066", "1076", "1086"], answer: 1 },
            { question: "What was the name of the atomic bomb dropped on Nagasaki?", options: ["Little Boy", "Fat Man", "Trinity", "Gadget"], answer: 1 },
            { question: "Who was the first woman to win a Nobel Prize?", options: ["Rosalind Franklin", "Marie Curie", "Dorothy Hodgkin", "Barbara McClintock"], answer: 1 },
            { question: "Which ancient civilization invented writing?", options: ["Egyptian", "Chinese", "Sumerian", "Greek"], answer: 2 },
            { question: "What was the name of the ship Charles Darwin sailed on?", options: ["HMS Victory", "HMS Bounty", "HMS Beagle", "HMS Endeavour"], answer: 2 },
            { question: "Who led the Bolsheviks during the Russian Revolution?", options: ["Leon Trotsky", "Vladimir Lenin", "Joseph Stalin", "Grigory Zinoviev"], answer: 1 },
            { question: "In which year did the Black Death peak in Europe?", options: ["1347", "1348", "1349", "1350"], answer: 1 }
        ]
    },
    novels: {
        easy: [
            { question: "Who wrote 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1 },
            { question: "In which book series would you find the character Harry Potter?", options: ["Narnia", "Harry Potter", "Lord of the Rings", "Percy Jackson"], answer: 1 },
            { question: "Who wrote 'Pride and Prejudice'?", options: ["Emily Bronte", "Charlotte Bronte", "Jane Austen", "George Eliot"], answer: 2 },
            { question: "What is the name of the hobbit in 'The Lord of the Rings'?", options: ["Bilbo", "Frodo", "Sam", "Merry"], answer: 1 },
            { question: "Who wrote '1984'?", options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Isaac Asimov"], answer: 1 },
            { question: "In 'Alice in Wonderland', what does Alice fall down?", options: ["A well", "A rabbit hole", "A cave", "A tunnel"], answer: 1 },
            { question: "Who wrote 'The Great Gatsby'?", options: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck", "William Faulkner"], answer: 1 },
            { question: "What is the name of Sherlock Holmes' companion?", options: ["Dr. Watson", "Inspector Lestrade", "Mycroft", "Moriarty"], answer: 0 },
            { question: "Who wrote 'To Kill a Mockingbird'?", options: ["Harper Lee", "Toni Morrison", "Maya Angelou", "Alice Walker"], answer: 0 },
            { question: "In which book would you find the character Atticus Finch?", options: ["The Catcher in the Rye", "To Kill a Mockingbird", "Of Mice and Men", "The Grapes of Wrath"], answer: 1 }
        ],
        medium: [
            { question: "Who wrote 'One Hundred Years of Solitude'?", options: ["Gabriel Garcia Marquez", "Jorge Luis Borges", "Pablo Neruda", "Octavio Paz"], answer: 0 },
            { question: "What is the first book in 'A Song of Ice and Fire' series?", options: ["A Clash of Kings", "A Game of Thrones", "A Storm of Swords", "A Feast for Crows"], answer: 1 },
            { question: "Who wrote 'Crime and Punishment'?", options: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Ivan Turgenev"], answer: 1 },
            { question: "In which novel does the character 'Big Brother' appear?", options: ["Brave New World", "Fahrenheit 451", "1984", "Animal Farm"], answer: 2 },
            { question: "Who wrote 'The Catcher in the Rye'?", options: ["J.D. Salinger", "Jack Kerouac", "Allen Ginsberg", "William S. Burroughs"], answer: 0 },
            { question: "What is the name of the whale in 'Moby-Dick'?", options: ["Moby", "Dick", "Moby-Dick", "White Whale"], answer: 2 },
            { question: "Who wrote 'The Metamorphosis'?", options: ["Franz Kafka", "Hermann Hesse", "Thomas Mann", "Robert Musil"], answer: 0 },
            { question: "In 'The Great Gatsby', what is Gatsby's first name?", options: ["James", "Jay", "John", "Jack"], answer: 1 },
            { question: "Who wrote 'Wuthering Heights'?", options: ["Emily Bronte", "Charlotte Bronte", "Anne Bronte", "Jane Austen"], answer: 0 },
            { question: "What is the name of the island in 'Lord of the Flies'?", options: ["Paradise Island", "Coral Island", "It's unnamed", "Pig Island"], answer: 2 }
        ],
        hard: [
            { question: "Who wrote 'In Search of Lost Time'?", options: ["Albert Camus", "Marcel Proust", "Andre Gide", "Jean-Paul Sartre"], answer: 1 },
            { question: "What is the first line of 'Pride and Prejudice'?", options: ["Call me Ishmael", "It is a truth universally acknowledged", "It was the best of times", "Happy families are all alike"], answer: 1 },
            { question: "Who wrote 'The Brothers Karamazov'?", options: ["Leo Tolstoy", "Nikolai Gogol", "Fyodor Dostoevsky", "Ivan Turgenev"], answer: 2 },
            { question: "In which year was 'Ulysses' by James Joyce published?", options: ["1918", "1920", "1922", "1924"], answer: 2 },
            { question: "Who wrote 'The Sound and the Fury'?", options: ["Ernest Hemingway", "William Faulkner", "F. Scott Fitzgerald", "John Steinbeck"], answer: 1 },
            { question: "What is the name of the narrator in 'Lolita'?", options: ["Humbert Humbert", "Vladimir Nabokov", "Clare Quilty", "John Ray"], answer: 0 },
            { question: "Who wrote 'Invisible Man'?", options: ["James Baldwin", "Richard Wright", "Ralph Ellison", "Langston Hughes"], answer: 2 },
            { question: "In 'Don Quixote', what is the name of Don Quixote's horse?", options: ["Babieca", "Bucephalus", "Rocinante", "Pegasus"], answer: 2 },
            { question: "Who wrote 'The Trial'?", options: ["Franz Kafka", "Albert Camus", "Jean-Paul Sartre", "Samuel Beckett"], answer: 0 },
            { question: "What is the original title of 'War and Peace' in Russian?", options: ["Voyna i Mir", "Война и мир", "Both are correct", "Neither is correct"], answer: 2 }
        ]
    },
    science: {
        easy: [
            { question: "What is the chemical symbol for water?", options: ["H2O", "O2", "CO2", "H2O2"], answer: 0 },
            { question: "How many planets are in our solar system?", options: ["7", "8", "9", "10"], answer: 1 },
            { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], answer: 0 },
            { question: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 2 },
            { question: "What is the largest organ in the human body?", options: ["Heart", "Brain", "Liver", "Skin"], answer: 3 },
            { question: "How many bones are in the adult human body?", options: ["186", "206", "226", "246"], answer: 1 },
            { question: "What is the center of an atom called?", options: ["Electron", "Proton", "Nucleus", "Neutron"], answer: 2 },
            { question: "What is the boiling point of water in Celsius?", options: ["90°C", "100°C", "110°C", "120°C"], answer: 1 },
            { question: "What is the smallest unit of life?", options: ["Atom", "Molecule", "Cell", "Organ"], answer: 2 },
            { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 }
        ],
        medium: [
            { question: "What is the atomic number of Carbon?", options: ["4", "6", "8", "12"], answer: 1 },
            { question: "What type of bond involves the sharing of electrons?", options: ["Ionic", "Covalent", "Metallic", "Hydrogen"], answer: 1 },
            { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], answer: 2 },
            { question: "What is the pH value of pure water?", options: ["5", "6", "7", "8"], answer: 2 },
            { question: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Fermentation", "Digestion"], answer: 1 },
            { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], answer: 2 },
            { question: "What is the study of fungi called?", options: ["Mycology", "Biology", "Botany", "Zoology"], answer: 0 },
            { question: "How many chambers does a human heart have?", options: ["2", "3", "4", "5"], answer: 2 },
            { question: "What is Newton's first law of motion?", options: ["F=ma", "Law of Inertia", "Action-Reaction", "Law of Gravity"], answer: 1 },
            { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Titanium"], answer: 2 }
        ],
        hard: [
            { question: "What is Avogadro's number?", options: ["6.022 × 10²³", "3.14 × 10²³", "9.81 × 10²³", "1.60 × 10²³"], answer: 0 },
            { question: "What is the Heisenberg Uncertainty Principle?", options: ["Cannot know position and momentum simultaneously", "Energy is quantized", "Wave-particle duality", "Time dilation"], answer: 0 },
            { question: "What is the powerhouse organelle in plant cells for photosynthesis?", options: ["Mitochondria", "Chloroplast", "Nucleus", "Ribosome"], answer: 1 },
            { question: "What is the name of the effect where light bends around massive objects?", options: ["Doppler Effect", "Photoelectric Effect", "Gravitational Lensing", "Compton Scattering"], answer: 2 },
            { question: "What is the strongest type of intermolecular force?", options: ["London Dispersion", "Dipole-Dipole", "Hydrogen Bonding", "Ion-Dipole"], answer: 2 },
            { question: "What is the name of the process where RNA is made from DNA?", options: ["Translation", "Transcription", "Replication", "Mutation"], answer: 1 },
            { question: "What particle is exchanged in electromagnetic interactions?", options: ["Gluon", "Photon", "W Boson", "Graviton"], answer: 1 },
            { question: "What is the half-life of Carbon-14?", options: ["5,730 years", "10,000 years", "1,000 years", "100,000 years"], answer: 0 },
            { question: "What is the equation for the theory of relativity?", options: ["E=mc", "E=mc²", "E=mv²", "E=mgh"], answer: 1 },
            { question: "What is the name of the force that holds quarks together?", options: ["Electromagnetic Force", "Weak Force", "Strong Force", "Gravitational Force"], answer: 2 }
        ]
    },
    technology: {
        easy: [
            { question: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Processor Unit"], answer: 1 },
            { question: "What does WWW stand for in a website address?", options: ["World Wide Web", "World Web Wide", "Web World Wide", "Wide World Web"], answer: 0 },
            { question: "What is the main function of RAM?", options: ["Store data permanently", "Process data", "Temporary storage", "Display graphics"], answer: 2 },
            { question: "Which company created the iPhone?", options: ["Samsung", "Apple", "Google", "Microsoft"], answer: 1 },
            { question: "What does USB stand for?", options: ["Universal Serial Bus", "Universal System Bus", "United Serial Bus", "United System Bus"], answer: 0 },
            { question: "What is the most popular programming language for web development?", options: ["Python", "Java", "JavaScript", "C++"], answer: 2 },
            { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
            { question: "Which company developed Windows?", options: ["Apple", "IBM", "Microsoft", "Google"], answer: 2 },
            { question: "What is a browser?", options: ["Hardware", "Operating System", "Software to access internet", "Programming language"], answer: 2 },
            { question: "What does PDF stand for?", options: ["Portable Document Format", "Public Document Format", "Private Data File", "Portable Data File"], answer: 0 }
        ],
        medium: [
            { question: "What is the binary representation of decimal 10?", options: ["1010", "1100", "1001", "1110"], answer: 0 },
            { question: "What does API stand for?", options: ["Application Programming Interface", "Applied Programming Interface", "Application Process Integration", "Applied Process Interface"], answer: 0 },
            { question: "Which protocol is used for secure web browsing?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], answer: 1 },
            { question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: 1 },
            { question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "System Query Language"], answer: 0 },
            { question: "Which company created Android?", options: ["Apple", "Google", "Samsung", "Microsoft"], answer: 1 },
            { question: "What is the maximum value of an 8-bit unsigned integer?", options: ["127", "255", "256", "511"], answer: 1 },
            { question: "What does IoT stand for?", options: ["Internet of Things", "Interface of Technology", "Internet of Technology", "Integration of Things"], answer: 0 },
            { question: "Which language is known as the 'mother of all languages'?", options: ["Assembly", "C", "COBOL", "Fortran"], answer: 1 },
            { question: "What is the default port for HTTP?", options: ["21", "22", "80", "443"], answer: 2 }
        ],
        hard: [
            { question: "What is the CAP theorem in distributed systems?", options: ["Consistency, Availability, Partition tolerance", "Capacity, Availability, Performance", "Consistency, Authentication, Privacy", "Computing, Analysis, Processing"], answer: 0 },
            { question: "What does SOLID principle stand for in OOP?", options: ["Single, Open, Liskov, Interface, Dependency", "System, Object, Logic, Interface, Data", "Simple, Organized, Logical, Integrated, Defined", "Structured, Optimized, Layered, Integrated, Dynamic"], answer: 0 },
            { question: "What is the Byzantine Generals Problem?", options: ["Network routing", "Distributed consensus", "Encryption method", "Database transaction"], answer: 1 },
            { question: "What is the time complexity of QuickSort in worst case?", options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"], answer: 1 },
            { question: "What does ACID stand for in databases?", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Integration, Data", "Algorithm, Compute, Index, Database", "Authentication, Consistency, Integrity, Data"], answer: 0 },
            { question: "What is a Turing machine?", options: ["Physical computer", "Theoretical computation model", "Programming language", "Operating system"], answer: 1 },
            { question: "What is the halting problem?", options: ["Computer shutdown issue", "Undecidable computational problem", "Memory leak", "Network timeout"], answer: 1 },
            { question: "What is eventual consistency in distributed systems?", options: ["Immediate synchronization", "System will be consistent given time", "Never consistent", "Always consistent"], answer: 1 },
            { question: "What is a Merkle tree used for?", options: ["Sorting data", "Verifying data integrity", "Compressing data", "Encrypting data"], answer: 1 },
            { question: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: 2 }
        ]
    },
    movies: {
        easy: [
            { question: "Who directed 'Titanic'?", options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Martin Scorsese"], answer: 1 },
            { question: "Which movie features the quote 'May the Force be with you'?", options: ["Star Trek", "Star Wars", "Star Gate", "Guardians of the Galaxy"], answer: 1 },
            { question: "Who played Iron Man in the Marvel Cinematic Universe?", options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"], answer: 2 },
            { question: "What is the highest-grossing film of all time?", options: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars"], answer: 1 },
            { question: "Who directed 'Jurassic Park'?", options: ["George Lucas", "Steven Spielberg", "James Cameron", "Peter Jackson"], answer: 1 },
            { question: "Which movie won the Best Picture Oscar in 2020?", options: ["1917", "Joker", "Parasite", "Once Upon a Time in Hollywood"], answer: 2 },
            { question: "Who played Jack in 'Titanic'?", options: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Johnny Depp"], answer: 1 },
            { question: "What year was the first 'Harry Potter' movie released?", options: ["1999", "2000", "2001", "2002"], answer: 2 },
            { question: "Who directed 'The Dark Knight'?", options: ["Zack Snyder", "Tim Burton", "Christopher Nolan", "Sam Raimi"], answer: 2 },
            { question: "Which movie features the character Forrest Gump?", options: ["Cast Away", "The Green Mile", "Forrest Gump", "Saving Private Ryan"], answer: 2 }
        ],
        medium: [
            { question: "Who directed 'Pulp Fiction'?", options: ["Quentin Tarantino", "Martin Scorsese", "Coen Brothers", "David Fincher"], answer: 0 },
            { question: "Which actor played Joker in 'The Dark Knight'?", options: ["Joaquin Phoenix", "Jack Nicholson", "Heath Ledger", "Jared Leto"], answer: 2 },
            { question: "What is the name of the fictional African country in 'Black Panther'?", options: ["Zamunda", "Wakanda", "Genovia", "Latveria"], answer: 1 },
            { question: "Who composed the music for 'Inception'?", options: ["John Williams", "Hans Zimmer", "Ennio Morricone", "Howard Shore"], answer: 1 },
            { question: "Which movie won the first Academy Award for Best Picture?", options: ["Wings", "The Jazz Singer", "Sunrise", "7th Heaven"], answer: 0 },
            { question: "Who played Morpheus in 'The Matrix'?", options: ["Samuel L. Jackson", "Morgan Freeman", "Laurence Fishburne", "Denzel Washington"], answer: 2 },
            { question: "What is the name of the computer in '2001: A Space Odyssey'?", options: ["SAM", "HAL 9000", "WALL-E", "JARVIS"], answer: 1 },
            { question: "Who directed 'Schindler's List'?", options: ["Martin Scorsese", "Steven Spielberg", "Francis Ford Coppola", "Roman Polanski"], answer: 1 },
            { question: "Which movie features the quote 'Here's looking at you, kid'?", options: ["Gone with the Wind", "Casablanca", "The Maltese Falcon", "Citizen Kane"], answer: 1 },
            { question: "Who played Hannibal Lecter in 'The Silence of the Lambs'?", options: ["Robert De Niro", "Jack Nicholson", "Anthony Hopkins", "Al Pacino"], answer: 2 }
        ],
        hard: [
            { question: "What was the first feature-length animated movie ever released?", options: ["Fantasia", "Snow White", "Pinocchio", "Bambi"], answer: 1 },
            { question: "Who was the first actor to refuse an Oscar?", options: ["Marlon Brando", "George C. Scott", "Katharine Hepburn", "Peter O'Toole"], answer: 1 },
            { question: "What is the longest movie ever made?", options: ["Lawrence of Arabia", "Gone with the Wind", "The Cure for Insomnia", "Cleopatra"], answer: 2 },
            { question: "Who is the only person to have won an Oscar for acting and writing?", options: ["Emma Thompson", "Woody Allen", "Billy Bob Thornton", "Sylvester Stallone"], answer: 0 },
            { question: "What was the first movie to use a Wilhelm scream?", options: ["Star Wars", "Distant Drums", "King Kong", "The Charge at Feather River"], answer: 1 },
            { question: "Who was the youngest person to win an acting Oscar?", options: ["Tatum O'Neal", "Anna Paquin", "Shirley Temple", "Patty Duke"], answer: 0 },
            { question: "Which director has won the most Oscars?", options: ["Steven Spielberg", "John Ford", "William Wyler", "Frank Capra"], answer: 1 },
            { question: "What was the first movie to cost more than $100 million to produce?", options: ["Cleopatra", "True Lies", "Waterworld", "Titanic"], answer: 1 },
            { question: "Who was the first woman to win the Best Director Oscar?", options: ["Jane Campion", "Sofia Coppola", "Kathryn Bigelow", "Chloé Zhao"], answer: 2 },
            { question: "What is the most expensive movie ever made (adjusted for inflation)?", options: ["Avatar", "Pirates of the Caribbean: On Stranger Tides", "Avengers: Endgame", "Cleopatra"], answer: 3 }
        ]
    },

    mythology: {
        easy: [
            { question: "Who is known as the king of the gods in Hindu mythology?", options: ["Indra", "Brahma", "Vishnu", "Shiva"], answer: 0 },
            { question: "Who is traditionally credited as the author of the Mahabharata?", options: ["Valmiki", "Vyasa (Vedavyasa)", "Tulsidas", "Kalidasa"], answer: 1 },
            { question: "Who is Lord Rama's wife in the Ramayana?", options: ["Sita", "Draupadi", "Radha", "Kunti"], answer: 0 },
            { question: "Which river is worshipped in Hinduism as a goddess and considered especially sacred?", options: ["Ganga", "Godavari", "Narmada", "Kaveri"], answer: 0 },
            { question: "Which weapon is most closely associated with Lord Shiva?", options: ["Trishul (trident)", "Sudarshana Chakra", "Gandiva (bow)", "Kaumodaki (mace)"], answer: 0 },
            { question: "Who is the elephant-headed god, remover of obstacles?", options: ["Ganesha", "Kartikeya", "Hanuman", "Kubera"], answer: 0 },
            { question: "Who acted as Arjuna's charioteer and guide during the Kurukshetra war?", options: ["Krishna", "Bhishma", "Drona", "Karna"], answer: 0 },
            { question: "Which bird is the vehicle (vahana) of Lord Vishnu?", options: ["Garuda", "Nandi", "Jatayu", "Hamsa"], answer: 0 },
            { question: "Who is the consort (wife) of Lord Shiva?", options: ["Parvati", "Lakshmi", "Saraswati", "Sita"], answer: 0 },
            { question: "In the Ramayana, who abducted Sita?", options: ["Ravana", "Kumbhakarna", "Vibhishana", "Indrajit"], answer: 0 }
            ],
        medium: [
                { question: "Who is traditionally regarded as the author of the Ramayana?", options: ["Valmiki", "Vyasa", "Agastya", "Vishwamitra"], answer: 0 },
                { question: "Which avatar of Vishnu was half-man, half-lion who killed Hiranyakashipu?", options: ["Narasimha", "Varaha", "Vamana", "Kurma"], answer: 0 },
                { question: "Who was the mother of Yudhisthira, Bhima, and Arjuna?", options: ["Kunti", "Draupadi", "Gandhari", "Satyavati"], answer: 0 },
                { question: "Which dwarf avatar of Vishnu asked King Bali for three paces of land?", options: ["Vamana", "Balarama", "Rama", "Krishna"], answer: 0 },
                { question: "Which goddess is associated with knowledge, music and the arts and is often depicted holding a veena?", options: ["Saraswati", "Lakshmi", "Parvati", "Durga"], answer: 0 },
                { question: "Who was King Dasharatha's eldest queen and Rama's mother?", options: ["Kausalya", "Kaikeyi", "Sumitra", "Mandodari"], answer: 0 },
                { question: "Which demon was defeated by Lord Kartikeya (Skanda)?", options: ["Tarakasura", "Hiranyaksha", "Ravana", "Kamsa"], answer: 0 },
                { question: "Who was the father of Bhishma in the Mahabharata?", options: ["Shantanu", "Vichitravirya", "Pandu", "Dhritarashtra"], answer: 0 },
                { question: "Who was the martial teacher (guru) for the Pandavas and Kauravas?", options: ["Drona", "Kripacharya", "Bhishma", "Vyasa"], answer: 0 },
                { question: "Which Purana centers on devotion to Krishna and Vishnu and contains many stories of Krishna?", options: ["Bhagavata Purana", "Shiva Purana", "Markandeya Purana", "Skanda Purana"], answer: 0 }
            ],
            hard: [
                { question: "Who adopted Karna after he was found as a baby?", options: ["Adhiratha (a charioteer)", "Dhritarashtra", "Shantanu", "Vishvamitra"], answer: 0 },
                { question: "Who was the biological father of the five Pandavas?", options: ["Pandu", "Dhritarashtra", "Shantanu", "Vichitravirya"], answer: 0 },
                { question: "Who struck and killed Drona during the Kurukshetra war?", options: ["Dhrishtadyumna", "Arjuna", "Bhima", "Satyaki"], answer: 0 },
                { question: "Who was the mother of Abhimanyu (Arjuna's son)?", options: ["Subhadra", "Draupadi", "Kunti", "Uttara"], answer: 0 },
                { question: "Who was the son of Prahlada who later became a well-known asura king?", options: ["Virochana", "Bali", "Hiranyakashipu", "Vishrava"], answer: 0 },
                { question: "Who is the mother of Hanuman?", options: ["Anjana", "Sanjna", "Indrani", "Menaka"], answer: 0 },
                { question: "Which brother of Ravana allied with Rama and became king of Lanka after the war?", options: ["Vibhishana", "Kumbhakarna", "Indrajit", "Mahiravana"], answer: 0 },
                { question: "Who were the twin sons of Rama and Sita?", options: ["Lava and Kusha", "Sugriva and Angada", "Nala and Nila", "Dhrishtadyumna and Shikhandi"], answer: 0 },
                { question: "Which demon-king was slain by Goddess Durga in the Devi Mahatmya?", options: ["Mahishasura", "Raktabija", "Shumbha", "Naraka"], answer: 0 },
                { question: "Which coastal city in Odisha is famous for the Jagannath Temple?", options: ["Puri", "Konark", "Cuttack", "Bhubaneswar"], answer: 0 }
            ]
        }
    }

