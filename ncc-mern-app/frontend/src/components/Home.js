import React, { useEffect } from 'react';
import '../style.css'; // Import the original CSS file
import '../App.css'; // Import the main CSS file

// Images are served from the public directory
const gctLogo = "/gct-logo.png";
const nccLogo = "/ncc-logo.png";

const anoPhoto = "/ano.png.png";
const member1 = "/member1.png";
const member2 = "/member2.png";
const member3 = "/member3.png";
const member4 = "/member4.png";
const member5 = "/member5.png";
const member6 = "/member6.png";
const member7 = "/member7.png";
const member8 = "/member8.png";
const member9 = "/member9.png";
const member10 = "/member10.png";
const member11 = "/member11.png";
const member12 = "/member12.png";
const member13 = "/member13.png";
const member14 = "/member14.png";
const member15 = "/member15.png";
const member16 = "/member16.png";
const member17 = "/member17.png";
const member18 = "/member18.png";
const member19 = "/member19.png";
const member20 = "/member20.png";
const member21 = "/member21.png";
const member22 = "/member22.png";
const member23 = "/member23.png";
const member24 = "/member24.png";
const member25 = "/member25.png";
const member26 = "/member26.png";
const member27 = "/member27.png";
const member28 = "/member28.png";
const member29 = "/member29.png";
const member30 = "/member30.png";
const member31 = "/member31.png";
const member32 = "/member32.png";
const member33 = "/member33.png";
const member34 = "/member34.png";
const member35 = "/member35.png";
const member36 = "/member36.png";
const member37 = "/member37.png";
const member38 = "/member38.png";
const member39 = "/member39.png";
const member40 = "/member40.png";
const member41 = "/member41.png";
const member42 = "/member42.png";
const member43 = "/member43.png";
const member44 = "/member44.png";
const member45 = "/member45.png";
const member46 = "/member46.png";


const Home = () => {
    useEffect(() => {
        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Active navigation highlighting
        const sections = document.querySelectorAll('section');
        const navAs = document.querySelectorAll('nav a');

        const updateActiveNav = () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navAs.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', updateActiveNav);

        // Mobile menu toggle
        const mobileMenuButton = document.createElement('div');
        mobileMenuButton.className = 'mobile-menu-button';
        mobileMenuButton.innerHTML = '☰';
        const header = document.querySelector('header');
        if (header && !document.querySelector('.mobile-menu-button')) {
            header.appendChild(mobileMenuButton);
        }

        const nav = document.querySelector('nav');
        if (mobileMenuButton && nav) {
            mobileMenuButton.addEventListener('click', function () {
                nav.classList.toggle('mobile-active');
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (e) {
            if (nav && !nav.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                nav.classList.remove('mobile-active');
            }
        });

        // Add animation to cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, observerOptions);

        // Observe activity cards
        document.querySelectorAll('.activity-card').forEach(card => {
            observer.observe(card);
        });

        // Observe about info items
        document.querySelectorAll('.info-item').forEach(item => {
            observer.observe(item);
        });

        // Add hover effects to activity cards
        document.querySelectorAll('.activity-card').forEach(card => {
            card.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Add typing effect to motto
        const mottoElement = document.querySelector('.motto');
        if (mottoElement) {
            const mottoText = mottoElement.textContent || 'Unity and Discipline';
            mottoElement.textContent = '';
            let i = 0;
            const typingEffect = setInterval(() => {
                if (i < mottoText.length) {
                    mottoElement.textContent += mottoText.charAt(i);
                    i++;
                } else {
                    clearInterval(typingEffect);
                }
            }, 100);
        }

        // Add counter animation for numbers
        function animateCounter(element, target, duration) {
            let start = 0;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(start);
                }
            }, 16);
        }

        // Animate cadet strength number
        const cadetStrengthElement = document.querySelector('.info-item:first-child strong + span');
        if (cadetStrengthElement) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const targetValue = parseInt(cadetStrengthElement.textContent) || 47;
                        animateCounter(cadetStrengthElement, targetValue, 2000);
                        observer.unobserve(entry.target);
                    }
                });
            });
            observer.observe(cadetStrengthElement.closest('.info-item'));
        }

        // Add zoom functionality to member images
        const zoomableImages = document.querySelectorAll('.zoomable-face');
        zoomableImages.forEach(img => {
            img.addEventListener('click', function () {
                // Toggle zoom class
                this.classList.toggle('zoomed');

                // Store the current scale to allow toggling
                if (this.classList.contains('zoomed')) {
                    this.style.transform = 'scale(1.8)';
                } else {
                    this.style.transform = 'scale(1.2)';
                }
            });
        });

        // Add click interaction for Leadership Skills
        const leadershipItem = document.getElementById('leadership-item');
        if (leadershipItem) {
            const objectiveDetails = leadershipItem.querySelector('.objective-details');
            const toggleIcon = leadershipItem.querySelector('.toggle-icon');

            leadershipItem.addEventListener('click', function () {
                // Toggle details visibility
                objectiveDetails.classList.toggle('hidden');
                objectiveDetails.classList.toggle('visible');

                // Toggle active class for rotation effect
                this.classList.toggle('active');
            });
        }

        // Add click interaction for Discipline and Time Management
        const disciplineItem = document.getElementById('discipline-item');
        if (disciplineItem) {
            const disciplineDetails = disciplineItem.querySelector('.objective-details');
            const disciplineToggleIcon = disciplineItem.querySelector('.toggle-icon');

            disciplineItem.addEventListener('click', function () {
                // Toggle details visibility
                disciplineDetails.classList.toggle('hidden');
                disciplineDetails.classList.toggle('visible');

                // Toggle active class for rotation effect
                this.classList.toggle('active');
            });
        }

        // Add click interaction for Physical Fitness and Endurance
        const fitnessItem = document.getElementById('fitness-item');
        if (fitnessItem) {
            const fitnessDetails = fitnessItem.querySelector('.objective-details');

            fitnessItem.addEventListener('click', function () {
                // Toggle details visibility
                fitnessDetails.classList.toggle('hidden');
                fitnessDetails.classList.toggle('visible');

                // Toggle active class for rotation effect
                this.classList.toggle('active');
            });
        }

        // Add click interaction for all simple objectives
        const simpleObjectiveItems = document.querySelectorAll('.simple-objective');
        simpleObjectiveItems.forEach(item => {
            // Create details div if it doesn't exist
            let detailsDiv = item.querySelector('.objective-details');
            if (!detailsDiv) {
                // Create a default details element for simple objectives
                detailsDiv = document.createElement('div');
                detailsDiv.className = 'objective-details hidden';
                detailsDiv.innerHTML = '<p>Additional details will be shown here.</p>';
                item.querySelector('.objective-content').appendChild(detailsDiv);
            }

            item.addEventListener('click', function () {
                // Toggle details visibility
                detailsDiv.classList.toggle('hidden');
                detailsDiv.classList.toggle('visible');

                // Toggle active class for visual feedback
                this.classList.toggle('active');
            });
        });

        // Add click interaction for the main Objectives heading to toggle all objectives
        setTimeout(() => {
            // Use a more specific selector to target the objectives heading
            const objectivesSection = document.querySelector('.ncc-objectives');
            if (objectivesSection) {
                const objectivesHeading = objectivesSection.querySelector('h3');
                if (objectivesHeading) {
                    // Add cursor pointer to indicate it's clickable
                    objectivesHeading.style.cursor = 'pointer';
                    objectivesHeading.style.userSelect = 'none'; // Prevent text selection on double-click

                    // Add click event listener to toggle all objectives
                    objectivesHeading.addEventListener('click', function (e) {
                        e.stopPropagation(); // Prevent event bubbling

                        const allDetails = objectivesSection.querySelectorAll('.objective-details');
                        const allItems = objectivesSection.querySelectorAll('.objective-item, .simple-objective');

                        // Check if any details are currently visible
                        let anyVisible = false;
                        allDetails.forEach(detail => {
                            if (!detail.classList.contains('hidden')) {
                                anyVisible = true;
                            }
                        });

                        if (anyVisible) {
                            // If any details are visible, hide all of them
                            allDetails.forEach(detail => {
                                detail.classList.add('hidden');
                                detail.classList.remove('visible');
                            });
                            // Remove active class from all items
                            allItems.forEach(item => {
                                item.classList.remove('active');
                            });
                        } else {
                            // If all details are hidden, show all of them
                            allDetails.forEach(detail => {
                                detail.classList.remove('hidden');
                                detail.classList.add('visible');
                            });
                        }
                    });
                }
            }
        }, 500); // Slightly longer delay to ensure React has rendered everything

        // Add horizontal scroll buttons for members section
        const membersGrid = document.querySelector('.members-grid');
        if (membersGrid) {
            // Create scroll buttons
            const leftBtn = document.createElement('button');
            leftBtn.textContent = '←';
            leftBtn.className = 'scroll-btn left-scroll-btn';
            leftBtn.setAttribute('aria-label', 'Scroll members left');

            const rightBtn = document.createElement('button');
            rightBtn.textContent = '→';
            rightBtn.className = 'scroll-btn right-scroll-btn';
            rightBtn.setAttribute('aria-label', 'Scroll members right');

            // Insert buttons around the members grid
            const container = document.querySelector('#members .container');
            if (container) {
                container.style.position = 'relative';
                container.appendChild(leftBtn);
                container.appendChild(rightBtn);
            }

            // Add scroll functionality
            leftBtn.addEventListener('click', () => {
                membersGrid.scrollBy({
                    left: -300,
                    behavior: 'smooth'
                });
            });

            rightBtn.addEventListener('click', () => {
                membersGrid.scrollBy({
                    left: 300,
                    behavior: 'smooth'
                });
            });
        }

        // Add horizontal scroll buttons for camps section
        const campsSlider = document.querySelector('.camps-slider');
        if (campsSlider) {
            // Create scroll buttons
            const campLeftBtn = document.createElement('button');
            campLeftBtn.textContent = '←';
            campLeftBtn.className = 'scroll-btn left-scroll-btn';
            campLeftBtn.setAttribute('aria-label', 'Scroll camps left');

            const campRightBtn = document.createElement('button');
            campRightBtn.textContent = '→';
            campRightBtn.className = 'scroll-btn right-scroll-btn';
            campRightBtn.setAttribute('aria-label', 'Scroll camps right');

            // Insert buttons around the camps slider
            const campsContainer = document.querySelector('#camps .container');
            if (campsContainer) {
                campsContainer.style.position = 'relative';
                campsContainer.appendChild(campLeftBtn);
                campsContainer.appendChild(campRightBtn);
            }

            // Add scroll functionality
            campLeftBtn.addEventListener('click', () => {
                campsSlider.scrollBy({
                    left: -400,
                    behavior: 'smooth'
                });
            });

            campRightBtn.addEventListener('click', () => {
                campsSlider.scrollBy({
                    left: 400,
                    behavior: 'smooth'
                });
            });
        }

        // Cleanup event listeners on component unmount
        return () => {
            window.removeEventListener('scroll', updateActiveNav);
            navLinks.forEach(anchor => {
                anchor.removeEventListener('click', null);
            });
            document.removeEventListener('click', function (e) {
                if (nav && !nav.contains(e.target) && !mobileMenuButton.contains(e.target)) {
                    nav.classList.remove('mobile-active');
                }
            });
        };
    }, []);

    // Dynamic year in footer
    const currentYear = new Date().getFullYear();

    return (
        <div className="App">
            {/* Header */}
            <header>
                <div className="logo-container">
                    <img src={gctLogo} alt="GCT Logo" className="logo left-logo" />
                </div>
                <nav>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#ncc">NCC</a></li>
                        <li><a href="#ano">ANO</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#members">Members</a></li>
                        <li><a href="#camps">Camps</a></li>
                        <li><a href="#activities">Activities</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
                <div className="title">GCT NCC</div>
                <div className="logo-container">
                    <img src={nccLogo} alt="NCC Logo" className="logo right-logo" />
                </div>
            </header>

            {/* Home Section */}
            <section
                id="home"
                className="home-section"
                style={{ backgroundImage: "url('/bg.png')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
            >
                <div className="container">
                    <h1>Jai hind! Vande mataram!</h1>
                    <div className="home-content-spacing"></div>



                    <div className="training-schedules">
                        <a href="https://drive.google.com/file/d/1rD3Vm4JNrlBXBar9EaXBFEtNf87JeIDk/view?usp=drivesdk" className="schedule-link" target="_blank" rel="noopener noreferrer">

                            <span className="schedule-text">First Year Training Schedule</span>
                        </a>
                        <a href="https://drive.google.com/file/d/1c9nY9jHpj4oGkAQDSqHukOZoHTNcymG1/view?usp=drivesdk" className="schedule-link" target="_blank" rel="noopener noreferrer">
                            Second Year Training Schedule
                        </a>
                        <a href="https://drive.google.com/file/d/1f-5C6KrIn2W4a78U8myVzJymPW6WBEUW/view?usp=drivesdk" className="schedule-link" target="_blank" rel="noopener noreferrer">
                            Third Year Training Schedule
                        </a>
                    </div>
                </div>
            </section>

            {/* NCC Section */}
            <section id="ncc" className="ano-section">
                <div className="container">
                    <div className="ano-header">
                        <h2>National Cadet Corps (NCC)</h2>
                    </div>
                    <div className="ano-info" style={{ minWidth: '100%' }}>
                        <div className="ano-content">
                            <p>The National Cadet Corps (NCC) is a premier youth development program in India that operates
                                under the Ministry of Defence, Government of India. It is present in schools and colleges across
                                the country and provides students with structured training and organized activities.It provides
                                students with structured training, camps, and activities that support leadership development,
                                physical fitness, and community participation. NCC offers opportunities for personal growth,
                                national-level exposure, and career-related benefits.</p>

                            <div className="ncc-objectives">
                                <h3>Objectives</h3>
                                <div className="objectives-grid">
                                    <div className="objective-row">
                                        <div className="objective-item" id="leadership-item">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">🏆</span>
                                                    </div>
                                                    <span className="objective-title">Leadership Skills</span>
                                                </div>
                                                <div className="objective-details hidden">
                                                    <p>Develop strong leadership qualities through training and responsibilities</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item" id="discipline-item">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">⏱️</span>
                                                    </div>
                                                    <span className="objective-title">Discipline and Time Management</span>
                                                </div>
                                                <div className="objective-details hidden">
                                                    <p>Learn structured routines and effective time management practices</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item" id="fitness-item">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">💪</span>
                                                    </div>
                                                    <span className="objective-title">Physical Fitness and Endurance</span>
                                                </div>
                                                <div className="objective-details hidden">
                                                    <p>Build physical strength and stamina through regular training</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="objective-row">
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">🛡️</span>
                                                    </div>
                                                    <span className="objective-title">Confidence and Self-Reliance</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">🤝</span>
                                                    </div>
                                                    <span className="objective-title">Teamwork and Cooperation</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">💬</span>
                                                    </div>
                                                    <span className="objective-title">Communication Skills</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="objective-row">
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">🤔</span>
                                                    </div>
                                                    <span className="objective-title">Decision-Making Ability</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">🌍</span>
                                                    </div>
                                                    <span className="objective-title">Social Responsibility</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="objective-item simple-objective">
                                            <div className="objective-content">
                                                <div className="objective-header">
                                                    <div className="objective-icon">
                                                        <span className="icon-text">⛰️</span>
                                                    </div>
                                                    <span className="objective-title">Adventure and Outdoor Skills</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* Motto/Aim Section */}
            <section id="mottoaim" className="ano-section">
                <div className="container">
                    <div className="ano-header">
                        <h2>Motto & Aim</h2>
                    </div>
                    <div className="ano-info">
                        <div className="ano-content">
                            <h3>Motto:</h3>
                            <p>Unity and Discipline</p>
                            <h3>Aim:</h3>
                            <p>To develop character, comradeship, discipline, leadership, a secular outlook, spirit of
                                adventure, and ideals of selfless service among Indian youth.</p>
                            <h3 className="cardinals">Cardinals:</h3>
                            <p>
                                <ul className="cardinals" style={{ listStyleType: 'none' }}>
                                    <li>Obey with a smile</li>
                                    <li>Be punctual</li>
                                    <li>Work hard without fuss</li>
                                    <li>Make no excuses and tell no lies</li>
                                </ul></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ANO Section */}
            <section id="ano" className="ano-section">
                <div className="container">
                    <div className="ano-header">
                        <h2>ANO Details</h2>
                    </div>
                    <div className="ano-info" id="anoInfo">
                        <div className="ano-content">
                            <div className="ano-photo">
                                <img src={anoPhoto} alt="Associate NCC Officer" />
                            </div>
                            <h3>ASSOCIATE NCC OFFICER</h3>
                            <p><strong>Name:</strong> Lt.Dr. N. Ajay Manikandan, M.E,PhD</p>
                            <p><strong>Department:</strong> Department of Production Engineering</p>
                            <p><strong>Email:</strong> <a href="mailto:ajay@gct.ac.in">ajay@gct.ac.in</a></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about-section">
                <div className="container">
                    <h2>About Us</h2>
                    <div className="about-content">

                        <div className="info-item">
                            <strong>Directorate:</strong> TN, P&AN
                        </div>
                        <div className="info-item">
                            <strong>Group:</strong> Coimbatore
                        </div>
                        <div className="info-item">
                            <strong>Unit:</strong> 2[TN] Composite Technical Company
                        </div>
                        <div className="info-item">
                            <strong>Platoon:</strong> 3/2 EME Platoon
                        </div>
                    </div>
                </div>
            </section>



            {/* Members Section */}
            <section id="members" className="about-section">
                <div className="container">
                    <h2>Members</h2>
                    <div className="members-grid">
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member1} alt="CSUO Lokeshwaran T" />
                            </div>
                            <div className="member-name">
                                <h3>CSUO LOKESHWARAN T</h3>
                            </div>
                        </div>
                        <div className="member-card member2-card">
                            <div className="member-image">
                                <img src={member2} alt="CUO Nandini Rodrigues J" className="zoomable-face" />
                            </div>
                            <div className="member-name">
                                <h3>CUO NANDINI RODRIGUES J</h3>
                            </div>
                        </div>
                        <div className="member-card member3-card">
                            <div className="member-image">
                                <img src={member3} alt="CUO THANGAPPAN S" className="zoomable-face" />
                            </div>
                            <div className="member-name">
                                <h3>CUO THANGAPPAN S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member4} alt="CUO Karthik M" />
                            </div>
                            <div className="member-name">
                                <h3>CUO KARTHIK M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member5} alt="CSM Monish G" />
                            </div>
                            <div className="member-name">
                                <h3>CSM MONISH G</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member6} alt="CQMS Akkashram A" />
                            </div>
                            <div className="member-name">
                                <h3>CQMS AKKASHRAM A</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member7} alt="SGT Ajith Pandi R" />
                            </div>
                            <div className="member-name">
                                <h3>SGT AJITH PANDI R</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member8} alt="SGT Aarthy Sri A" />
                            </div>
                            <div className="member-name">
                                <h3>SGT AARTHY SRI A</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member9} alt="SGT Yokesh P" />
                            </div>
                            <div className="member-name">
                                <h3>SGT YOKESH P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member10} alt="CPL Anto Jerine P" />
                            </div>
                            <div className="member-name">
                                <h3>CPL ANTO JERINE P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member11} alt="CPL Naresh P D" />
                            </div>
                            <div className="member-name">
                                <h3>CPL NARESH P D</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member12} alt="LCPL Agni Veerpathira Pandiyan R" />
                            </div>
                            <div className="member-name">
                                <h3>LCPL AGNI<br />VEERPATHIRA PANDIYAN R</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member13} alt="LCPL Vinoth M" />
                            </div>
                            <div className="member-name">
                                <h3>LCPL VINOHT M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member14} alt="Aadithya Nandhan A" />
                            </div>
                            <div className="member-name">
                                <h3>CDT AADITHYA NANDHAN A</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member15} alt="Akash S" />
                            </div>
                            <div className="member-name">
                                <h3>CDT AKASH S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member16} alt="Analisa Michelin M" />
                            </div>
                            <div className="member-name">
                                <h3>CDT ANALISA MICHELIN M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member17} alt="Ananthi A" />
                            </div>
                            <div className="member-name">
                                <h3>CDT ANANTHI A</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member18} alt="Aruna P" />
                            </div>
                            <div className="member-name">
                                <h3>CDT ARUNA P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member19} alt="Edwin Charles William" />
                            </div>
                            <div className="member-name">
                                <h3>CDT EDWIN CHARLES WILLIAM</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member20} alt="Haridass M" />
                            </div>
                            <div className="member-name">
                                <h3>CDT HARIDASS M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member21} alt="Hariharan K" />
                            </div>
                            <div className="member-name">
                                <h3>CDT HARIHARAN K</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member22} alt="Jeevitha V" />
                            </div>
                            <div className="member-name">
                                <h3>CDT JEEVITHA V</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member23} alt="Madhudeepan S" />
                            </div>
                            <div className="member-name">
                                <h3>CDT MADHUDEEPAN S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member24} alt="Naveenraj M" />
                            </div>
                            <div className="member-name">
                                <h3>CDT NAVEENRAJ M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member25} alt="Naveen Kumar G V" />
                            </div>
                            <div className="member-name">
                                <h3>CDT NAVEEN KUMAR G V</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member26} alt="Pooranachandrika S" />
                            </div>
                            <div className="member-name">
                                <h3>CDT POORANACHANDRIKA S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member27} alt="Rithik Pradip G" />
                            </div>
                            <div className="member-name">
                                <h3>CDT RITHIK PRADIP G</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member28} alt="Sabari Kumar C" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SABARI KUMAR C</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member29} alt="Arjun M" />
                            </div>
                            <div className="member-name">
                                <h3>CDT ARJUN M</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member30} alt="Chiranjeev S" />
                            </div>
                            <div className="member-name">
                                <h3>CDT CHIRANJEEV S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member31} alt="Gokulakannan R" />
                            </div>
                            <div className="member-name">
                                <h3>CDT GOKULAKANNAN R</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member32} alt="Kamalnath P" />
                            </div>
                            <div className="member-name">
                                <h3>CDT KAMALNATH P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member33} alt="Karvendhan P" />
                            </div>
                            <div className="member-name">
                                <h3>CDT KARVENDHAN P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member34} alt="Kiruba Sagar K" />
                            </div>
                            <div className="member-name">
                                <h3>CDT KIRUBA SAGAR K</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member35} alt="Manoj Kumar K" />
                            </div>
                            <div className="member-name">
                                <h3>CDT MANOJ KUMAR K</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member36} alt="Nakulan V" />
                            </div>
                            <div className="member-name">
                                <h3>CDT NAKULAN V</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member37} alt="Nithish Kannan T" />
                            </div>
                            <div className="member-name">
                                <h3>CDT NITHISH KANNAN T</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member38} alt="Pranav Srinivas S R" />
                            </div>
                            <div className="member-name">
                                <h3>CDT PRANAV SRINIVAS S R</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member39} alt="Praveena K" />
                            </div>
                            <div className="member-name">
                                <h3>CDT PRAVEENA K</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member40} alt="Samyuktha V S" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SAMYUKTHA V S</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member41} alt="Sanjeevini S D" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SANJJEEVINI S D</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member42} alt="Saranya K" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SARANYA K</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member43} alt="Sharmila M A" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SHARMILA M A</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member44} alt="Suganthi V" />
                            </div>
                            <div className="member-name">
                                <h3>CDT SUGANTHI V</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member45} alt="Thirukumaran P" />
                            </div>
                            <div className="member-name">
                                <h3>CDT THIRUKUMARAN P</h3>
                            </div>
                        </div>
                        <div className="member-card">
                            <div className="member-image">
                                <img src={member46} alt="Vishal V" />
                            </div>
                            <div className="member-name">
                                <h3>CDT VISHAL V</h3>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Camps Section */}
            <section id="camps" className="ano-section">
                <div className="container">
                    <div className="ano-header">
                        <h2>NCC Camps</h2>
                    </div>
                    <div className="ano-info">
                        <div className="ano-content">
                            <p>NCC conducts various training camps throughout the year to provide comprehensive military and leadership training to cadets. These camps are essential for developing physical fitness, discipline, and team spirit among the participants.</p>

                            <div className="ncc-camps">
                                <h3>Major Camps</h3>
                                <div className="camps-slider">
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Republic Day Camp (RDC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>RDC is the most prestigious NCC camp held in New Delhi. Conducted every year in January. Selected cadets from all states participate. Focuses on discipline, drill, and cultural activities. Cadets perform in the Republic Day Parade. Includes Prime Minister's Rally. Cultural exchange and national integration activities are conducted. Cadets meet national leaders and dignitaries. Inter-directorate competitions are organized. Enhances leadership, confidence, and national pride.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Thal Sainik Camp (TSC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Special camp mainly for Army Wing cadets. Focuses on military fieldcraft and tactics. Includes map reading and weapon training. Obstacle training and endurance activities. Drill competitions are conducted. Firing practice and shooting skills training. Encourages physical fitness and discipline. Teamwork and leadership development. Competitive selection from different directorates. Prepares cadets for defence-related careers.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>National Integration Camp (NIC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Promotes unity among cadets from different states. Encourages cultural exchange. Cadets share regional traditions and languages. Cultural programs and group discussions conducted. Visits to historical places. Enhances social awareness. Develops teamwork among diverse groups. Builds respect for diversity. Improves communication skills. Strengthens national integration.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Leadership Camps (BLC / ALC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Designed to develop leadership qualities. BLC means Basic Leadership Camp. ALC means Advanced Leadership Camp. Includes personality development training. Decision-making and problem-solving exercises. Group tasks and leadership challenges. Public speaking practice. Confidence-building activities. Focus on discipline and responsibility. Helps prepare future leaders.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Attachment Camps (Army/Air Force/Navy)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Cadets attach with real defence units. Experience military life and routine. Learn weapon handling basics. Observe operational activities. Training in army drills or naval activities. Exposure to aircraft or ships (depending on wing). Interaction with defence personnel. Improves practical knowledge. Builds motivation for defence careers. Enhances discipline and professionalism.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Adventure Camps (Rock Climbing, Trekking, Mountaineering, Yachting)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Focus on adventure and outdoor skills. Includes trekking and mountain climbing. Rock climbing training provided. Develops courage and risk management. Improves physical stamina. Team coordination activities. Survival skills training. Boosts confidence and mental strength. Exposure to nature and environment. Promotes adventurous spirit.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Annual Training Camp (ATC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Regular compulsory NCC camp. Conducted at local/unit level. Basic military training provided. Drill practice and physical training. Weapon training basics. Social service activities included. Cultural programs and competitions. Improves discipline and teamwork. Evaluation of cadets' progress. Builds the foundation for advanced camps.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Youth Exchange Programme (YEP)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>International exchange program. Selected cadets visit foreign countries. Cultural exchange with other nations. Develops global exposure. Enhances communication skills. Builds international friendship. Represents India globally. Leadership and confidence development. Exposure to different military systems. Promotes mutual understanding.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Combined Annual Training Camp (CATC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Extended version of ATC. Combined training with multiple units. Advanced military training activities. Survival and field exercises. Drill and weapon training. Group competitions. Leadership skill development. Physical endurance activities. Camp discipline and routine. Preparation for higher-level camps.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Special National Integration Camp (SNIC)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Similar to NIC but theme-based. Focus on specific regions or cultures. Cultural interaction programs. Awareness about national diversity. Educational visits and seminars. Team-building activities. Encourages unity and respect. Improves cultural knowledge. Social awareness programs. Strengthens national spirit.</p>
                                        </div>
                                    </div>
                                    <div className="camp-card">
                                        <div className="camp-header">
                                            <h4>Ek Bharat Shresth Bharat Camp (EBSB)</h4>
                                        </div>
                                        <div className="camp-content">
                                            <p>Promotes unity between paired states. Cultural exchange activities. Language learning opportunities. Traditional food and customs sharing. Joint performances and cultural events. Enhances mutual understanding. Builds friendship among states. Encourages national harmony. Awareness about regional diversity. Strengthens the "Unity in Diversity" concept.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Activities Section */}
            <section id="activities" className="activities-section">
                <div className="container">
                    <h2>Our Activities</h2>
                    <div className="activities-grid">
                        <div className="activity-card">
                            <h3>Drill & Parade Training</h3>
                            <p>Developing precision, coordination, and teamwork through military drill practices.</p>
                        </div>
                        <div className="activity-card">
                            <h3>Social Service & Community Development</h3>
                            <p>Engaging in community welfare activities and social service initiatives.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="contact-section">
                <div className="container">
                    <h2>Contact Us</h2>
                    <div className="contact-info">
                        <div className="contact-item">
                            <strong>Email:</strong> <a href="mailto:gctncc@gmail.com">gctncc@gmail.com</a>
                        </div>
                        <div className="contact-item">
                            <strong>Location:</strong> Government College of Technology
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <div className="container">
                    <p>&copy; {currentYear} GCT NCC | All Rights Reserved</p>
                </div>
            </footer>


        </div>
    );
};

export default Home;