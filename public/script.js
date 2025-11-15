// Determine which university page we're on
function getCurrentUniversity() {
    const path = window.location.pathname;
    if (path.includes('university1')) {
        return 'university1';
    } else if (path.includes('university2')) {
        return 'university2';
    }
    // For single page, check which section is active or use parameter
    return 'university1'; // default
}

// Load courses from API
async function loadCourses(university, gridId = 'coursesGrid', selectId = 'course') {
    try {
        const response = await fetch(`/api/${university}/courses`);
        const data = await response.json();
        
        const coursesGrid = document.getElementById(gridId);
        const courseSelect = document.getElementById(selectId);
        
        if (coursesGrid) {
            coursesGrid.innerHTML = '';
            data.courses.forEach(course => {
                const courseCard = document.createElement('div');
                courseCard.className = 'course-card';
                courseCard.innerHTML = `
                    <h3>${course.name}</h3>
                    <div class="duration">Duration: ${course.duration}</div>
                    <div class="seats">Available Seats: ${course.seats}</div>
                `;
                coursesGrid.appendChild(courseCard);
            });
        }
        
        if (courseSelect) {
            // Clear existing options except the first one
            courseSelect.innerHTML = '<option value="">Select Course</option>';
            data.courses.forEach(course => {
                const option = document.createElement('option');
                option.value = course.name;
                option.textContent = course.name;
                courseSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading courses:', error);
    }
}

// Load fees from API
async function loadFees(university) {
    try {
        const response = await fetch(`/api/${university}/fees`);
        const data = await response.json();
        
        // Store fees data globally for modal (indexed by university)
        if (!window.feesData) {
            window.feesData = {};
        }
        window.feesData[university] = data;
    } catch (error) {
        console.error('Error loading fees:', error);
    }
}

// Open fees modal
function openFeesModal(university = null) {
    const modal = document.getElementById('feesModal');
    const feesContent = document.getElementById('feesContent');
    const uni = university || getCurrentUniversity();
    
    // Store which university's fees to show
    window.currentFeesUniversity = uni;
    
    // Load fees if not already loaded
    if (!window.feesData || !window.feesData[uni]) {
        loadFees(uni).then(() => {
            if (window.feesData && window.feesData[uni]) {
                displayFees(window.feesData[uni], feesContent);
                modal.classList.add('active');
            }
        });
    } else {
        displayFees(window.feesData[uni], feesContent);
        modal.classList.add('active');
    }
}

// Display fees in modal
function displayFees(data, container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    // Calculate fee range
    let minFee = Infinity;
    let maxFee = 0;
    
    Object.values(data.fees).forEach(category => {
        category.courses.forEach(course => {
            if (course.annualFee < minFee) minFee = course.annualFee;
            if (course.annualFee > maxFee) maxFee = course.annualFee;
        });
    });
    
    // Display fee range
    const rangeDiv = document.createElement('div');
    rangeDiv.style.cssText = 'text-align: center; padding: 1rem; background: #f0f9ff; border-radius: 8px; margin-bottom: 2rem;';
    rangeDiv.innerHTML = `
        <h3 style="color: var(--primary-color); margin-bottom: 0.5rem;">Fee Range</h3>
        <p style="font-size: 1.25rem; font-weight: 600; color: var(--text-dark);">
            ₹${formatNumber(minFee)} - ₹${formatNumber(maxFee)} per year
        </p>
    `;
    container.appendChild(rangeDiv);
    
    // Display fees by category
    Object.values(data.fees).forEach(category => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'fee-category';
        
        const categoryTitle = document.createElement('h3');
        categoryTitle.textContent = category.category;
        categoryDiv.appendChild(categoryTitle);
        
        category.courses.forEach(course => {
            const feeItem = document.createElement('div');
            feeItem.className = 'fee-item';
            
            const courseName = document.createElement('h4');
            courseName.textContent = course.name;
            feeItem.appendChild(courseName);
            
            const annualFee = document.createElement('div');
            annualFee.className = 'fee-amount';
            annualFee.textContent = `₹${formatNumber(course.annualFee)} per year`;
            feeItem.appendChild(annualFee);
            
            const totalFee = document.createElement('p');
            totalFee.style.cssText = 'color: var(--text-light); margin: 0.5rem 0;';
            totalFee.textContent = `Total: ₹${formatNumber(course.totalFee)} (${course.totalFee / course.annualFee} years)`;
            feeItem.appendChild(totalFee);
            
            // Fee breakdown
            if (course.breakdown) {
                const breakdown = document.createElement('div');
                breakdown.className = 'fee-breakdown';
                
                Object.entries(course.breakdown).forEach(([key, value]) => {
                    const breakdownItem = document.createElement('div');
                    breakdownItem.className = 'fee-breakdown-item';
                    
                    const label = document.createElement('span');
                    label.textContent = key.charAt(0).toUpperCase() + key.slice(1) + ':';
                    breakdownItem.appendChild(label);
                    
                    const amount = document.createElement('span');
                    amount.textContent = `₹${formatNumber(value)}`;
                    amount.style.fontWeight = '600';
                    breakdownItem.appendChild(amount);
                    
                    breakdown.appendChild(breakdownItem);
                });
                
                feeItem.appendChild(breakdown);
            }
            
            categoryDiv.appendChild(feeItem);
        });
        
        container.appendChild(categoryDiv);
    });
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Close fees modal
function closeFeesModal() {
    const modal = document.getElementById('feesModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('feesModal');
    if (event.target === modal) {
        closeFeesModal();
    }
});

// Download brochure
function downloadBrochure(university = null) {
    // Create a simple PDF download simulation
    const uni = university || getCurrentUniversity();
    const universityName = uni === 'university1' ? 'TechVista University' : 'Global Excellence University';
    
    // In a real scenario, this would download an actual PDF
    alert(`Downloading brochure for ${universityName}...\n\nIn production, this would download the actual PDF file.`);
    
    // You can replace this with actual PDF download logic
    // window.open('/brochures/' + uni + '.pdf', '_blank');
}

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const formGroups = form.querySelectorAll('.form-group');
    let isValid = true;
    
    formGroups.forEach(group => {
        const input = group.querySelector('input, select');
        const error = group.querySelector('.error');
        
        if (input) {
            // Remove previous error state
            group.classList.remove('error');
            
            // Check required fields
            if (input.hasAttribute('required') && !input.value.trim()) {
                group.classList.add('error');
                isValid = false;
            }
            
            // Validate email
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    group.classList.add('error');
                    isValid = false;
                }
            }
            
            // Validate phone (10 digits)
            if (input.type === 'tel' && input.value) {
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneRegex.test(input.value)) {
                    group.classList.add('error');
                    isValid = false;
                }
            }
            
            // Validate checkbox
            if (input.type === 'checkbox' && input.hasAttribute('required') && !input.checked) {
                group.classList.add('error');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Submit form
async function submitForm(event, university, messageId) {
    event.preventDefault();
    
    const formId = event.target.id;
    const messageDiv = document.getElementById(messageId);
    const submitBtn = event.target.querySelector('button[type="submit"]');
    
    // Clear previous messages
    messageDiv.className = 'message';
    messageDiv.textContent = '';
    
    // Validate form
    if (!validateForm(formId)) {
        messageDiv.className = 'message error';
        messageDiv.textContent = 'Please fill all required fields correctly.';
        return;
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    
    // Get form data based on form ID
    const form = event.target;
    const formData = {
        fullName: form.querySelector('[name="fullName"]').value,
        email: form.querySelector('[name="email"]').value,
        phone: form.querySelector('[name="phone"]').value,
        state: form.querySelector('[name="state"]').value,
        course: form.querySelector('[name="course"]').value,
        intakeYear: form.querySelector('[name="intakeYear"]').value,
        consent: form.querySelector('[name="consent"]').checked,
        university: university || getCurrentUniversity(),
        timestamp: new Date().toISOString()
    };
    
    try {
        const response = await fetch('/api/submit-lead', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Show success message
            messageDiv.className = 'message success';
            messageDiv.textContent = result.message || 'Form submitted successfully! We will contact you soon.';
            
            // Reset form
            form.reset();
            
            // Scroll to message
            messageDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            throw new Error(result.message || 'Submission failed');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        messageDiv.className = 'message error';
        messageDiv.textContent = 'An error occurred. Please try again later.';
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Application';
    }
}

// Real-time phone validation
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputs = document.querySelectorAll('input[type="tel"][name="phone"]');
    phoneInputs.forEach(phoneInput => {
        phoneInput.addEventListener('input', function(e) {
            // Only allow numbers
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    });
});

