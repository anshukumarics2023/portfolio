// Import Lucide icons library
import lucide from "lucide"

// Initialize Lucide icons
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons()

  // Mobile menu functionality
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")
  const mobileMenu = document.getElementById("mobileMenu")
  let isMenuOpen = false

  mobileMenuBtn.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen

    if (isMenuOpen) {
      mobileMenu.style.display = "block"
      mobileMenuBtn.classList.add("active")
    } else {
      mobileMenu.style.display = "none"
      mobileMenuBtn.classList.remove("active")
    }
  })

  // Close mobile menu when clicking on a link
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.style.display = "none"
      mobileMenuBtn.classList.remove("active")
      isMenuOpen = false
    })
  })

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]')
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight
        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Animate progress bars when they come into view
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  }

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressFills = entry.target.querySelectorAll(".progress-fill")
        progressFills.forEach((fill) => {
          const progress = fill.getAttribute("data-progress")
          setTimeout(() => {
            fill.style.width = progress + "%"
          }, 200)
        })
      }
    })
  }, observerOptions)

  // Observe skills and projects sections
  const skillsSection = document.querySelector(".skills")
  const currentProjectsSection = document.querySelector(".current-projects")

  if (skillsSection) {
    progressObserver.observe(skillsSection)
  }

  if (currentProjectsSection) {
    progressObserver.observe(currentProjectsSection)
  }

  // Header scroll effect
  let lastScrollTop = 0
  const header = document.querySelector(".header")

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = "translateY(-100%)"
    } else {
      // Scrolling up
      header.style.transform = "translateY(0)"
    }

    lastScrollTop = scrollTop
  })

  // Add active state to navigation links based on scroll position
  const sections = document.querySelectorAll("section[id]")
  const navigationLinks = document.querySelectorAll(".nav-link, .mobile-nav-link")

  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY + 100

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const sectionId = section.getAttribute("id")

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navigationLinks.forEach((link) => {
          link.classList.remove("active")
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active")
          }
        })
      }
    })
  })

  // Add click handlers for buttons
  const downloadResumeBtn = document.querySelector(".hero-buttons .btn-primary")
  const getInTouchBtn = document.querySelector(".contact-buttons .btn-primary")

  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", () => {
      // Add your resume download logic here
      console.log("Download resume clicked")
      alert("Resume download functionality would be implemented here")
    })
  }

  if (getInTouchBtn) {
    getInTouchBtn.addEventListener("click", () => {
      // Add your contact logic here
      console.log("Get in touch clicked")
      window.location.href = "mailto:your.email@example.com"
    })
  }

  // Add click handlers for project buttons
  const projectButtons = document.querySelectorAll(".project-buttons .btn")
  projectButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const buttonText = this.textContent.trim()
      if (buttonText.includes("Code")) {
        // Open GitHub repository
        console.log("Opening GitHub repository")
        window.open("https://github.com/yourusername/project-repo", "_blank")
      } else if (buttonText.includes("Live Demo")) {
        // Open live demo
        console.log("Opening live demo")
        window.open("https://your-project-demo.com", "_blank")
      }
    })
  })

  // Add hover effects for project cards
  const projectCards = document.querySelectorAll(".project-card")
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  // Contact section expansion functionality
  const contactTrigger = document.getElementById("contactTrigger")
  const contactExpanded = document.getElementById("contactExpanded")
  const contactBtn = contactTrigger?.querySelector(".contact-btn")
  let isContactExpanded = false

  if (contactBtn && contactExpanded) {
    contactBtn.addEventListener("click", () => {
      isContactExpanded = !isContactExpanded

      if (isContactExpanded) {
        contactExpanded.classList.add("active")
        contactBtn.innerHTML = '<i data-lucide="x"></i>Close Contact'
        // Re-initialize icons for the new X icon
        setTimeout(() => lucide.createIcons(), 100)
      } else {
        contactExpanded.classList.remove("active")
        contactBtn.innerHTML = '<i data-lucide="mail"></i>Get In Touch'
        // Re-initialize icons for the mail icon
        setTimeout(() => lucide.createIcons(), 100)
      }
    })
  }

  // Contact form submission
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const formData = new FormData(contactForm)
      const name = formData.get("name")
      const email = formData.get("email")
      const message = formData.get("message")

      // Here you would typically send the form data to your server
      console.log("Form submitted:", { name, email, message })

      // Show success message (you can customize this)
      alert("Thank you for your message! I'll get back to you soon.")

      // Reset form
      contactForm.reset()
    })
  }
})

// Add CSS for active navigation links
const style = document.createElement("style")
style.textContent = `
    .nav-link.active,
    .mobile-nav-link.active {
        color: var(--accent) !important;
    }
    
    .mobile-menu-btn.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .header {
        transition: transform 0.3s ease;
    }
`
document.head.appendChild(style)
