/**
 * LearnHub - Online Learning Platform
 * Dummy Course Data
 */

// Array of course objects
const courses = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        description: "Learn HTML, CSS, JavaScript, React, Node.js, and more to become a full-stack web developer.",
        category: "Programming",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Web+Development",
        instructor: {
            name: "John Smith",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=JS"
        },
        price: 89.99,
        rating: 4.8,
        ratingCount: 4752,
        students: 12500,
        duration: "48 hours",
        level: "Beginner to Advanced",
        featured: true,
        chapters: [
            {
                title: "Introduction to Web Development",
                lessons: [
                    "What is Web Development?",
                    "Setting Up Your Development Environment",
                    "Understanding How the Web Works"
                ]
            },
            {
                title: "HTML Fundamentals",
                lessons: [
                    "HTML Document Structure",
                    "Working with Text and Lists",
                    "Creating Links and Navigation",
                    "Adding Images and Media"
                ]
            },
            {
                title: "CSS Styling",
                lessons: [
                    "CSS Selectors and Properties",
                    "Box Model and Layout",
                    "Flexbox and Grid",
                    "Responsive Design"
                ]
            },
            {
                title: "JavaScript Basics",
                lessons: [
                    "Variables and Data Types",
                    "Functions and Control Flow",
                    "DOM Manipulation",
                    "Events and Event Handling"
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Data Science and Machine Learning",
        description: "Master data analysis, visualization, and machine learning algorithms with Python.",
        category: "Data Science",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Data+Science",
        instructor: {
            name: "Emily Chen",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=EC"
        },
        price: 94.99,
        rating: 4.9,
        ratingCount: 3821,
        students: 9800,
        duration: "52 hours",
        level: "Intermediate",
        featured: true,
        chapters: [
            {
                title: "Introduction to Data Science",
                lessons: [
                    "What is Data Science?",
                    "Setting Up Python Environment",
                    "Data Science Workflow"
                ]
            },
            {
                title: "Data Analysis with Pandas",
                lessons: [
                    "Introduction to Pandas",
                    "Data Cleaning and Preprocessing",
                    "Exploratory Data Analysis"
                ]
            },
            {
                title: "Data Visualization",
                lessons: [
                    "Matplotlib Fundamentals",
                    "Seaborn for Statistical Visualization",
                    "Interactive Visualizations with Plotly"
                ]
            },
            {
                title: "Machine Learning Basics",
                lessons: [
                    "Supervised vs Unsupervised Learning",
                    "Linear Regression",
                    "Classification Algorithms",
                    "Model Evaluation"
                ]
            }
        ]
    },
    {
        id: 3,
        title: "UI/UX Design Masterclass",
        description: "Learn to create beautiful, user-friendly interfaces and improve user experience.",
        category: "Design",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=UI/UX+Design",
        instructor: {
            name: "Alex Johnson",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=AJ"
        },
        price: 79.99,
        rating: 4.7,
        ratingCount: 2945,
        students: 7200,
        duration: "38 hours",
        level: "All Levels",
        featured: true,
        chapters: [
            {
                title: "Introduction to UI/UX Design",
                lessons: [
                    "UI vs UX: Understanding the Difference",
                    "Design Thinking Process",
                    "User Research Methods"
                ]
            },
            {
                title: "User Interface Design",
                lessons: [
                    "Visual Design Principles",
                    "Color Theory and Typography",
                    "Design Systems and Components"
                ]
            },
            {
                title: "User Experience Design",
                lessons: [
                    "Information Architecture",
                    "Wireframing and Prototyping",
                    "Usability Testing"
                ]
            },
            {
                title: "Design Tools",
                lessons: [
                    "Figma Essentials",
                    "Adobe XD Workflow",
                    "Prototyping with InVision"
                ]
            }
        ]
    },
    {
        id: 4,
        title: "Digital Marketing Strategy",
        description: "Develop comprehensive digital marketing strategies to grow your business online.",
        category: "Business",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Digital+Marketing",
        instructor: {
            name: "Sarah Williams",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=SW"
        },
        price: 69.99,
        rating: 4.6,
        ratingCount: 2154,
        students: 5800,
        duration: "32 hours",
        level: "Beginner",
        featured: false,
        chapters: [
            {
                title: "Digital Marketing Fundamentals",
                lessons: [
                    "Introduction to Digital Marketing",
                    "Building a Marketing Strategy",
                    "Understanding Your Target Audience"
                ]
            },
            {
                title: "Content Marketing",
                lessons: [
                    "Content Strategy Development",
                    "Creating Engaging Content",
                    "Content Distribution Channels"
                ]
            },
            {
                title: "Social Media Marketing",
                lessons: [
                    "Platform Selection and Strategy",
                    "Creating Effective Social Media Content",
                    "Social Media Analytics"
                ]
            },
            {
                title: "Search Engine Optimization",
                lessons: [
                    "SEO Fundamentals",
                    "On-Page and Off-Page SEO",
                    "SEO Tools and Analytics"
                ]
            }
        ]
    },
    {
        id: 5,
        title: "Mobile App Development with Flutter",
        description: "Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.",
        category: "Programming",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Flutter",
        instructor: {
            name: "Michael Rodriguez",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=MR"
        },
        price: 84.99,
        rating: 4.8,
        ratingCount: 1876,
        students: 4500,
        duration: "45 hours",
        level: "Intermediate",
        featured: true,
        chapters: [
            {
                title: "Getting Started with Flutter",
                lessons: [
                    "Introduction to Flutter",
                    "Setting Up Your Development Environment",
                    "Dart Programming Language Basics"
                ]
            },
            {
                title: "Flutter UI Development",
                lessons: [
                    "Widget Fundamentals",
                    "Layouts and Responsive Design",
                    "Styling and Theming"
                ]
            },
            {
                title: "State Management",
                lessons: [
                    "Understanding State in Flutter",
                    "Provider Pattern",
                    "BLoC Pattern"
                ]
            },
            {
                title: "Building Complete Apps",
                lessons: [
                    "Navigation and Routing",
                    "Working with APIs",
                    "Local Data Storage",
                    "Publishing Your App"
                ]
            }
        ]
    },
    {
        id: 6,
        title: "Photography Fundamentals",
        description: "Master the art of photography with comprehensive lessons on camera settings, composition, and editing.",
        category: "Photography",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Photography",
        instructor: {
            name: "Jessica Lee",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=JL"
        },
        price: 59.99,
        rating: 4.7,
        ratingCount: 1543,
        students: 3800,
        duration: "28 hours",
        level: "Beginner",
        featured: false,
        chapters: [
            {
                title: "Camera Basics",
                lessons: [
                    "Understanding Your Camera",
                    "Exposure Triangle: ISO, Aperture, Shutter Speed",
                    "Lenses and Equipment"
                ]
            },
            {
                title: "Composition Techniques",
                lessons: [
                    "Rule of Thirds",
                    "Leading Lines and Framing",
                    "Perspective and Point of View"
                ]
            },
            {
                title: "Lighting",
                lessons: [
                    "Natural Light Photography",
                    "Working with Artificial Light",
                    "Understanding Light Direction and Quality"
                ]
            },
            {
                title: "Post-Processing",
                lessons: [
                    "Introduction to Adobe Lightroom",
                    "Basic Editing Workflow",
                    "Advanced Editing Techniques"
                ]
            }
        ]
    },
    {
        id: 7,
        title: "Spanish for Beginners",
        description: "Learn conversational Spanish with a focus on practical vocabulary and real-world situations.",
        category: "Languages",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Spanish",
        instructor: {
            name: "Carlos Mendez",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=CM"
        },
        price: 49.99,
        rating: 4.5,
        ratingCount: 1287,
        students: 3200,
        duration: "30 hours",
        level: "Beginner",
        featured: false,
        chapters: [
            {
                title: "Spanish Basics",
                lessons: [
                    "Pronunciation and Alphabet",
                    "Greetings and Introductions",
                    "Numbers and Basic Phrases"
                ]
            },
            {
                title: "Grammar Fundamentals",
                lessons: [
                    "Nouns and Articles",
                    "Present Tense Verbs",
                    "Adjectives and Agreement"
                ]
            },
            {
                title: "Practical Conversations",
                lessons: [
                    "Ordering Food and Dining",
                    "Asking for Directions",
                    "Shopping and Transactions"
                ]
            },
            {
                title: "Building Vocabulary",
                lessons: [
                    "Family and Relationships",
                    "Travel and Transportation",
                    "Hobbies and Leisure Activities"
                ]
            }
        ]
    },
    {
        id: 8,
        title: "Financial Planning and Investment",
        description: "Learn how to manage your finances, create a budget, and make smart investment decisions.",
        category: "Business",
        image: "https://via.placeholder.com/600x400/4361ee/ffffff?text=Finance",
        instructor: {
            name: "Robert Chen",
            avatar: "https://via.placeholder.com/80x80/3a0ca3/ffffff?text=RC"
        },
        price: 74.99,
        rating: 4.6,
        ratingCount: 1098,
        students: 2800,
        duration: "25 hours",
        level: "All Levels",
        featured: false,
        chapters: [
            {
                title: "Financial Foundations",
                lessons: [
                    "Understanding Income and Expenses",
                    "Creating a Budget",
                    "Managing Debt"
                ]
            },
            {
                title: "Saving and Emergency Funds",
                lessons: [
                    "Setting Financial Goals",
                    "Building an Emergency Fund",
                    "Saving Strategies"
                ]
            },
            {
                title: "Investment Basics",
                lessons: [
                    "Introduction to Investment",
                    "Stocks, Bonds, and Mutual Funds",
                    "Risk and Return"
                ]
            },
            {
                title: "Retirement Planning",
                lessons: [
                    "Retirement Accounts",
                    "Calculating Retirement Needs",
                    "Creating a Retirement Strategy"
                ]
            }
        ]
    }
];

// Function to get featured courses
function getFeaturedCourses() {
    return courses.filter(course => course.featured);
}

// Function to get courses by category
function getCoursesByCategory(category) {
    return courses.filter(course => course.category === category);
}

// Function to get a course by ID
function getCourseById(id) {
    return courses.find(course => course.id === id);
}

// Function to search courses
function searchCourses(query) {
    query = query.toLowerCase();
    return courses.filter(course => 
        course.title.toLowerCase().includes(query) || 
        course.description.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query)
    );
}