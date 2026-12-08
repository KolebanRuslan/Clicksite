import { useEffect, useState, useRef } from 'react'
import './App.css'

// Import images for DEV mode
import logoDev from './assets/images/logo.png'
import portfolio1Dev from './assets/images/portfolio/portfolio1.jpg'
import portfolio2Dev from './assets/images/portfolio/portfolio2.jpg'
import portfolio3Dev from './assets/images/portfolio/portfolio3.jpg'
import portfolio4Dev from './assets/images/portfolio/portfolio4.jpg'

// Helper function to get image path based on environment
const getImagePath = (path) => {
  if (import.meta.env.DEV) {
    // In DEV mode, use imported assets
    const devImages = {
      'logo.png': logoDev,
      'portfolio/portfolio1.jpg': portfolio1Dev,
      'portfolio/portfolio2.jpg': portfolio2Dev,
      'portfolio/portfolio3.jpg': portfolio3Dev,
      'portfolio/portfolio4.jpg': portfolio4Dev,
    }
    return devImages[path] || logoDev
  }
  // In production, use root path (Vite copies imported assets to root)
  const fileName = path.split('/').pop() // Get just the filename
  return `/${fileName}`
}

// Portfolio items data
const portfolioItems = [
  {
    id: 1,
    image: 'portfolio/portfolio1.jpg',
    title: 'Дашборд аналитики',
    description: 'Веб-платформа'
  },
  {
    id: 2,
    image: 'portfolio/portfolio2.jpg',
    title: 'IT компания',
    description: 'Корпоративный портал'
  },
  {
    id: 3,
    image: 'portfolio/portfolio3.jpg',
    title: 'Бизнес-консалтинг',
    description: 'Лендинг'
  },
  {
    id: 4,
    image: 'portfolio/portfolio4.jpg',
    title: 'Финансовый сервис',
    description: 'SaaS решение'
  }
]

function App() {
  const [loading, setLoading] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [modalImage, setModalImage] = useState(null)
  const [showContactModal, setShowContactModal] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [files, setFiles] = useState([])
  const [formStatus, setFormStatus] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const dragStartX = useRef(0)
  const dragCurrentX = useRef(0)
  const autoSlideTimer = useRef(null)

  // Hide loader after page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  // Auto-slide every 3 seconds
  useEffect(() => {
    const startAutoSlide = () => {
      if (autoSlideTimer.current) clearInterval(autoSlideTimer.current)
      autoSlideTimer.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % portfolioItems.length)
      }, 3000)
    }
    
    startAutoSlide()
    return () => {
      if (autoSlideTimer.current) clearInterval(autoSlideTimer.current)
    }
  }, [])

  // Particle Canvas Background
  useEffect(() => {
    const canvas = document.getElementById('particleCanvas')
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 33 : 100

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.radius = Math.random() * 2 + 1
      }

      update() {
        this.x += this.vx
        this.y += this.vy

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255, 107, 107, 0.5)'
        ctx.fill()
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 120) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(255, 107, 107, ${0.2 * (1 - distance / 120)})`
            ctx.stroke()
          }
        })
      })
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const newIsMobile = window.innerWidth < 768
      const newParticleCount = newIsMobile ? 33 : 100
      while (particles.length < newParticleCount) {
        particles.push(new Particle())
      }
      if (particles.length > newParticleCount) {
        particles.splice(newParticleCount)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById('navbar')
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, index * 100)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    const elements = document.querySelectorAll('.work-box, .fade-in-left, .fade-in-right, .fade-in-up')
    elements.forEach((el) => observer.observe(el))

    return () => {
      elements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  // Smooth scroll for navigation links
  useEffect(() => {
    const handleClick = (e) => {
      const href = e.currentTarget.getAttribute('href')
      if (href && href.startsWith('#')) {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          // Get navbar height for offset
          const navbar = document.getElementById('navbar')
          const navbarHeight = navbar ? navbar.offsetHeight : 80
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset
          const offsetPosition = targetPosition - navbarHeight - 20 // Extra 20px padding
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
          
          // Close mobile menu after clicking
          setMobileMenuOpen(false)
        }
      }
    }

    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach((link) => link.addEventListener('click', handleClick))

    return () => {
      links.forEach((link) => link.removeEventListener('click', handleClick))
    }
  }, [])

  // Reset auto-slide timer when user interacts
  const resetAutoSlide = () => {
    if (autoSlideTimer.current) clearInterval(autoSlideTimer.current)
    autoSlideTimer.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioItems.length)
    }, 3000)
  }

  // Mobile menu handlers
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && !e.target.closest('.menu') && !e.target.closest('.menu-toggle')) {
        setMobileMenuOpen(false)
      }
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }

    if (mobileMenuOpen) {
      // Блокируем прокрутку body при открытом меню
      document.body.style.overflow = 'hidden'
      document.addEventListener('click', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    } else {
      // Восстанавливаем прокрутку
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('click', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [mobileMenuOpen])

  const closeModal = () => {
    setModalImage(null)
  }

  const openContactModal = (e) => {
    e.preventDefault()
    setShowContactModal(true)
    setFormStatus('')
  }

  const closeContactModal = () => {
    setShowContactModal(false)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setFiles([])
    setFormStatus('')
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files)
    
    // Проверка размера файлов (макс 10MB на файл)
    const maxSize = 10 * 1024 * 1024
    const validFiles = selectedFiles.filter(file => {
      if (file.size > maxSize) {
        alert(`Файл ${file.name} слишком большой. Максимальный размер: 10MB`)
        return false
      }
      return true
    })
    
    setFiles(prev => [...prev, ...validFiles])
  }

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus('sending')

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('name', formData.name)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('phone', formData.phone)
      formDataToSend.append('message', formData.message)
      
      // Добавляем файлы
      files.forEach((file, index) => {
        formDataToSend.append(`file${index}`, file)
      })

      const response = await fetch('/send-email.php', {
        method: 'POST',
        body: formDataToSend
      })

      if (response.ok) {
        setFormStatus('success')
        setTimeout(() => {
          closeContactModal()
        }, 2000)
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    }
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
    resetAutoSlide()
  }

  const handleSlideClick = (index, imagePath) => {
    // Calculate drag distance to ignore clicks during swipe
    const dragDistance = Math.abs(dragCurrentX.current - dragStartX.current)
    if (dragDistance > 5) return
    
    if (index === currentSlide) {
      // Click on center slide - open modal
      setModalImage(imagePath)
    } else {
      // Click on side slide - navigate to it
      setCurrentSlide(index)
      resetAutoSlide()
    }
  }

  const handleMouseDown = (e) => {
    e.preventDefault()
    setIsDragging(true)
    dragStartX.current = e.clientX
    dragCurrentX.current = e.clientX
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    dragCurrentX.current = e.clientX
  }

  const handleMouseUp = (e) => {
    if (!isDragging) return
    
    e.preventDefault()
    setIsDragging(false)
    const minSwipeDistance = 50
    const offset = dragCurrentX.current - dragStartX.current
    
    if (Math.abs(offset) > minSwipeDistance) {
      if (offset > 0) {
        // Swiped right, go to previous
        setCurrentSlide((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length)
      } else {
        // Swiped left, go to next
        setCurrentSlide((prev) => (prev + 1) % portfolioItems.length)
      }
      resetAutoSlide()
    }
  }

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false)
    }
  }

  // Touch events for mobile
  const handleTouchStart = (e) => {
    setIsDragging(true)
    dragStartX.current = e.touches[0].clientX
    dragCurrentX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return
    dragCurrentX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (!isDragging) return
    
    setIsDragging(false)
    const minSwipeDistance = 50
    const offset = dragCurrentX.current - dragStartX.current
    
    if (Math.abs(offset) > minSwipeDistance) {
      if (offset > 0) {
        setCurrentSlide((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length)
      } else {
        setCurrentSlide((prev) => (prev + 1) % portfolioItems.length)
      }
      resetAutoSlide()
    }
  }

  return (
    <>
      {/* Particle Canvas */}
      <canvas id="particleCanvas"></canvas>

      {/* Loader */}
      <div className={`circular-loader ${!loading ? 'hidden' : ''}`} id="loader">
        <div className="loader-text">Клик сайт</div>
        <div className="loader-rings">
          <div className="ring"></div>
          <div className="ring"></div>
          <div className="ring"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav id="navbar">
        <div className="nav-box">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={getImagePath('logo.png')} alt="Клик сайт Logo" style={{ height: '60px', width: 'auto' }} />
            <span>Клик сайт</span>
          </div>
          <button 
            className={`menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`menu ${mobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#services" onClick={closeMobileMenu}>Услуги</a></li>
            <li><a href="#portfolio" onClick={closeMobileMenu}>Работы</a></li>
            <li><a href="#contact" onClick={closeMobileMenu}>Контакты</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-parallax">
        <div className="hero-wrap">
          <h1>Сайты, которые<br /><span className="gradient-word">вдохновляют</span><br />и работают</h1>
          <p>Превращаем ваши идеи в удобные и эффективные веб-решения</p>
          <button className="hero-btn" onClick={openContactModal}>Начать сотрудничество</button>
        </div>
      </section>

      {/* Services */}
      <section id="services">
        <h2>Наши услуги</h2>
        <div className="services-grid">
          <div className="service-card fade-in-left">
            <h3>Разработка</h3>
            <p>Создаём современные, быстрые и уникальные сайты, которые используют передовые технологии и привлекают целевую аудиторию.</p>
          </div>
          <div className="service-card fade-in-up">
            <h3>Хостинг</h3>
            <p>Разместим ваш сайт на наш сервер и предоставим все необходимые ресурсы для стабильной и быстрой работы сайта</p>
          </div>
          <div className="service-card fade-in-up">
            <h3>Информационная поддержка</h3>
            <p>В короткие сроки наполним сайт нужными статьями и внесем соответствующие корректировки</p>
          </div>
          <div className="service-card fade-in-right">
            <h3>Техническая поддержка</h3>
            <p>Обеспечим непрерывную работу сайта, починим и обновим функционал</p>
          </div>
        </div>
      </section>

      {/* Portfolio Slider */}
      <section className="portfolio-parallax" id="portfolio">
        <h2>Наши работы</h2>
        <div className="slider-container">
          <div 
            className="slider-wrapper"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{ 
              cursor: isDragging ? 'grabbing' : 'grab',
              userSelect: 'none'
            }}
          >
            {portfolioItems.map((item, index) => {
              const totalSlides = portfolioItems.length
              const prevIndex = (currentSlide - 1 + totalSlides) % totalSlides
              const nextIndex = (currentSlide + 1) % totalSlides
              
              let slideClass = ''
              if (index === currentSlide) {
                slideClass = 'active'
              } else if (index === prevIndex) {
                slideClass = 'prev'
              } else if (index === nextIndex) {
                slideClass = 'next'
              }

              return (
                <div
                  key={item.id}
                  className={`slide ${slideClass}`}
                  onClick={() => handleSlideClick(index, getImagePath(item.image))}
                >
                  <img 
                    src={getImagePath(item.image)} 
                    alt={item.title}
                    draggable="false"
                    style={{ userSelect: 'none' }}
                  />
                </div>
              )
            })}
          </div>
          <div className="slider-dots">
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Modal for full-size image */}
      {modalImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>&times;</button>
            <img src={modalImage} alt="Full size" />
          </div>
        </div>
      )}

      {/* Contact */}
      <section id="contact">
        <h2>Контакты</h2>
        <div className="contact-content fade-in-up">
          <p>Готовы воплотить ваш проект в жизнь? Свяжитесь с нами!</p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Телефон</strong>
              <a href="tel:+79157043426">+7 915 704-34-26</a>
            </div>
            <div className="contact-item">
              <strong>Email</strong>
              <a href="mailto:info@clxite.ru">info@clxite.ru</a>
            </div>
            <div className="contact-item">
              <strong>Telegram</strong>
              <a href="https://t.me/clxite">@clxite</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Клик сайт. Все права защищены.</p>
      </footer>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="modal-overlay" onClick={closeContactModal}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeContactModal}>&times;</button>
            <h2>Начать сотрудничество</h2>
            <p className="modal-subtitle">Расскажите о вашем проекте, и мы свяжемся с вами в ближайшее время</p>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Ваше имя *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Иван Иванов"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="ivan@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+7 (999) 123-45-67"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Расскажите о проекте *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  placeholder="Опишите ваш проект, цели и пожелания..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="files">Прикрепить файлы</label>
                <input
                  type="file"
                  id="files"
                  name="files"
                  onChange={handleFileChange}
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip,.rar"
                  className="file-input"
                />
                <div className="file-info">
                  Макс. размер файла: 10MB. Форматы: PDF, DOC, DOCX, JPG, PNG, ZIP, RAR
                </div>
                
                {files.length > 0 && (
                  <div className="files-list">
                    {files.map((file, index) => (
                      <div key={index} className="file-item">
                        <span className="file-name">
                          📎 {file.name} ({(file.size / 1024).toFixed(1)} KB)
                        </span>
                        <button
                          type="button"
                          className="file-remove"
                          onClick={() => removeFile(index)}
                          aria-label="Удалить файл"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending' ? 'Отправка...' : 'Отправить заявку'}
              </button>

              {formStatus === 'success' && (
                <div className="form-message success">
                  ✓ Спасибо! Ваша заявка успешно отправлена.
                </div>
              )}

              {formStatus === 'error' && (
                <div className="form-message error">
                  ✗ Произошла ошибка. Попробуйте позже или напишите на info@clxite.ru
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default App
