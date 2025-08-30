// DOM Elements
const sections = document.querySelectorAll(".section");
const controlsContainer = document.querySelector(".controlls");
const controlBtns = document.querySelectorAll(".control");
const allSections = document.querySelector(".main-content");
const dayNightBtn = document.querySelector(".day-night");
const contactForm = document.getElementById("contact-form");

/**
 * Initialize the application
 * Sets up event listeners and loads saved preferences
 */
function initApp() {
    try {
        // Set up page transitions
        setupPageTransitions();
        
        // Set up theme toggle
        setupThemeToggle();
        
        // Set up form submission
        setupFormSubmission();
        
        // Set up footer navigation links
        setupFooterLinks();
        
        console.log("Application initialized successfully");
    } catch (error) {
        console.error("Error initializing application:", error);
        // Fallback initialization for critical functionality
        setupBasicFunctionality();
    }
}

/**
 * Set up page transitions using event delegation
 */
function setupPageTransitions() {
    // Use event delegation for control buttons
    if (controlsContainer) {
        controlsContainer.addEventListener("click", (e) => {
            // Find the closest control button if clicked on a child element
            const controlBtn = e.target.closest('.control');
            
            if (controlBtn) {
                try {
                    // Remove active class from all buttons
                    controlBtns.forEach(btn => {
                        btn.classList.remove('active-btn');
                    });
                    
                    // Add active class to clicked button
                    controlBtn.classList.add('active-btn');
                    
                    // Get the section id from the data attribute
                    const id = controlBtn.dataset.id;
                    
                    if (id) {
                        // Hide all sections
                        sections.forEach(section => {
                            section.classList.remove('active');
                        });
                        
                        // Show the selected section
                        const element = document.getElementById(id);
                        if (element) {
                            element.classList.add('active');
                        } else {
                            console.warn(`Section with id "${id}" not found`);
                        }
                    }
                } catch (error) {
                    console.error("Error in page transition:", error);
                }
            }
        });
    } else {
        console.warn("Controls container not found");
    }
}

/**
 * Set up theme toggle with localStorage persistence
 */
function setupThemeToggle() {
    if (dayNightBtn) {
        // Load saved theme preference
        loadThemePreference();
        
        // Toggle theme on click
        dayNightBtn.addEventListener("click", () => {
            try {
                document.body.classList.toggle("light-mode");
                
                // Update icon
                updateThemeIcon();
                
                // Save preference to localStorage
                saveThemePreference();
            } catch (error) {
                console.error("Error toggling theme:", error);
            }
        });
    } else {
        console.warn("Day/night button not found");
    }
}

/**
 * Update the theme icon based on current theme
 */
function updateThemeIcon() {
    const icon = dayNightBtn.querySelector("i");
    if (icon) {
        if (document.body.classList.contains("light-mode")) {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    }
}

/**
 * Save theme preference to localStorage
 */
function saveThemePreference() {
    const isLightMode = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLightMode ? "light" : "dark");
}

/**
 * Load theme preference from localStorage or system preference
 */
function loadThemePreference() {
    try {
        // Check if there's a saved preference
        const savedTheme = localStorage.getItem("theme");
        
        // If light mode was saved, apply it, otherwise use dark mode (default)
        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        } else {
            // Remove light mode class to ensure dark mode (default)
            document.body.classList.remove("light-mode");
        }
        
        // Update icon to match current theme
        updateThemeIcon();
        
        console.log("Theme loaded from preferences");
    } catch (error) {
        console.error("Error loading theme preference:", error);
    }
}

/**
 * Set up form submission with validation
 */
function setupFormSubmission() {
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            try {
                // Validate form
                if (validateForm()) {
                    // Get form data
                    const formData = new FormData(contactForm);
                    const formObject = Object.fromEntries(formData.entries());
                    
                    // Simulate form submission (would be replaced with actual API call)
                    console.log("Form submitted:", formObject);
                    
                    // Show success message
                    showFormMessage("Message sent successfully! I'll get back to you soon.", "success");
                    
                    // Reset form
                    contactForm.reset();
                }
            } catch (error) {
                console.error("Error submitting form:", error);
                showFormMessage("An error occurred. Please try again later.", "error");
            }
        });
    } else {
        console.warn("Contact form not found");
    }
}

/**
 * Validate form inputs
 * @returns {boolean} Whether the form is valid
 */
function validateForm() {
    let isValid = true;
    const requiredFields = contactForm.querySelectorAll("[required]");
    
    // Remove any existing error messages
    const existingErrors = contactForm.querySelectorAll(".error-message");
    existingErrors.forEach(error => error.remove());
    
    // Check each required field
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            showInputError(field, "This field is required");
        } else if (field.type === "email" && !isValidEmail(field.value)) {
            isValid = false;
            showInputError(field, "Please enter a valid email address");
        }
    });
    
    return isValid;
}

/**
 * Show error message for an input field
 * @param {HTMLElement} field - The input field
 * @param {string} message - The error message
 */
function showInputError(field, message) {
    const errorElement = document.createElement("div");
    errorElement.className = "error-message";
    errorElement.style.color = "#EF4444"; // Updated red color that fits with the futuristic theme
    errorElement.style.fontSize = "0.8rem";
    errorElement.style.marginTop = "0.3rem";
    errorElement.textContent = message;
    
    const parent = field.parentElement;
    parent.appendChild(errorElement);
    
    // Add error styling to the input
    field.style.borderColor = "#EF4444"; // Updated red color that fits with the futuristic theme
    
    // Remove error styling when the user starts typing
    field.addEventListener("input", function() {
        this.style.borderColor = "";
        const error = parent.querySelector(".error-message");
        if (error) {
            error.remove();
        }
    }, { once: true });
}

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} Whether the email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show form submission message
 * @param {string} message - The message to show
 * @param {string} type - The type of message (success or error)
 */
function showFormMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector(".form-message");
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageElement = document.createElement("div");
    messageElement.className = `form-message ${type}`;
    messageElement.textContent = message;
    
    // Style the message
    messageElement.style.padding = "1rem";
    messageElement.style.marginTop = "1rem";
    messageElement.style.borderRadius = "5px";
    messageElement.style.textAlign = "center";
    
    if (type === "success") {
        messageElement.style.backgroundColor = "rgba(56, 189, 248, 0.2)"; // Cyan with transparency
        messageElement.style.color = "#38BDF8"; // Cyan to match our theme
    } else {
        messageElement.style.backgroundColor = "rgba(239, 68, 68, 0.2)"; // Red with transparency
        messageElement.style.color = "#EF4444"; // Red that fits with our theme
    }
    
    // Add message to the form
    contactForm.appendChild(messageElement);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

/**
 * Set up footer navigation links to work with the page transition system
 */
function setupFooterLinks() {
    // Find all links with data-section attribute in the footer
    const footerLinks = document.querySelectorAll(".copyright-footer a[data-section]");
    
    if (footerLinks.length > 0) {
        footerLinks.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                
                try {
                    // Get the section name from the data attribute
                    const sectionName = link.dataset.section;
                    
                    if (sectionName) {
                        // Find the corresponding control button
                        const controlBtn = document.querySelector(`.control[data-id="${sectionName}"]`);
                        
                        if (controlBtn) {
                            // Trigger a click on the control button
                            controlBtn.click();
                        } else {
                            console.warn(`Control button for section "${sectionName}" not found`);
                        }
                    }
                } catch (error) {
                    console.error("Error in footer link navigation:", error);
                }
            });
        });
        
        console.log("Footer links set up successfully");
    } else {
        console.warn("No footer links with data-section attribute found");
    }
}

/**
 * Fallback for basic functionality if main initialization fails
 */
function setupBasicFunctionality() {
    // Basic page transitions
    document.querySelectorAll(".control").forEach(btn => {
        btn.addEventListener("click", function() {
            const id = this.dataset.id;
            if (id) {
                document.querySelectorAll(".section").forEach(section => {
                    section.classList.remove("active");
                });
                document.getElementById(id).classList.add("active");
            }
        });
    });
    
    // Basic theme toggle
    const themeBtn = document.querySelector(".day-night");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
        });
    }
    
    // Basic footer link handling
    document.querySelectorAll(".copyright-footer a[data-section]").forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const sectionName = this.dataset.section;
            if (sectionName) {
                const section = document.getElementById(sectionName);
                if (section) {
                    document.querySelectorAll(".section").forEach(s => {
                        s.classList.remove("active");
                    });
                    section.classList.add("active");
                }
            }
        });
    });
}

// Initialize the application when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", initApp);