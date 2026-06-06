// Typing Effect

const text = "Passionate Web Developer";
let index = 0;

function typeEffect() {

    if (index < text.length) {

        document.getElementById("typing-text").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

// Contact form submission (fetch to endpoint if provided, otherwise mailto fallback)
const contactForm = document.getElementById('contactForm');
if(contactForm){
    contactForm.addEventListener('submit', async function(e){
        e.preventDefault();
        const statusEl = document.getElementById('formStatus');
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        statusEl.textContent = '';

        // Honeypot
        if(contactForm.querySelector('input[name="website"]').value){
            statusEl.textContent = 'Spam detected.';
            return;
        }

        const formData = new FormData(contactForm);
        const endpoint = contactForm.dataset.endpoint || '';
        try{
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            if(endpoint){
                // POST as FormData
                const res = await fetch(endpoint, {method:'POST', body: formData});
                if(res.ok){
                    statusEl.textContent = 'Message sent — thank you!';
                    contactForm.reset();
                } else {
                    statusEl.textContent = 'Send failed. Try again later.';
                }
            } else {

        // Animate skill progress bars when the skills section scrolls into view
        document.addEventListener('DOMContentLoaded', ()=>{
            const fills = document.querySelectorAll('.progress-fill');
            if(!fills || fills.length === 0) return;

            const io = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting){
                        fills.forEach(f => {
                            const level = f.dataset.level || '0';
                            f.style.width = level + '%';
                            f.setAttribute('data-animated','true');
                            // update aria on parent
                            const parent = f.closest('.progress');
                            if(parent) parent.setAttribute('aria-valuenow', level);
                        });
                        obs.disconnect();
                    }
                });
            },{threshold:0.25});

            const skillsSection = document.getElementById('skills');
            if(skillsSection) io.observe(skillsSection);
        });
                // mailto fallback
                const name = encodeURIComponent(formData.get('name')||'');
                const email = encodeURIComponent(formData.get('email')||'');
                const subject = encodeURIComponent(formData.get('subject')||'Website contact');
                const msg = encodeURIComponent(formData.get('message')||'');
                const body = encodeURIComponent(`From: ${name} (${email})\n\n${decodeURIComponent(msg)}`);
                window.location.href = `mailto:${'jayswitagurde@gmail.com'}?subject=${subject}&body=${body}`;
                statusEl.textContent = 'Opening email client...';
            }

        }catch(err){
            console.error(err);
            statusEl.textContent = 'An error occurred. Please try again later.';
        }finally{
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }
    });
}

window.onload = function () {

    const typingElement =
    document.getElementById("typing-text");

    if (typingElement) {

        typingElement.innerHTML = "";

        typeEffect();
    }

    loadTasks();
};

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if(navToggle && navLinks){
    navToggle.addEventListener('click', ()=>{
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a=>{
        a.addEventListener('click', ()=>{
            if(navLinks.classList.contains('open')) navLinks.classList.remove('open');
        });
    });
}

// Back to top visibility and year
const backToTop = document.getElementById('backToTop');
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();
window.addEventListener('scroll', ()=>{
    if(window.scrollY > 400){
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});
if(backToTop){
    backToTop.addEventListener('click', ()=>{
        window.scrollTo({top:0,behavior:'smooth'});
    });
}


// Smooth Scrolling

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            document
            .querySelector(
                this.getAttribute("href")
            )
            .scrollIntoView({
                behavior:"smooth"
            });

        }
    );

});


// Registration Form

const regForm = document.getElementById("regForm");

if(regForm){

    regForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Registration Successful!");

        regForm.reset();

    });

}


// Calculator

function calculate(){

    let num1 =
    Number(document.getElementById("num1").value);

    let num2 =
    Number(document.getElementById("num2").value);

    document.getElementById("result").innerHTML =
    "Result = " + (num1 + num2);

}


// To-Do List with Local Storage

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let task = taskInput.value.trim();

    if(task === ""){
        return;
    }

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    displayTask(task);

    taskInput.value = "";
}


function displayTask(task){

    let li =
    document.createElement("li");

    li.innerHTML =
    `${task}
    <button onclick="deleteTask(this)">
    ❌
    </button>`;

    document
    .getElementById("taskList")
    .appendChild(li);

}


function deleteTask(button){

    let li = button.parentElement;

    let taskText =
    li.firstChild.textContent.trim();

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks =
    tasks.filter(task => task !== taskText);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    li.remove();

}


function loadTasks(){

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        displayTask(task);

    });

}