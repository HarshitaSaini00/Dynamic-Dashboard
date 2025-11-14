// ============================================
// State Management
// ============================================
const state = {
    users: [],
    filteredUsers: [],
    currentPage: 1,
    itemsPerPage: 5,
    sortOrder: 'asc',
    tasks: [],
    filteredTasks: [],
    currentSection: 'dashboard',
    theme: localStorage.getItem('theme') || 'light'
};

// ============================================
// Toast Notification System
// ============================================
function showToast(message, type = 'info', title = null) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
        error: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
        info: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></svg>`,
        warning: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
    };

    const titles = {
        success: title || 'Success',
        error: title || 'Error',
        info: title || 'Info',
        warning: title || 'Warning'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || icons.info}</div>
        <div class="toast-content">
            <div class="toast-title">${titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;

    toastContainer.appendChild(toast);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

// ============================================
// Modal System
// ============================================
function openModal() {
    const modal = document.getElementById('taskModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('taskModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        resetTaskForm();
    }
}

function resetTaskForm() {
    const form = document.getElementById('taskForm');
    if (form) {
        form.reset();
        // Clear all error messages
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
        // Remove error classes
        document.querySelectorAll('.input-field.error').forEach(el => {
            el.classList.remove('error');
        });
        document.getElementById('modalTitle').textContent = 'Add New Task';
        form.dataset.taskId = '';
    }
}

// ============================================
// Theme Management
// ============================================
function initTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const svg = themeToggle.querySelector('svg');
    if (state.theme === 'dark') {
        svg.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    } else {
        svg.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
    }
}

// ============================================
// Sidebar Management
// ============================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
    }
}

function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (sidebar && isCollapsed) {
        sidebar.classList.add('collapsed');
    }
}

function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// ============================================
// Section Navigation
// ============================================
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        state.currentSection = sectionId;
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });

    // Close mobile sidebar on navigation
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth <= 1024 && sidebar) {
        sidebar.classList.remove('active');
    }
}

// ============================================
// API Integration - Users
// ============================================
async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Failed to fetch users');
        
        state.users = await response.json();
        state.filteredUsers = [...state.users];
        state.currentPage = 1;
        
        renderUsers();
        updateDashboardStats();
        showToast('Users loaded successfully', 'success');
    } catch (error) {
        console.error('Error fetching users:', error);
        showToast('Failed to load users. Please try again.', 'error');
        document.getElementById('usersTableBody').innerHTML = 
            '<tr><td colspan="6" class="loading">Error loading users. Please refresh the page.</td></tr>';
    }
}

function filterUsers(searchTerm) {
    if (!searchTerm.trim()) {
        state.filteredUsers = [...state.users];
    } else {
        const term = searchTerm.toLowerCase();
        state.filteredUsers = state.users.filter(user => 
            user.name.toLowerCase().includes(term) ||
            user.email.toLowerCase().includes(term) ||
            user.username.toLowerCase().includes(term) ||
            user.phone.includes(term) ||
            user.website.toLowerCase().includes(term)
        );
    }
    state.currentPage = 1;
    renderUsers();
}

function sortUsers() {
    state.sortOrder = state.sortOrder === 'asc' ? 'desc' : 'asc';
    state.filteredUsers.sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return state.sortOrder === 'asc' ? comparison : -comparison;
    });
    renderUsers();
    updateSortButton();
}

function updateSortButton() {
    const sortBtn = document.getElementById('sortUsers');
    if (sortBtn) {
        sortBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M7 12h10M10 18h4"></path>
            </svg>
            Sort ${state.sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
        `;
    }
}

function renderUsers() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    const start = (state.currentPage - 1) * state.itemsPerPage;
    const end = start + state.itemsPerPage;
    const pageUsers = state.filteredUsers.slice(start, end);

    if (pageUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="loading">No users found</td></tr>';
        updatePagination();
        return;
    }

    tbody.innerHTML = pageUsers.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.website}</td>
        </tr>
    `).join('');

    updatePagination();
}

function updatePagination() {
    const totalPages = Math.ceil(state.filteredUsers.length / state.itemsPerPage);
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    if (pageInfo) {
        pageInfo.textContent = `Page ${state.currentPage} of ${totalPages || 1}`;
    }

    if (prevBtn) {
        prevBtn.disabled = state.currentPage === 1;
    }

    if (nextBtn) {
        nextBtn.disabled = state.currentPage >= totalPages || totalPages === 0;
    }
}

function nextPage() {
    const totalPages = Math.ceil(state.filteredUsers.length / state.itemsPerPage);
    if (state.currentPage < totalPages) {
        state.currentPage++;
        renderUsers();
    }
}

function previousPage() {
    if (state.currentPage > 1) {
        state.currentPage--;
        renderUsers();
    }
}

// ============================================
// Task Management
// ============================================
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        state.tasks = JSON.parse(saved);
    } else {
        state.tasks = [];
    }
    state.filteredTasks = [...state.tasks];
    renderTasks();
    updateDashboardStats();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
    state.filteredTasks = [...state.tasks];
    renderTasks();
    updateDashboardStats();
}

function addTask(taskData) {
    const newTask = {
        id: Date.now().toString(),
        ...taskData,
        createdAt: new Date().toISOString()
    };
    state.tasks.push(newTask);
    saveTasks();
    showToast('Task added successfully', 'success');
}

function updateTask(taskId, taskData) {
    const index = state.tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        state.tasks[index] = {
            ...state.tasks[index],
            ...taskData
        };
        saveTasks();
        showToast('Task updated successfully', 'success');
        return true;
    }
    return false;
}

function deleteTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    state.tasks = state.tasks.filter(t => t.id !== taskId);
    saveTasks();
    showToast(`Task "${task?.title || 'Unknown'}" deleted`, 'info');
}

function filterTasks() {
    const priorityFilter = document.getElementById('filterPriority')?.value || 'all';
    const statusFilter = document.getElementById('filterStatus')?.value || 'all';
    const upcomingFilter = document.getElementById('filterUpcoming')?.checked || false;

    state.filteredTasks = state.tasks.filter(task => {
        const priorityMatch = priorityFilter === 'all' || task.priority === priorityFilter;
        const statusMatch = statusFilter === 'all' || task.status === statusFilter;
        
        let upcomingMatch = true;
        if (upcomingFilter) {
            const deadline = new Date(task.deadline);
            const now = new Date();
            const daysDiff = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
            upcomingMatch = daysDiff <= 7 && daysDiff >= 0;
        }

        return priorityMatch && statusMatch && upcomingMatch;
    });

    renderTasks();
}

function renderTasks() {
    const container = document.getElementById('tasksContainer');
    if (!container) return;

    if (state.filteredTasks.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin: 0 auto 1rem; opacity: 0.5;">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                </svg>
                <p>No tasks found. Add a new task to get started!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = state.filteredTasks.map(task => {
        const deadline = new Date(task.deadline);
        const now = new Date();
        const daysDiff = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
        const isOverdue = daysDiff < 0;
        const isUpcoming = daysDiff <= 7 && daysDiff >= 0;

        return `
            <div class="task-card">
                <div class="task-card-header">
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                </div>
                <p class="task-description">${escapeHtml(task.description || 'No description')}</p>
                <div class="task-meta">
                    <span class="task-badge priority-${task.priority}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                    <span class="task-badge status-${task.status}">${task.status.charAt(0).toUpperCase() + task.status.slice(1).replace('-', ' ')}</span>
                </div>
                <div class="task-deadline" style="color: ${isOverdue ? 'var(--danger)' : isUpcoming ? 'var(--warning)' : 'var(--text-muted)'}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    ${formatDeadline(task.deadline)} ${isOverdue ? '(Overdue)' : isUpcoming ? '(Upcoming)' : ''}
                </div>
                <div class="task-actions">
                    <button class="btn-edit" onclick="editTask('${task.id}')">Edit</button>
                    <button class="btn-delete" onclick="deleteTaskConfirm('${task.id}')">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function formatDeadline(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function editTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    document.getElementById('modalTitle').textContent = 'Edit Task';
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskStatus').value = task.status;
    
    // Format datetime-local value
    const deadline = new Date(task.deadline);
    const formattedDate = deadline.toISOString().slice(0, 16);
    document.getElementById('taskDeadline').value = formattedDate;

    document.getElementById('taskForm').dataset.taskId = taskId;
    openModal();
}

function deleteTaskConfirm(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (confirm(`Are you sure you want to delete "${task?.title || 'this task'}"?`)) {
        deleteTask(taskId);
    }
}

// ============================================
// Form Validation
// ============================================
function validateTaskForm() {
    let isValid = true;
    const title = document.getElementById('taskTitle').value.trim();
    const priority = document.getElementById('taskPriority').value;
    const status = document.getElementById('taskStatus').value;
    const deadline = document.getElementById('taskDeadline').value;

    // Validate title
    const titleError = document.getElementById('titleError');
    const titleField = document.getElementById('taskTitle');
    if (!title) {
        titleError.textContent = 'Title is required';
        titleField.classList.add('error');
        isValid = false;
    } else if (title.length < 3) {
        titleError.textContent = 'Title must be at least 3 characters';
        titleField.classList.add('error');
        isValid = false;
    } else {
        titleError.textContent = '';
        titleField.classList.remove('error');
    }

    // Validate priority
    const priorityError = document.getElementById('priorityError');
    const priorityField = document.getElementById('taskPriority');
    if (!priority) {
        priorityError.textContent = 'Priority is required';
        priorityField.classList.add('error');
        isValid = false;
    } else {
        priorityError.textContent = '';
        priorityField.classList.remove('error');
    }

    // Validate status
    const statusError = document.getElementById('statusError');
    const statusField = document.getElementById('taskStatus');
    if (!status) {
        statusError.textContent = 'Status is required';
        statusField.classList.add('error');
        isValid = false;
    } else {
        statusError.textContent = '';
        statusField.classList.remove('error');
    }

    // Validate deadline
    const deadlineError = document.getElementById('deadlineError');
    const deadlineField = document.getElementById('taskDeadline');
    if (!deadline) {
        deadlineError.textContent = 'Deadline is required';
        deadlineField.classList.add('error');
        isValid = false;
    } else {
        const deadlineDate = new Date(deadline);
        const now = new Date();
        if (deadlineDate < now && document.getElementById('taskForm').dataset.taskId === '') {
            deadlineError.textContent = 'Deadline cannot be in the past';
            deadlineField.classList.add('error');
            isValid = false;
        } else {
            deadlineError.textContent = '';
            deadlineField.classList.remove('error');
        }
    }

    return isValid;
}

// ============================================
// Dashboard Stats
// ============================================
function updateDashboardStats() {
    // Animate stat values
    animateValue('statUsers', 0, state.users.length, 1000);
    animateValue('statTasks', 0, state.tasks.length, 1000);
    const activeTasks = state.tasks.filter(t => t.status === 'in-progress').length;
    animateValue('statActive', 0, activeTasks, 1000);
}

function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;

    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ============================================
// Event Listeners
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize
    initTheme();
    initSidebar();
    loadTasks();
    fetchUsers();

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    const mobileSidebarToggle = document.getElementById('mobileSidebarToggle');
    if (mobileSidebarToggle) {
        mobileSidebarToggle.addEventListener('click', toggleMobileSidebar);
    }

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            if (section) {
                showSection(section);
            }
        });
    });

    // Profile dropdown
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
        });
    }

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    const settingsThemeToggle = document.getElementById('settingsThemeToggle');
    if (settingsThemeToggle) {
        settingsThemeToggle.addEventListener('click', toggleTheme);
    }

    // Modal
    const addTaskBtn = document.getElementById('addTaskBtn');
    if (addTaskBtn) {
        addTaskBtn.addEventListener('click', () => {
            resetTaskForm();
            openModal();
        });
    }

    const closeModalBtn = document.getElementById('closeModal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    const cancelTaskBtn = document.getElementById('cancelTask');
    if (cancelTaskBtn) {
        cancelTaskBtn.addEventListener('click', closeModal);
    }

    const modal = document.getElementById('taskModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Task form
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!validateTaskForm()) {
                showToast('Please fix the form errors', 'error');
                return;
            }

            const taskData = {
                title: document.getElementById('taskTitle').value.trim(),
                description: document.getElementById('taskDescription').value.trim(),
                priority: document.getElementById('taskPriority').value,
                status: document.getElementById('taskStatus').value,
                deadline: document.getElementById('taskDeadline').value
            };

            const taskId = taskForm.dataset.taskId;
            if (taskId) {
                updateTask(taskId, taskData);
            } else {
                addTask(taskData);
            }

            closeModal();
        });

        // Real-time validation
        taskForm.addEventListener('input', (e) => {
            if (e.target.id === 'taskTitle') {
                const titleError = document.getElementById('titleError');
                const titleField = document.getElementById('taskTitle');
                if (titleField.value.trim().length > 0 && titleField.value.trim().length < 3) {
                    titleError.textContent = 'Title must be at least 3 characters';
                    titleField.classList.add('error');
                } else if (titleField.value.trim().length >= 3) {
                    titleError.textContent = '';
                    titleField.classList.remove('error');
                }
            }
        });
    }

    // Task filters
    const filterPriority = document.getElementById('filterPriority');
    const filterStatus = document.getElementById('filterStatus');
    const filterUpcoming = document.getElementById('filterUpcoming');

    if (filterPriority) {
        filterPriority.addEventListener('change', filterTasks);
    }
    if (filterStatus) {
        filterStatus.addEventListener('change', filterTasks);
    }
    if (filterUpcoming) {
        filterUpcoming.addEventListener('change', filterTasks);
    }

    // Users search and sort
    const usersSearch = document.getElementById('usersSearch');
    if (usersSearch) {
        usersSearch.addEventListener('input', (e) => {
            filterUsers(e.target.value);
        });
    }

    const sortUsersBtn = document.getElementById('sortUsers');
    if (sortUsersBtn) {
        sortUsersBtn.addEventListener('click', sortUsers);
    }

    // Pagination
    const nextPageBtn = document.getElementById('nextPage');
    const prevPageBtn = document.getElementById('prevPage');

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', nextPage);
    }
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', previousPage);
    }

    // Global search (for future use)
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('input', (e) => {
            // This could be expanded to search across all sections
            const searchTerm = e.target.value.toLowerCase();
            if (state.currentSection === 'users' && usersSearch) {
                usersSearch.value = searchTerm;
                filterUsers(searchTerm);
            }
        });
    }

    // Clear storage button
    const clearStorageBtn = document.getElementById('clearStorage');
    if (clearStorageBtn) {
        clearStorageBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
                localStorage.removeItem('tasks');
                state.tasks = [];
                state.filteredTasks = [];
                renderTasks();
                updateDashboardStats();
                showToast('All data cleared', 'info');
            }
        });
    }
});

// Make functions globally available for inline handlers
window.editTask = editTask;
window.deleteTaskConfirm = deleteTaskConfirm;

