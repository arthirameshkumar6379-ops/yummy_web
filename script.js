
  const dots = document.querySelectorAll(".dot");
  let current = 0;

  function changeDot() {
    dots.forEach(dot => dot.classList.remove("active"));
    current = (current + 1) % dots.length;
    dots[current].classList.add("active");
  }

  setInterval(changeDot, 3000); // change dot every 3 seconds

    const tabs = document.querySelectorAll('.tab');
    const containers = document.querySelectorAll('.menu-container');
    const sectionTitle = document.querySelector('.secline p');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        containers.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
        sectionTitle.innerHTML = `<span style="color:red;">${tab.dataset.target}</span>`;
      });
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
 
    // Counter animation
    const counters = document.querySelectorAll('.count');
    const speed = 100; // lower = faster

    const animateCounters = () => {
      counters.forEach(counter => {
        const updateCount = () => {
          const target = +counter.getAttribute('data-target');
          const count = +counter.innerText;

          const inc = target / speed;

          if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 30);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
      });
    };

    // Animate when in view
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });

    observer.observe(document.querySelector('.numbers'));

