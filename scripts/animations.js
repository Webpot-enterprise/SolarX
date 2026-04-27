/**
 * SolarFi GSAP Micro-Interactions & Animations
 * Smooth reveals, magnetic buttons, staggered flows
 */

// Register ScrollTrigger plugin
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * SMOOTH SECTION REVEALS
 * Target: .gs-reveal elements
 * Animation: y: 60 → 0, opacity: 0 → 1
 */
function initSectionReveals() {
  const revealElements = document.querySelectorAll('.gs-reveal')
  
  revealElements.forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(element, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out'
        })
      },
      once: true
    })
  })
}

/**
 * MAGNETIC BUTTONS
 * Target: .magnetic-btn elements
 * Behavior: Button follows cursor on mousemove, returns on mouseleave
 */
function initMagneticButtons() {
  const magneticButtons = document.querySelectorAll('.magnetic-btn')
  
  magneticButtons.forEach((button) => {
    let isMoving = false
    
    button.addEventListener('mousemove', (e) => {
      if (isMoving) return
      isMoving = true
      
      const rect = button.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      
      const deltaX = e.clientX - centerX
      const deltaY = e.clientY - centerY
      
      gsap.to(button, {
        x: deltaX * 0.3,
        y: deltaY * 0.3,
        duration: 0.6,
        overwrite: 'auto'
      })
      
      isMoving = false
    })
    
    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.3)',
        overwrite: 'auto'
      })
    })
  })
}

/**
 * STAGGERED FLOW ANIMATION
 * Target: .gs-flow-item and .gs-flow-line elements
 * Timeline: Items reveal (y, opacity), then lines scale in
 */
function initStaggeredFlow() {
  const flowItems = document.querySelectorAll('.gs-flow-item')
  const flowLines = document.querySelectorAll('.gs-flow-line')
  
  if (flowItems.length === 0 && flowLines.length === 0) return
  
  ScrollTrigger.create({
    trigger: '.gs-flow-item, .gs-flow-line',
    start: 'top 70%',
    onEnter: () => {
      const timeline = gsap.timeline()
      
      timeline.to(
        flowItems,
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out'
        },
        0
      )
      
      timeline.to(
        flowLines,
        {
          scaleX: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out'
        },
        0.2
      )
    },
    once: true
  })
}

/**
 * Initialize all animations
 */
function initAllAnimations() {
  initSectionReveals()
  initMagneticButtons()
  initStaggeredFlow()
}

// Auto-init on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllAnimations)
} else {
  initAllAnimations()
}