// DOM Elements
const modal = document.getElementById('taskModal');
const addTaskBtn = document.getElementById('addTaskBtn');
const addTaskBtnTasks = document.getElementById('addTaskBtnTasks');
const closeBtn = document.querySelector('.close');
const cancelBtn = document.getElementById('cancelBtn');
const taskForm = document.getElementById('taskForm');
const employeesDropdown = document.getElementById('employeesDropdown');
const employeesList = document.getElementById('employeesList');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Modal functionality
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', openModal);
    }
    
    if (addTaskBtnTasks) {
        addTaskBtnTasks.addEventListener('click', openModal);
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }
    
    // Employees dropdown toggle
    if (employeesDropdown) {
        employeesDropdown.addEventListener('click', toggleEmployeesDropdown);
    }
    
    // Form submission
    if (taskForm) {
        taskForm.addEventListener('submit', handleTaskSubmit);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function toggleEmployeesDropdown() {
    employeesList.classList.toggle('open');
    const icon = employeesDropdown.querySelector('.fa-chevron-down');
    if (icon.classList.contains('fa-chevron-down')) {
        icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
    } else {
        icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
    }
}

function openModal() {
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    if (taskForm) {
        taskForm.reset();
    }
}

function handleTaskSubmit(e) {
    e.preventDefault();
    alert('Task added successfully! (This would connect to your API in a real application)');
    closeModal();
}