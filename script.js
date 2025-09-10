let currentIndex = 0;
const events = document.querySelectorAll('.timeline-event');
const totalEvents = events.length;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');


function updateTimeline() {
   
    events.forEach((event, index) => {
        event.classList.remove('active');
    });

   
    events[currentIndex].classList.add('active');

    
    const bgColor = events[currentIndex].getAttribute('data-bg-color');
    document.body.style.backgroundColor = bgColor;

    
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalEvents - 1;
}


nextBtn.addEventListener('click', () => {
    if (currentIndex < totalEvents - 1) {
        currentIndex++;
        updateTimeline();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateTimeline();
    }
});

updateTimeline();
