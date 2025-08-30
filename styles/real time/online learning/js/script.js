/**
 * LearnHub - Online Learning Platform
 * Main JavaScript File
 */

// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const featuredCoursesContainer = document.getElementById('featured-courses');

// Toggle mobile navigation
function toggleMobileNav() {
    navMenu.classList.toggle('active');
    
    // Toggle aria-expanded attribute for accessibility
    const isExpanded = navMenu.classList.contains('active');
    navToggle.setAttribute('aria-expanded', isExpanded);
}

// Create course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    
    // Format price
    const formattedPrice = course.price.toFixed(2);
    
    // Generate star rating HTML
    const fullStars = Math.floor(course.rating);
    const hasHalfStar = course.rating % 1 >= 0.5;
    let starsHTML = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    // Use placeholder images if the actual images are not available
    const courseImage = course.image || `https://via.placeholder.com/300x200/4361ee/ffffff?text=${encodeURIComponent(course.category)}`;
    const instructorAvatar = course.instructor.avatar || `https://via.placeholder.com/50x50/3a0ca3/ffffff?text=${encodeURIComponent(course.instructor.name.charAt(0))}`;
    
    // Set card HTML
    card.innerHTML = `
        <div class="course-image">
            <img src="${courseImage}" alt="${course.title}" onerror="this.src='https://via.placeholder.com/300x200/4361ee/ffffff?text=Course'">
        </div>
        <div class="course-content">
            <span class="course-category">${course.category}</span>
            <h3 class="course-title">${course.title}</h3>
            <div class="course-instructor">
                <div class="instructor-avatar">
                    <img src="${instructorAvatar}" alt="${course.instructor.name}" onerror="this.src='https://via.placeholder.com/50x50/3a0ca3/ffffff?text=Instructor'">
                </div>
                <span class="instructor-name">${course.instructor.name}</span>
            </div>
            <div class="course-meta">
                <div class="course-rating">
                    <div class="rating-stars">${starsHTML}</div>
                    <span class="rating-count">(${course.ratingCount})</span>
                </div>
                <div class="course-price">$${formattedPrice}</div>
            </div>
        </div>
    `;
    
    // Add click event to navigate to course page
    card.addEventListener('click', () => {
        window.location.href = `course.html?id=${course.id}`;
    });
    
    return card;
}

// Load featured courses on homepage
function loadFeaturedCourses() {
    if (featuredCoursesContainer) {
        // Clear container
        featuredCoursesContainer.innerHTML = '';
        
        // Get featured courses
        const featuredCourses = getFeaturedCourses();
        
        // Display up to 4 featured courses
        featuredCourses.slice(0, 4).forEach(course => {
            const courseCard = createCourseCard(course);
            featuredCoursesContainer.appendChild(courseCard);
        });
    }
}

// Handle URL parameters
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Load single course page
function loadCoursePage() {
    const courseContainer = document.getElementById('course-container');
    if (courseContainer) {
        const courseId = parseInt(getUrlParameter('id'));
        if (courseId) {
            const course = getCourseById(courseId);
            if (course) {
                displayCourseDetails(course, courseContainer);
            } else {
                courseContainer.innerHTML = '<div class="error-message">Course not found</div>';
            }
        }
    }
}

// Display course details on course page
function displayCourseDetails(course, container) {
    // Generate chapter HTML
    let chaptersHTML = '';
    course.chapters.forEach((chapter, index) => {
        let lessonsHTML = '';
        chapter.lessons.forEach(lesson => {
            lessonsHTML += `<li><i class="fas fa-play-circle"></i> ${lesson}</li>`;
        });
        
        chaptersHTML += `
            <div class="course-chapter">
                <div class="chapter-header">
                    <h3>Chapter ${index + 1}: ${chapter.title}</h3>
                    <span class="lesson-count">${chapter.lessons.length} lessons</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <ul class="chapter-lessons">
                    ${lessonsHTML}
                </ul>
            </div>
        `;
    });
    
    // Use placeholder images if the actual images are not available
    const courseImage = course.image || `https://via.placeholder.com/600x400/4361ee/ffffff?text=${encodeURIComponent(course.category)}`;
    const instructorAvatar = course.instructor.avatar || `https://via.placeholder.com/80x80/3a0ca3/ffffff?text=${encodeURIComponent(course.instructor.name.charAt(0))}`;
    
    // Set container HTML
    container.innerHTML = `
        <div class="course-header">
            <div class="container">
                <div class="course-header-content">
                    <span class="course-category">${course.category}</span>
                    <h1>${course.title}</h1>
                    <p>${course.description}</p>
                    <div class="course-meta-info">
                        <div class="meta-item">
                            <i class="fas fa-user"></i>
                            <span>${course.students} students</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-clock"></i>
                            <span>${course.duration}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-signal"></i>
                            <span>${course.level}</span>
                        </div>
                        <div class="meta-item">
                            <div class="course-rating">
                                <i class="fas fa-star"></i>
                                <span>${course.rating} (${course.ratingCount} reviews)</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="course-header-image">
                    <img src="${courseImage}" alt="${course.title}" onerror="this.src='https://via.placeholder.com/600x400/4361ee/ffffff?text=Course'">
                </div>
            </div>
        </div>
        
        <div class="course-content-wrapper">
            <div class="container">
                <div class="course-content-grid">
                    <div class="course-main-content">
                        <div class="course-section">
                            <h2>What You'll Learn</h2>
                            <ul class="course-features">
                                <li><i class="fas fa-check"></i> Build complete web applications from start to finish</li>
                                <li><i class="fas fa-check"></i> Master core concepts and advanced techniques</li>
                                <li><i class="fas fa-check"></i> Work with real-world examples and projects</li>
                                <li><i class="fas fa-check"></i> Get personalized feedback on your progress</li>
                            </ul>
                        </div>
                        
                        <div class="course-section">
                            <h2>Course Content</h2>
                            <div class="course-chapters">
                                ${chaptersHTML}
                            </div>
                        </div>
                        
                        <div class="course-section">
                            <h2>Instructor</h2>
                        <div class="instructor-profile">
                            <div class="instructor-avatar">
                                <img src="${instructorAvatar}" alt="${course.instructor.name}" onerror="this.src='https://via.placeholder.com/80x80/3a0ca3/ffffff?text=Instructor'">
                            </div>
                            <div class="instructor-info">
                                <h3>${course.instructor.name}</h3>
                                <p>Professional instructor with over 10 years of experience in teaching and industry work.</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    
                    <div class="course-sidebar">
                        <div class="course-purchase-card">
                            <div class="course-price">$${course.price.toFixed(2)}</div>
                            <button class="btn btn-primary btn-block">Enroll Now</button>
                            <button class="btn btn-secondary btn-block">Add to Wishlist</button>
                            <div class="guarantee">
                                <i class="fas fa-shield-alt"></i>
                                <span>30-Day Money-Back Guarantee</span>
                            </div>
                            <div class="course-includes">
                                <h4>This Course Includes:</h4>
                                <ul>
                                    <li><i class="fas fa-video"></i> ${course.duration} of video content</li>
                                    <li><i class="fas fa-file"></i> Downloadable resources</li>
                                    <li><i class="fas fa-trophy"></i> Certificate of completion</li>
                                    <li><i class="fas fa-infinity"></i> Full lifetime access</li>
                                    <li><i class="fas fa-mobile-alt"></i> Access on mobile and TV</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Load course catalog
function loadCourseCatalog() {
    const catalogContainer = document.getElementById('course-catalog');
    if (catalogContainer) {
        // Clear container
        catalogContainer.innerHTML = '';
        
        // Display all courses
        courses.forEach(course => {
            const courseCard = createCourseCard(course);
            catalogContainer.appendChild(courseCard);
        });
    }
}

// Initialize page
function initPage() {
    // Determine which page we're on and load appropriate content
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
        // Homepage
        loadFeaturedCourses();
    } else if (currentPage.includes('catalog.html')) {
        // Catalog page
        loadCourseCatalog();
    } else if (currentPage.includes('course.html')) {
        // Single course page
        loadCoursePage();
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile navigation
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }
    
    // Initialize page content
    initPage();
});