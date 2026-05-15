<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mark A. Carino | Portfolio</title>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=Dancing+Script:wght@700&display=swap" rel="stylesheet" />

  <!-- Main Stylesheet -->
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- ========== NAVIGATION ========== -->
  <nav class="navbar" id="navbar">
    <div class="nav-logo">Mark A. Carino</div>
    <ul class="nav-links">
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#interest">Interest</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <!-- Hamburger for mobile -->
    <button class="hamburger" id="hamburger" aria-label="Open menu">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <!-- ========== HERO / HOME ========== -->
  <section class="hero" id="home">
    <!-- Decorative label -->
    <span class="item-label">12 - ITEM - 01</span>

    <div class="hero-content">
      <!-- Signature-style name -->
      <p class="hero-signature">Mark Lawrence A. Carino </p>

      <!-- Big stacked title -->
      <h1 class="hero-title">
        <span class="title-desi">DESI</span>

        <div class="hero-photo-frame">
          <img src="images/home.png"
            alt="Mark A. Carino"
            class="hero-photo"
          />
          <div class="photo-placeholder">
          </div>
        </div>
        <span class="title-gner">GNER</span>
      </h1>

      <p class="hero-subtitle">
        Multimedia Arts student turning ideas into visuals<br />
        through art, film, and digital creativity.
      </p>
    </div>

    <!-- Scroll hint -->
    <div class="scroll-hint">scroll ↓</div>
  </section>

  <!-- ========== ABOUT ========== -->
  <section class="about" id="about">
    <div class="section-container">

      <div class="about-left">
        <h2 class="section-title">ABOUT ME <span class="star">★</span></h2>
        <p class="about-tagline">
          I believe great design goes beyond aesthetics — it communicates, inspires, and creates meaningful connections through media.
        </p>
        <p class="about-body">
          Hi, I'm <strong>Mark Lawrence Carino</strong>, an 18-year-old artist who enjoys painting and photography.
          I love using colors and capturing moments to express how I see the world, and I'm always exploring new ideas to grow my creativity.
        </p>
        <p class="about-body">
          Through my work, I aim to tell stories, evoke emotions, and highlight the beauty in everyday life. I'm passionate about
          experimenting with different styles, techniques, and perspectives — whether through vibrant paintings or meaningful photographs.
          I believe art is a powerful way to connect with others, and I'm constantly learning, improving, and pushing my creative boundaries.
        </p>
      </div>

      <div class="about-right">
       
        <div class="about-photo-frame">
          <img src="images/selfie.png"
            alt="About Mark"
            class="about-photo"
            onerror="this.style.display='none'; this.parentElement.querySelector('.photo-placeholder').style.display='flex';"
          />
          <div class="photo-placeholder">
          </div>
         
        </div>
      </div>

    </div>
  </section>

  <!-- ========== SKILLS ========== -->
  <section class="skills" id="skills">
    <div class="section-container">
      <h2 class="section-title">SKILLS</h2>

      <div class="skills-grid">

        <!-- Skill Item: Drawing -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">DRAWING</span>
            <span class="skill-percent">75%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="75"></div>
          </div>
        </div>

        <!-- Skill Item: Teamwork -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">TEAMWORK</span>
            <span class="skill-percent">80%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="25"></div>
          </div>
        </div>

        <!-- Skill Item: Painting -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">PAINTING</span>
            <span class="skill-percent">55%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="55"></div>
          </div>
        </div>

        <!-- Skill Item: Creativity -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">CREATIVITY</span>
            <span class="skill-percent">75%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="75"></div>
          </div>
        </div>

        <!-- Skill Item: Editing -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">EDITING</span>
            <span class="skill-percent">65%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="65"></div>
          </div>
        </div>

        <!-- Skill Item: Adaptability -->
        <div class="skill-item">
          <div class="skill-header">
            <span class="skill-name">ADAPTABILITY</span>
            <span class="skill-percent">75%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-fill" data-width="75"></div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ========== INTEREST ========== -->
  <section class="interest" id="interest">
    <div class="section-container">
      <h2 class="section-title">INTEREST</h2>

      <div class="interest-grid">

        <!-- Interest Card 1: Basketball -->
        <div class="interest-card">
          
          <div class="interest-photo-frame">
            <img src="images/basketball.jpg"
              alt="Basketball"
              class="interest-photo"
              onerror="this.style.display='none'; this.parentElement.querySelector('.photo-placeholder').style.display='flex';"
            />
            <div class="photo-placeholder">
              <span>🏀</span>
              <p>Basketball Photo</p>
            </div>
          </div>
          <p class="interest-label">Basketball</p>
        </div>

        <!-- Interest Card 2: Painting -->
        <div class="interest-card">
         
          <div class="interest-photo-frame">
            <img src="images/painting.jpg"
              alt="Painting"
              class="interest-photo"
              onerror="this.style.display='none'; this.parentElement.querySelector('.photo-placeholder').style.display='flex';"
            />
            <div class="photo-placeholder">
              <span>🎨</span>
              <p>Painting Photo</p>
            </div>
          </div>
          <p class="interest-label">Painting</p>
        </div>

        <!-- Interest Card 3: Drawing -->
        <div class="interest-card">
          <div class="interest-photo-frame">
            <img src="images/drawing (2).jpg"
              alt="Drawing"
              class="interest-photo"
              onerror="this.style.display='none'; this.parentElement.querySelector('.photo-placeholder').style.display='flex';"
            />
            <div class="photo-placeholder">
              <span>✏️</span>
              <p>Drawing Photo</p>
            </div>
          </div>
          <p class="interest-label">Drawing</p>
        </div>

        <!-- Interest Card 4: Gaming -->
        <div class="interest-card">
          
          <div class="interest-photo-frame">
            <img src="images/gaming copy.jpg"
              alt="Gaming"
              class="interest-photo"
              onerror="this.style.display='none'; this.parentElement.querySelector('.photo-placeholder').style.display='flex';"
            />
            <div class="photo-placeholder">
              <span>🎮</span>
              <p>Gaming Photo</p>
            </div>
          </div>
          <p class="interest-label">Gaming</p>
        </div>

      </div>
    </div>
  </section>

  <!-- ========== CONTACT ========== -->
  <section class="contact" id="contact">
    <div class="section-container">
      <h2 class="section-title">CONTACT</h2>

      <div class="contact-grid">

        <!-- Contact Form -->
        <div class="contact-form-wrap">
          <p class="contact-quote">
            "Feel free to reach out if you have any questions, collaborations, or projects in mind. I'd love to hear from you!"
          </p>

          <div class="form-group">
            <label for="name">Your Name</label>
            <input type="text" id="name" placeholder="Enter Your Name" />
          </div>

          <div class="form-group">
            <label for="email">Your Email</label>
            <input type="email" id="email" placeholder="Enter Your Email" />
          </div>

          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" rows="5" placeholder="Enter Your Message"></textarea>
          </div>

          <button class="send-btn" id="sendBtn">Send Message</button>
        </div>

        <!-- Contact Info -->
        <div class="contact-info">
          <div class="contact-info-item">
            <span class="contact-icon">📞</span>
            <span>09397248301</span>
          </div>
          <div class="contact-info-item">
            <span class="contact-icon">👤</span>
            <span>Mark Lawrence Carino</span>
          </div>
          <div class="contact-info-item">
            <span class="contact-icon">📸</span>
            <span>_m4rkymark</span>
          </div>
          <div class="contact-info-item">
            <span class="contact-icon">✉️</span>
            <span>carinomarklawrence9@gmail.com</span>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ========== FOOTER ========== -->
  <footer class="footer">
    <p>© 2026 Mark Lawrence Carino · Multimedia Arts Student</p>
  </footer>

  <!-- Main JavaScript -->
  <script src="script.js"></script>

</body>
</html>