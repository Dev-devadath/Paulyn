export function initAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header')

  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true'
      const content = this.nextElementSibling

      // Close all other accordion items
      accordionHeaders.forEach(otherHeader => {
        if (otherHeader !== this) {
          otherHeader.setAttribute('aria-expanded', 'false')
          const otherContent = otherHeader.nextElementSibling
          otherContent.style.maxHeight = null
        }
      })

      // Toggle current item
      if (isExpanded) {
        this.setAttribute('aria-expanded', 'false')
        content.style.maxHeight = null
      } else {
        this.setAttribute('aria-expanded', 'true')
        content.style.maxHeight = content.scrollHeight + 'px'
      }
    })
  })

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href')
      if (href !== '#' && href !== '#apply') {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }
    })
  })
}

