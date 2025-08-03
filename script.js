// DOM Elements
const todoForm = document.getElementById('todoForm');
const todoText = document.getElementById('todoText');
const todoPriority = document.getElementById('todoPriority');
const todoList = document.getElementById('todoList');
const filterButtons = document.querySelectorAll('input[name="filter"]');
const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
const alertModalTitle = document.getElementById('alertModalTitle');
const alertModalMessage = document.getElementById('alertModalMessage');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    animateElements();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Form submission for adding todos
    todoForm.addEventListener('submit', handleAddTodo);
    
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('change', handleFilterChange);
    });
    
    // Todo list event delegation
    if (todoList) {
        todoList.addEventListener('click', handleTodoActions);
        todoList.addEventListener('change', handleTodoComplete);
        todoList.addEventListener('keypress', handleEditKeypress);
        todoList.addEventListener('blur', handleEditBlur, true);
    }
    
    // Enter key support for todo input
    todoText.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            todoForm.dispatchEvent(new Event('submit'));
        }
    });
}

// Handle adding new todo
async function handleAddTodo(e) {
    e.preventDefault();
    
    const text = todoText.value.trim();
    const priority = todoPriority.value;
    
    // Validate input
    if (!text) {
        showAlert('Error', 'Please enter a todo item before adding!', 'danger');
        todoText.focus();
        return;
    }
    
    // Show loading state
    const submitBtn = todoForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Adding...';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text, priority })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAlert('Success', result.message, 'success');
            todoText.value = '';
            todoPriority.value = 'medium';
            
            // Reload the page to show updated todos
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        } else {
            showAlert('Error', result.message, 'danger');
        }
    } catch (error) {
        console.error('Error adding todo:', error);
        showAlert('Error', 'Failed to add todo. Please try again.', 'danger');
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Handle filter changes
function handleFilterChange(e) {
    const filter = e.target.value;
    const currentUrl = new URL(window.location);
    currentUrl.searchParams.set('filter', filter);
    window.location.href = currentUrl.toString();
}

// Handle todo actions (edit, delete)
async function handleTodoActions(e) {
    const target = e.target;
    const button = target.closest('button');
    
    if (!button) return;
    
    const todoId = button.dataset.id;
    
    if (button.classList.contains('edit-btn')) {
        handleEditTodo(todoId);
    } else if (button.classList.contains('delete-btn')) {
        await handleDeleteTodo(todoId);
    }
}

// Handle todo completion toggle
async function handleTodoComplete(e) {
    if (!e.target.classList.contains('todo-complete')) return;
    
    const todoId = e.target.dataset.id;
    const completed = e.target.checked;
    
    try {
        const response = await fetch(`/update/${todoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed })
        });
        
        const result = await response.json();
        
        if (result.success) {
            const todoItem = e.target.closest('.todo-item');
            if (completed) {
                todoItem.classList.add('completed');
            } else {
                todoItem.classList.remove('completed');
            }
            
            // Add animation
            todoItem.classList.add('slide-in');
            setTimeout(() => todoItem.classList.remove('slide-in'), 300);
        } else {
            // Revert checkbox state
            e.target.checked = !completed;
            showAlert('Error', result.message, 'danger');
        }
    } catch (error) {
        console.error('Error updating todo:', error);
        e.target.checked = !completed;
        showAlert('Error', 'Failed to update todo. Please try again.', 'danger');
    }
}

// Handle edit todo
function handleEditTodo(todoId) {
    const todoItem = document.querySelector(`.todo-item[data-id="${todoId}"]`);
    const todoTextSpan = todoItem.querySelector('.todo-text');
    const todoEditInput = todoItem.querySelector('.todo-edit-input');
    const editBtn = todoItem.querySelector('.edit-btn');
    
    if (todoEditInput.classList.contains('d-none')) {
        // Enter edit mode
        todoTextSpan.classList.add('d-none');
        todoEditInput.classList.remove('d-none');
        todoEditInput.focus();
        todoEditInput.select();
        
        editBtn.innerHTML = '<i class="fas fa-save"></i>';
        editBtn.classList.remove('btn-outline-primary');
        editBtn.classList.add('btn-success');
    } else {
        // Save edit
        saveEdit(todoId);
    }
}

// Save todo edit
async function saveEdit(todoId) {
    const todoItem = document.querySelector(`.todo-item[data-id="${todoId}"]`);
    const todoTextSpan = todoItem.querySelector('.todo-text');
    const todoEditInput = todoItem.querySelector('.todo-edit-input');
    const editBtn = todoItem.querySelector('.edit-btn');
    
    const newText = todoEditInput.value.trim();
    
    if (!newText) {
        showAlert('Error', 'Todo text cannot be empty!', 'danger');
        todoEditInput.focus();
        return;
    }
    
    // Show loading state
    editBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    editBtn.disabled = true;
    
    try {
        const response = await fetch(`/update/${todoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: newText })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Update UI
            todoTextSpan.textContent = newText;
            todoTextSpan.classList.remove('d-none');
            todoEditInput.classList.add('d-none');
            
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.classList.remove('btn-success');
            editBtn.classList.add('btn-outline-primary');
            
            // Add animation
            todoItem.classList.add('slide-in');
            setTimeout(() => todoItem.classList.remove('slide-in'), 300);
            
            showAlert('Success', result.message, 'success');
        } else {
            showAlert('Error', result.message, 'danger');
        }
    } catch (error) {
        console.error('Error updating todo:', error);
        showAlert('Error', 'Failed to update todo. Please try again.', 'danger');
    } finally {
        editBtn.disabled = false;
    }
}

// Handle edit keypress (Enter to save, Escape to cancel)
function handleEditKeypress(e) {
    if (!e.target.classList.contains('todo-edit-input')) return;
    
    const todoId = e.target.dataset.id;
    
    if (e.key === 'Enter') {
        e.preventDefault();
        saveEdit(todoId);
    } else if (e.key === 'Escape') {
        e.preventDefault();
        cancelEdit(todoId);
    }
}

// Handle edit blur (save on focus loss)
function handleEditBlur(e) {
    if (!e.target.classList.contains('todo-edit-input')) return;
    
    // Small delay to allow button clicks to register
    setTimeout(() => {
        if (!e.target.classList.contains('d-none')) {
            const todoId = e.target.dataset.id;
            saveEdit(todoId);
        }
    }, 100);
}

// Cancel edit
function cancelEdit(todoId) {
    const todoItem = document.querySelector(`.todo-item[data-id="${todoId}"]`);
    const todoTextSpan = todoItem.querySelector('.todo-text');
    const todoEditInput = todoItem.querySelector('.todo-edit-input');
    const editBtn = todoItem.querySelector('.edit-btn');
    
    // Reset to original text
    todoEditInput.value = todoTextSpan.textContent;
    
    // Exit edit mode
    todoTextSpan.classList.remove('d-none');
    todoEditInput.classList.add('d-none');
    
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.classList.remove('btn-success');
    editBtn.classList.add('btn-outline-primary');
}

// Handle delete todo
async function handleDeleteTodo(todoId) {
    // Show confirmation
    const confirmed = await showConfirmation(
        'Delete Todo',
        'Are you sure you want to delete this todo? This action cannot be undone.'
    );
    
    if (!confirmed) return;
    
    const deleteBtn = document.querySelector(`.delete-btn[data-id="${todoId}"]`);
    const originalText = deleteBtn.innerHTML;
    
    // Show loading state
    deleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    deleteBtn.disabled = true;
    
    try {
        const response = await fetch(`/delete/${todoId}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            const todoItem = document.querySelector(`.todo-item[data-id="${todoId}"]`);
            
            // Add fade out animation
            todoItem.style.transition = 'all 0.3s ease';
            todoItem.style.opacity = '0';
            todoItem.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                todoItem.remove();
                
                // Check if no todos left
                const remainingTodos = document.querySelectorAll('.todo-item');
                if (remainingTodos.length === 0) {
                    window.location.reload();
                }
            }, 300);
            
            showAlert('Success', result.message, 'success');
        } else {
            showAlert('Error', result.message, 'danger');
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
        showAlert('Error', 'Failed to delete todo. Please try again.', 'danger');
    } finally {
        deleteBtn.innerHTML = originalText;
        deleteBtn.disabled = false;
    }
}

// Show alert modal
function showAlert(title, message, type = 'info') {
    alertModalTitle.textContent = title;
    alertModalMessage.textContent = message;
    
    // Update modal styling based on type
    const modalContent = document.querySelector('#alertModal .modal-content');
    modalContent.className = 'modal-content';
    
    if (type === 'success') {
        modalContent.classList.add('border-success');
        alertModalTitle.className = 'modal-title text-success';
    } else if (type === 'danger') {
        modalContent.classList.add('border-danger');
        alertModalTitle.className = 'modal-title text-danger';
    } else if (type === 'warning') {
        modalContent.classList.add('border-warning');
        alertModalTitle.className = 'modal-title text-warning';
    } else {
        alertModalTitle.className = 'modal-title text-info';
    }
    
    alertModal.show();
}

// Show confirmation dialog
function showConfirmation(title, message) {
    return new Promise((resolve) => {
        // Create confirmation modal
        const confirmModal = document.createElement('div');
        confirmModal.className = 'modal fade';
        confirmModal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title text-warning">${title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-danger confirm-btn">Delete</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(confirmModal);
        
        const modal = new bootstrap.Modal(confirmModal);
        const confirmBtn = confirmModal.querySelector('.confirm-btn');
        
        confirmBtn.addEventListener('click', () => {
            modal.hide();
            resolve(true);
        });
        
        confirmModal.addEventListener('hidden.bs.modal', () => {
            document.body.removeChild(confirmModal);
            resolve(false);
        });
        
        modal.show();
    });
}

// Animate elements on page load
function animateElements() {
    const cards = document.querySelectorAll('.card');
    const todoItems = document.querySelectorAll('.todo-item');
    
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
    
    todoItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('slide-in');
        }, (index * 50) + 300);
    });
}

// Utility function to debounce rapid function calls
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Auto-save functionality for edit inputs
const debouncedSave = debounce((todoId) => {
    const todoEditInput = document.querySelector(`.todo-edit-input[data-id="${todoId}"]`);
    if (todoEditInput && !todoEditInput.classList.contains('d-none')) {
        saveEdit(todoId);
    }
}, 2000);

// Add auto-save on input change
document.addEventListener('input', (e) => {
    if (e.target.classList.contains('todo-edit-input')) {
        const todoId = e.target.dataset.id;
        debouncedSave(todoId);
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add todo quickly
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (todoText === document.activeElement) {
            todoForm.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape to clear todo input
    if (e.key === 'Escape' && todoText === document.activeElement) {
        todoText.value = '';
        todoText.blur();
    }
});

// Service Worker registration for offline support (optional enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker can be implemented later for offline functionality
        console.log('Todo List App loaded successfully!');
    });
}
