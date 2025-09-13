// Enhanced mock internship data with duration and stipend
const mockInternships = [
    {
        id: 1,
        title: "Software Development Intern",
        company: "TechCorp India",
        location: "Bangalore, Karnataka",
        duration: "3 months",
        stipend: "₹25,000/month",
        description: "Work on cutting-edge web applications using React and Node.js. Perfect for students with programming skills.",
        skills: ["JavaScript", "React", "Node.js", "HTML", "CSS"],
        sector: "technology",
        education: ["bachelor", "master", "diploma"],
        applyLink: "https://techcorp.internship-portal.com/apply/1"
    },
    {
        id: 2,
        title: "Data Analysis Intern",
        company: "Analytics Solutions",
        location: "Mumbai, Maharashtra",
        duration: "6 months",
        stipend: "₹30,000/month",
        description: "Analyze large datasets and create visualizations. Ideal for students interested in data science and statistics.",
        skills: ["Python", "Data Analysis", "Statistics", "Excel", "SQL"],
        sector: "technology",
        education: ["bachelor", "master"],
        applyLink: "https://analytics.internship-portal.com/apply/2"
    },
    {
        id: 3,
        title: "Digital Marketing Intern",
        company: "Creative Agency",
        location: "Delhi, Delhi",
        duration: "4 months",
        stipend: "₹20,000/month",
        description: "Manage social media campaigns and create digital content. Great for creative and communication-focused students.",
        skills: ["Social Media", "Content Creation", "Communication", "Marketing", "Design"],
        sector: "technology",
        education: ["bachelor", "master", "intermediate"],
        applyLink: "https://creative.internship-portal.com/apply/3"
    },
    {
        id: 4,
        title: "Finance Intern",
        company: "Investment Bank",
        location: "Mumbai, Maharashtra",
        duration: "6 months",
        stipend: "₹35,000/month",
        description: "Assist with financial analysis and market research. Perfect for students with strong analytical skills.",
        skills: ["Financial Analysis", "Excel", "Mathematics", "Economics", "Research"],
        sector: "finance",
        education: ["bachelor", "master"],
        applyLink: "https://investment.internship-portal.com/apply/4"
    },
    {
        id: 5,
        title: "Healthcare Research Intern",
        company: "Medical Research Institute",
        location: "Chennai, Tamil Nadu",
        duration: "5 months",
        stipend: "₹22,000/month",
        description: "Support medical research projects and data collection. Ideal for students interested in healthcare and research.",
        skills: ["Research", "Data Collection", "Medical Knowledge", "Communication", "Analysis"],
        sector: "healthcare",
        education: ["bachelor", "master"],
        applyLink: "https://medical.internship-portal.com/apply/5"
    },
    {
        id: 6,
        title: "Education Technology Intern",
        company: "EduTech Solutions",
        location: "Pune, Maharashtra",
        duration: "4 months",
        stipend: "₹18,000/month",
        description: "Develop educational content and learning platforms. Great for students passionate about education and technology.",
        skills: ["Content Development", "Technology", "Education", "Communication", "Design"],
        sector: "education",
        education: ["bachelor", "master"],
        applyLink: "https://edutech.internship-portal.com/apply/6"
    },
    {
        id: 7,
        title: "Government Policy Intern",
        company: "Ministry of Education",
        location: "New Delhi, Delhi",
        duration: "6 months",
        stipend: "₹15,000/month",
        description: "Research policy frameworks and assist with government initiatives. Perfect for students interested in public service.",
        skills: ["Research", "Policy Analysis", "Communication", "Government", "Writing"],
        sector: "government",
        education: ["bachelor", "master"],
        applyLink: "https://ministry.internship-portal.com/apply/7"
    },
    {
        id: 8,
        title: "Non-profit Operations Intern",
        company: "Rural Development Foundation",
        location: "Hyderabad, Telangana",
        duration: "3 months",
        stipend: "₹12,000/month",
        description: "Support community development projects and outreach programs. Ideal for students wanting to make a social impact.",
        skills: ["Community Outreach", "Project Management", "Communication", "Social Work", "Organization"],
        sector: "nonprofit",
        education: ["bachelor", "master", "intermediate"],
        applyLink: "https://rural.internship-portal.com/apply/8"
    },
    {
        id: 9,
        title: "UI/UX Design Intern",
        company: "Design Studio Pro",
        location: "Bangalore, Karnataka",
        duration: "4 months",
        stipend: "₹28,000/month",
        description: "Create user interfaces and experiences for mobile and web applications. Perfect for creative design students.",
        skills: ["Figma", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
        sector: "technology",
        education: ["bachelor", "master", "diploma"],
        applyLink: "https://design.internship-portal.com/apply/9"
    },
    {
        id: 10,
        title: "Content Writing Intern",
        company: "Media House",
        location: "Mumbai, Maharashtra",
        duration: "3 months",
        stipend: "₹16,000/month",
        description: "Create engaging content for various digital platforms. Great for students with strong writing skills.",
        skills: ["Content Writing", "SEO", "Social Media", "Research", "Editing"],
        sector: "technology",
        education: ["bachelor", "master", "intermediate"],
        applyLink: "https://media.internship-portal.com/apply/10"
    }
];

// DOM elements
const profileForm = document.getElementById('profileForm');
const resumePreview = document.getElementById('resumePreview');
const recommendationsSection = document.getElementById('recommendationsSection');
const recommendationsGrid = document.getElementById('recommendationsGrid');
const bookmarksGrid = document.getElementById('bookmarksGrid');
const bookmarkCount = document.getElementById('bookmarkCount');

// Resume preview elements
const resumeName = document.getElementById('resumeName');
const resumeLocation = document.getElementById('resumeLocation');
const resumeGithub = document.getElementById('resumeGithub');
const resumeEducation = document.getElementById('resumeEducation');
const resumeSkills = document.getElementById('resumeSkills');
const resumeInterests = document.getElementById('resumeInterests');

// Form elements
const nameInput = document.getElementById('name');
const educationSelect = document.getElementById('education');
const skillsTextarea = document.getElementById('skills');
const sectorCheckboxes = document.querySelectorAll('input[name="sector"]');
const stateSelect = document.getElementById('state');
const cityInput = document.getElementById('city');
const githubInput = document.getElementById('github');

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for live preview
    nameInput.addEventListener('input', updateResumePreview);
    educationSelect.addEventListener('change', updateResumePreview);
    skillsTextarea.addEventListener('input', updateResumePreview);
    stateSelect.addEventListener('change', updateResumePreview);
    cityInput.addEventListener('input', updateResumePreview);
    githubInput.addEventListener('input', updateResumePreview);
    
    // Add event listeners for sector checkboxes
    sectorCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateResumePreview);
    });
    
    // Add form submission listener
    profileForm.addEventListener('submit', handleFormSubmission);
    
    // Initialize new modules
    FilterManager.init();
    BookmarkManager.updateCount();
});

// Update resume preview
function updateResumePreview() {
    // Update name
    const name = nameInput.value.trim() || 'Your Name';
    resumeName.textContent = name;
    
    // Update location
    const state = stateSelect.value;
    const city = cityInput.value.trim();
    let location = 'City, State';
    if (city && state) {
        const stateName = stateSelect.options[stateSelect.selectedIndex].text;
        location = `${city}, ${stateName}`;
    } else if (city) {
        location = city;
    } else if (state) {
        location = stateSelect.options[stateSelect.selectedIndex].text;
    }
    resumeLocation.textContent = location;
    
    // Update GitHub
    const github = githubInput.value.trim();
    if (github) {
        resumeGithub.textContent = github;
        resumeGithub.style.display = 'block';
        resumeGithub.href = github;
    } else {
        resumeGithub.style.display = 'none';
    }
    
    // Update education
    const education = educationSelect.value;
    if (education) {
        const educationText = educationSelect.options[educationSelect.selectedIndex].text;
        resumeEducation.textContent = educationText;
    } else {
        resumeEducation.textContent = 'Education Level';
    }
    
    // Update skills
    const skills = skillsTextarea.value.trim();
    if (skills) {
        resumeSkills.textContent = skills;
    } else {
        resumeSkills.textContent = 'Your skills will appear here';
    }
    
    // Update interests
    const selectedSectors = Array.from(sectorCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);
    
    if (selectedSectors.length > 0) {
        const sectorNames = selectedSectors.map(sector => {
            const labels = {
                'technology': 'Technology',
                'finance': 'Finance',
                'healthcare': 'Healthcare',
                'education': 'Education',
                'government': 'Government',
                'nonprofit': 'Non-profit'
            };
            return labels[sector] || sector;
        });
        resumeInterests.textContent = sectorNames.join(', ');
    } else {
        resumeInterests.textContent = 'Your sector interests will appear here';
    }
}

// Handle form submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        name: nameInput.value.trim(),
        education: educationSelect.value,
        skills: skillsTextarea.value.trim(),
        sectors: Array.from(sectorCheckboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value),
        state: stateSelect.value,
        city: cityInput.value.trim(),
        github: githubInput.value.trim()
    };
    
    // Validate required fields
    if (!formData.name || !formData.education || !formData.skills || 
        formData.sectors.length === 0 || !formData.state || !formData.city) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Generate recommendations
    generateRecommendations(formData);
}

// Generate internship recommendations
function generateRecommendations(formData) {
    const userSkills = formData.skills.toLowerCase().split(',').map(skill => skill.trim());
    const userSectors = formData.sectors;
    const userEducation = formData.education;
    
    // Score internships based on user profile
    const scoredInternships = mockInternships.map(internship => {
        let score = 0;
        
        // Sector match (40% weight)
        if (userSectors.includes(internship.sector)) {
            score += 40;
        }
        
        // Education match (20% weight)
        if (internship.education.includes(userEducation)) {
            score += 20;
        }
        
        // Skills match (30% weight)
        const skillMatches = internship.skills.filter(skill => 
            userSkills.some(userSkill => 
                userSkill.includes(skill.toLowerCase()) || 
                skill.toLowerCase().includes(userSkill)
            )
        ).length;
        score += (skillMatches / internship.skills.length) * 30;
        
        // Location bonus (10% weight) - simplified for demo
        score += 10;
        
        return { ...internship, score };
    });
    
    // Sort by score and get top 5
    const topRecommendations = scoredInternships
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
    
    // Display recommendations
    displayRecommendations(topRecommendations);
}

// Display recommendations (updated to use new renderer)
function displayRecommendations(recommendations) {
    // Show recommendations section
    recommendationsSection.style.display = 'block';
    
    // Use the new renderer
    RecommendationRenderer.render(recommendations);
    
    // Scroll to recommendations
    recommendationsSection.scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// MODULAR JAVASCRIPT STRUCTURE
// ========================================

// Data Management Module
const DataManager = {
    // Get all internships
    getAllInternships() {
        return mockInternships;
    },
    
    // Get internship by ID
    getInternshipById(id) {
        return mockInternships.find(internship => internship.id === id);
    },
    
    // Get bookmarked internships
    getBookmarkedInternships() {
        const bookmarks = JSON.parse(localStorage.getItem('bookmarkedInternships') || '[]');
        return bookmarks.map(id => this.getInternshipById(id)).filter(Boolean);
    },
    
    // Add bookmark
    addBookmark(internshipId) {
        let bookmarks = JSON.parse(localStorage.getItem('bookmarkedInternships') || '[]');
        if (!bookmarks.includes(internshipId)) {
            bookmarks.push(internshipId);
            localStorage.setItem('bookmarkedInternships', JSON.stringify(bookmarks));
            return true;
        }
        return false;
    },
    
    // Remove bookmark
    removeBookmark(internshipId) {
        let bookmarks = JSON.parse(localStorage.getItem('bookmarkedInternships') || '[]');
        const index = bookmarks.indexOf(internshipId);
        if (index > -1) {
            bookmarks.splice(index, 1);
            localStorage.setItem('bookmarkedInternships', JSON.stringify(bookmarks));
            return true;
        }
        return false;
    },
    
    // Check if internship is bookmarked
    isBookmarked(internshipId) {
        const bookmarks = JSON.parse(localStorage.getItem('bookmarkedInternships') || '[]');
        return bookmarks.includes(internshipId);
    }
};

// Toast Notification Module
const ToastManager = {
    show(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️'
        };
        
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Auto remove after duration
        setTimeout(() => {
            this.remove(toast);
        }, duration);
        
        return toast;
    },
    
    remove(toast) {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }
};

// Filter Module
const FilterManager = {
    currentFilters: {
        sector: '',
        location: ''
    },
    
    init() {
        const sectorFilter = document.getElementById('sectorFilter');
        const locationFilter = document.getElementById('locationFilter');
        
        if (sectorFilter) {
            sectorFilter.addEventListener('change', (e) => {
                this.currentFilters.sector = e.target.value;
                this.applyFilters();
            });
        }
        
        if (locationFilter) {
            locationFilter.addEventListener('input', (e) => {
                this.currentFilters.location = e.target.value.toLowerCase();
                this.applyFilters();
            });
        }
    },
    
    applyFilters() {
        const internships = DataManager.getAllInternships();
        const filtered = internships.filter(internship => {
            const sectorMatch = !this.currentFilters.sector || 
                internship.sector === this.currentFilters.sector;
            const locationMatch = !this.currentFilters.location || 
                internship.location.toLowerCase().includes(this.currentFilters.location);
            
            return sectorMatch && locationMatch;
        });
        
        // Re-render with filtered data
        if (document.getElementById('recommendationsGrid').style.display !== 'none') {
            RecommendationRenderer.render(filtered);
        }
    },
    
    clear() {
        this.currentFilters = { sector: '', location: '' };
        document.getElementById('sectorFilter').value = '';
        document.getElementById('locationFilter').value = '';
        this.applyFilters();
    }
};

// Recommendation Renderer Module
const RecommendationRenderer = {
    render(internships) {
        const grid = document.getElementById('recommendationsGrid');
        grid.innerHTML = '';
        
        if (internships.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔍</div>
                    <h3>No Internships Found</h3>
                    <p>Try adjusting your filters or check back later for new opportunities.</p>
                </div>
            `;
            return;
        }
        
        internships.forEach(internship => {
            const card = this.createCard(internship);
            grid.appendChild(card);
        });
        
        // Trigger fade-in animation
        grid.style.opacity = '0';
        grid.style.animation = 'fadeInUp 0.6s ease forwards';
    },
    
    createCard(internship) {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        
        const skillsHTML = internship.skills.map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
        
        // Calculate match percentage
        const matchPercentage = Math.round(internship.score || 85);
        
        // Get match level color
        let matchColor = '#ff6b6b';
        if (matchPercentage >= 80) {
            matchColor = '#51cf66';
        } else if (matchPercentage >= 60) {
            matchColor = '#74c0fc';
        } else if (matchPercentage >= 40) {
            matchColor = '#ffd43b';
        }
        
        const isBookmarked = DataManager.isBookmarked(internship.id);
        
        card.innerHTML = `
            <div class="recommendation-header">
                <div class="recommendation-title-section">
                    <h3 class="recommendation-title">${internship.title}</h3>
                    <p class="recommendation-company">${internship.company}</p>
                    <p class="recommendation-location">📍 ${internship.location}</p>
                </div>
                <div class="match-score" style="background-color: ${matchColor}20; border-color: ${matchColor};">
                    <div class="match-percentage" style="color: ${matchColor};">${matchPercentage}%</div>
                    <div class="match-label">Match</div>
                </div>
            </div>
            <div class="recommendation-details">
                <div class="detail-item">
                    <span class="detail-icon">⏱️</span>
                    <span>${internship.duration}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-icon">💰</span>
                    <span>${internship.stipend}</span>
                </div>
            </div>
            <p class="recommendation-description">${internship.description}</p>
            <div class="recommendation-skills">
                ${skillsHTML}
            </div>
            <div class="recommendation-actions">
                <button class="action-button apply-button" onclick="ActionHandler.applyToInternship(${internship.id})">
                    <span class="button-icon">📝</span>
                    Apply Now
                </button>
                <button class="action-button bookmark-button ${isBookmarked ? 'bookmarked' : ''}" 
                        onclick="ActionHandler.toggleBookmark(${internship.id})">
                    <span class="button-icon">${isBookmarked ? '🔖' : '🔖'}</span>
                    ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
            </div>
        `;
        
        return card;
    }
};

// Action Handler Module
const ActionHandler = {
    applyToInternship(internshipId) {
        const internship = DataManager.getInternshipById(internshipId);
        if (internship && internship.applyLink) {
            // Open in new tab
            window.open(internship.applyLink, '_blank');
            ToastManager.show(`Opening application for ${internship.title}`, 'success');
        } else {
            ToastManager.show('Application link not available', 'error');
        }
    },
    
    toggleBookmark(internshipId) {
        const internship = DataManager.getInternshipById(internshipId);
        if (!internship) return;
        
        const isBookmarked = DataManager.isBookmarked(internshipId);
        
        if (isBookmarked) {
            DataManager.removeBookmark(internshipId);
            ToastManager.show(`Removed ${internship.title} from bookmarks`, 'info');
        } else {
            DataManager.addBookmark(internshipId);
            ToastManager.show(`Bookmarked ${internship.title}`, 'success');
        }
        
        // Update bookmark count
        BookmarkManager.updateCount();
        
        // Re-render current view
        if (document.getElementById('recommendationsGrid').style.display !== 'none') {
            const currentInternships = DataManager.getAllInternships();
            RecommendationRenderer.render(currentInternships);
        } else {
            BookmarkManager.render();
        }
    }
};

// Bookmark Manager Module
const BookmarkManager = {
    render() {
        const bookmarks = DataManager.getBookmarkedInternships();
        const grid = document.getElementById('bookmarksGrid');
        grid.innerHTML = '';
        
        if (bookmarks.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔖</div>
                    <h3>No Bookmarked Internships</h3>
                    <p>Bookmark internships you're interested in to view them here later.</p>
                </div>
            `;
        } else {
            bookmarks.forEach(internship => {
                const card = RecommendationRenderer.createCard(internship);
                grid.appendChild(card);
            });
        }
        
        // Trigger fade-in animation
        grid.style.opacity = '0';
        grid.style.animation = 'fadeInUp 0.6s ease forwards';
    },
    
    updateCount() {
        const count = DataManager.getBookmarkedInternships().length;
        const countElement = document.getElementById('bookmarkCount');
        if (countElement) {
            countElement.textContent = count;
        }
    }
};

// Tab Manager Module
const TabManager = {
    showTab(tabName) {
        const recommendationsGrid = document.getElementById('recommendationsGrid');
        const bookmarksGrid = document.getElementById('bookmarksGrid');
        const tabButtons = document.querySelectorAll('.tab-button');
        
        // Remove active class from all tabs
        tabButtons.forEach(button => button.classList.remove('active'));
        
        if (tabName === 'recommendations') {
            recommendationsGrid.style.display = 'grid';
            bookmarksGrid.style.display = 'none';
            tabButtons[0].classList.add('active');
            
            // Re-render recommendations with current filters
            const internships = DataManager.getAllInternships();
            RecommendationRenderer.render(internships);
        } else if (tabName === 'bookmarks') {
            recommendationsGrid.style.display = 'none';
            bookmarksGrid.style.display = 'grid';
            tabButtons[1].classList.add('active');
            BookmarkManager.render();
        }
    }
};

// Create recommendation card (legacy function for compatibility)
function createRecommendationCard(internship) {
    return RecommendationRenderer.createCard(internship);
}

// Apply to internship
function applyToInternship(internshipId) {
    const internship = mockInternships.find(emp => emp.id === internshipId);
    if (internship) {
        alert(`Application submitted for ${internship.title} at ${internship.company}!\n\nThis is a demo. In a real application, this would redirect to the actual application portal.`);
    }
}

// Bookmark internship
function bookmarkInternship(internshipId) {
    const internship = mockInternships.find(emp => emp.id === internshipId);
    if (internship) {
        // Get existing bookmarks from localStorage
        let bookmarks = JSON.parse(localStorage.getItem('bookmarkedInternships') || '[]');
        
        // Add to bookmarks if not already bookmarked
        if (!bookmarks.includes(internshipId)) {
            bookmarks.push(internshipId);
            localStorage.setItem('bookmarkedInternships', JSON.stringify(bookmarks));
            alert(`Bookmarked ${internship.title} at ${internship.company}!`);
            loadBookmarks(); // Refresh bookmarks display
        } else {
            alert('This internship is already bookmarked!');
        }
    }
}

// Global functions for HTML onclick handlers
function showTab(tabName) {
    TabManager.showTab(tabName);
}

function clearFilters() {
    FilterManager.clear();
}

function applyToInternship(internshipId) {
    ActionHandler.applyToInternship(internshipId);
}

function bookmarkInternship(internshipId) {
    ActionHandler.toggleBookmark(internshipId);
}

// Legacy function for compatibility
function loadBookmarks() {
    BookmarkManager.render();
}

// Utility function to get education level text
function getEducationText(value) {
    const educationMap = {
        'high-school': 'High School (10th)',
        'intermediate': 'Intermediate (12th)',
        'diploma': 'Diploma',
        'bachelor': "Bachelor's Degree",
        'master': "Master's Degree",
        'phd': 'PhD'
    };
    return educationMap[value] || value;
}

// Utility function to get sector text
function getSectorText(value) {
    const sectorMap = {
        'technology': 'Technology',
        'finance': 'Finance',
        'healthcare': 'Healthcare',
        'education': 'Education',
        'government': 'Government',
        'nonprofit': 'Non-profit'
    };
    return sectorMap[value] || value;
}
