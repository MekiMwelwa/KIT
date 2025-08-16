document.addEventListener('DOMContentLoaded', function() {
    // Department Data
    const departments = [
        {
            name: "Mechanical Department",
            icon: "gears",
            description: "Resources for mechanical systems, thermodynamics, and machine design. Includes technical manuals and CAD resources."
        },
        {
            name: "Construction Department",
            icon: "hammer",
            description: "Materials on building technologies, construction management, and civil engineering. Blueprints and safety manuals available."
        },
        {
            name: "Business Department",
            icon: "briefcase",
            description: "Business administration, economics, and management resources. Case studies and market analyses."
        },
        {
            name: "Commercial Department",
            icon: "scale-balanced",
            description: "Commercial law, accounting, and financial studies. Trade publications and regulatory guides."
        },
        {
            name: "Engineering Department",
            icon: "microchip",
            description: "Comprehensive engineering resources covering electrical, chemical, and industrial disciplines."
        }
    ];

    // Display Departments
    const departmentGrid = document.getElementById('department-grid');
    
    departments.forEach(dept => {
        const card = document.createElement('div');
        card.className = 'department-card';
        card.innerHTML = `
            <i class="fas fa-${dept.icon}"></i>
            <h3>${dept.name}</h3>
            <p>${dept.description}</p>
        `;
        departmentGrid.appendChild(card);
    });

    // Search Toggle
    const searchBtn = document.getElementById('search-btn');
    const searchBar = document.getElementById('search-bar');
    
    searchBtn.addEventListener('click', function() {
        searchBar.style.display = searchBar.style.display === 'block' ? 'none' : 'block';
    });

    // Login Modal
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const closeModal = document.querySelector('.close');
    
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'flex';
    });

    closeModal.addEventListener('click', function() {
        loginModal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });

    // Simple Login Form
    const loginForm = document.getElementById('login-form');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Basic validation
        if (username && password) {
            alert('Login successful! (Demo only - no actual authentication)');
            loginModal.style.display = 'none';
            loginForm.reset();
        } else {
            alert('Please enter both username and password');
        }
    });
});