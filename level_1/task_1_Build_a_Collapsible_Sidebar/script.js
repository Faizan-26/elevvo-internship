const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');
const mainContent = document.getElementById('mainContent');

let sidebarOpen = false;

// Create overlay for mobile
const overlay = document.createElement('div');
overlay.className = 'overlay';
document.body.appendChild(overlay);

// Toggle sidebar function
function toggleSidebar() {
    sidebarOpen = !sidebarOpen;

    if (sidebarOpen) {
        // Open sidebar
        sidebar.classList.add('open');
        toggleBtn.classList.add('moved');
        toggleBtn.innerHTML = '<i class="fas fa-times"></i>';

        // Add overlay for mobile
        if (window.innerWidth <= 768) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            // Shift main content on desktop
            mainContent.classList.add('shifted');
        }
    } else {
        // Close sidebar
        sidebar.classList.remove('open');
        toggleBtn.classList.remove('moved');
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mainContent.classList.remove('shifted');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Event listeners
toggleBtn.addEventListener('click', toggleSidebar);

// Close sidebar when clicking overlay (mobile)
overlay.addEventListener('click', () => {
    if (sidebarOpen) {
        toggleSidebar();
    }
});

// Close sidebar on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebarOpen) {
        toggleSidebar();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && sidebarOpen) {
        // On larger screens, remove overlay and enable content shift
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        mainContent.classList.add('shifted');
    } else if (window.innerWidth <= 768 && sidebarOpen) {
        // On smaller screens, add overlay and remove content shift
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        mainContent.classList.remove('shifted');
    }
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        link.style.background = 'rgba(255, 255, 255, 0.2)';
        setTimeout(() => {
            link.style.background = '';
        }, 200);

        if (window.innerWidth <= 768 && sidebarOpen) {
            setTimeout(() => {
                toggleSidebar();
            }, 150);
        }
        // NAVIGATION LOGIC CAN BE ADDED HERE 
    });
});

window.addEventListener('load', () => {

    sidebar.style.transform = 'translateX(-20px)';
    sidebar.style.opacity = '0';

    setTimeout(() => {
        sidebar.style.transition = 'all 0.5s ease';
        sidebar.style.transform = 'translateX(0)';
        sidebar.style.opacity = '1';
    }, 100);

    toggleBtn.style.transform = 'scale(0)';
    setTimeout(() => {
        toggleBtn.style.transition = 'all 0.25s ease';
        toggleBtn.style.transform = 'scale(1)';
    }, 250);
});

toggleBtn.addEventListener('mouseenter', () => {
    if (!sidebarOpen) {
        toggleBtn.style.transform = 'scale(1.1) rotate(-90deg)';
    }
});

toggleBtn.addEventListener('mouseleave', () => {
    if (!sidebarOpen) {
        toggleBtn.style.transform = 'scale(1) rotate(0deg)';
    }
});
