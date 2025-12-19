// Contact Form Handler

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const name = document.getElementById("contactName").value
  const email = document.getElementById("contactEmail").value
  const subject = document.getElementById("contactSubject").value
  const message = document.getElementById("contactMessage").value

  // Simulate form submission
  const formMessage = document.getElementById("formMessage")
  formMessage.className = "form-message success"
  formMessage.textContent = `Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`

  // Reset form
  this.reset()

  // Hide message after 5 seconds
  setTimeout(() => {
    formMessage.style.display = "none"
  }, 5000)
})
