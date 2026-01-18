lucide.createIcons();
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
}

themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
});
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
});

const hoverables = document.querySelectorAll('.hoverable, a, button, input, textarea');
hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);
document.querySelectorAll('.reveal-element').forEach(el => {
    observer.observe(el);
});
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('glass-nav');
        navbar.classList.remove('py-4', 'md:py-6');
    } else {
        navbar.classList.remove('glass-nav');
        navbar.classList.add('py-4', 'md:py-6');
    }
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.bottom-nav-item');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.target === current) {
            item.classList.add('active');
        }
    });
});
function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    const toastTitle = toast.querySelector('h4');
    const toastIcon = toast.querySelector('.bg-green-500\\/20, .bg-red-500\\/20');

    toastMsg.innerText = message;
    
    if (isError) {
        toastTitle.innerText = "Error";
        if(toastIcon) {
            toastIcon.className = "bg-red-500/20 p-2 rounded-lg text-red-400";
            toastIcon.innerHTML = '<i class="fas fa-times"></i>';
        }
    } else {
        toastTitle.innerText = "Success";
        if(toastIcon) {
            toastIcon.className = "bg-green-500/20 p-2 rounded-lg text-green-400";
            toastIcon.innerHTML = '<i class="fas fa-check"></i>';
        }
    }
    
    toast.classList.remove('translate-x-80');
    setTimeout(() => {
        toast.classList.add('translate-x-80');
    }, 4000);
}
function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const message = form.querySelector('textarea[name="message"]').value;

    if (!name || !email || !message) {
        showToast("Please fill in all fields.", true);
        return;
    }

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    
    fetch("https://formspree.io/f/manrabbj", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })
    })
    .then(response => {
        if (response.ok) {
            showToast('Message sent successfully!');
            form.reset();
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                     showToast(data["errors"].map(error => error["message"]).join(", "), true);
                } else {
                    showToast("Oops! There was a problem submitting your form", true);
                }
            })
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showToast('Something went wrong. Please try again.', true);
    })
    .finally(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
    });
}