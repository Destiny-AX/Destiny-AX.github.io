// Project Data
const projectData = {
    rtb: {
        title: 'RTB 实时竞价模拟系统',
        subtitle: 'CPC出价模式下的智能广告竞价 | 2026.01 - 2026.03',
        overview: '基于真实 RTB（Real-Time Bidding）广告竞价场景，构建了一套完整的 CPC 出价模式模拟系统。项目结合 AI 技术进行 CTR 预测，通过优化 eCPM 出价策略来提升广告投放 ROI。',
        tasks: [
            '设计并实现完整的 RTB 竞价流程：广告请求 → CTR预测 → 出价计算 → 竞价模拟 → 归因分析',
            '使用 xDeepFM 深度学习模型进行 CTR 预测，提升预测准确率',
            '结合 Trae AI 进行 Prompt 工程优化，实现智能化的出价策略调整',
            '构建可视化仪表盘，实时展示竞价效果和 ROI 指标'
        ],
        results: '成功模拟了真实广告竞价环境，验证了基于 CTR 预测的 eCPM 出价策略的有效性，为后续实际业务应用提供了理论基础和技术验证。',
        tags: ['RTB', 'xDeepFM', 'CTR预测', 'eCPM优化', 'Python', 'AI', '广告技术'],
        images: [
            { src: 'images/rtb-flow.png', alt: 'RTB全流程示意图', contain: true },
            { src: 'images/ad-ecosystem.png', alt: '程序化广告生态图', contain: true }
        ],
        links: []
    },
    ledui: {
        title: '「乐对」APP 产品设计',
        subtitle: '音乐爱好者社交平台 | 2025.03 - 2025.06',
        overview: '「乐对」是一款面向音乐爱好者的社交平台，旨在解决"找不到靠谱乐队队友"的核心痛点。通过深度用户研究和竞品分析，设计了完整的产品架构和交互流程。',
        tasks: [
            '完成用户调研，构建目标用户画像，精准定位核心需求',
            '进行竞品分析，梳理市场机会和差异化定位',
            '设计「申请-沟通-加入」完整用户流程，优化用户体验',
            '使用 MasterGo 输出高保真原型，完成 PRD 文档撰写'
        ],
        results: '输出完整的产品设计方案，包括用户画像、竞品分析、产品架构图、交互原型等，为后续开发提供了清晰的产品蓝图。',
        tags: ['产品设计', '用户研究', 'PRD', 'MasterGo', '原型设计', '竞品分析'],
        images: [
            { src: 'images/ledui-home.png', alt: '产品架构', contain: true },
            { src: 'images/ledui-用户画像.png', alt: '用户画像', contain: true },
            { src: 'images/ledui-竞品分析.png', alt: '竞品分析', contain: true },
            { src: 'images/ledui-产品定位.png', alt: '产品定位', contain: true },
            { src: 'images/ledui-背景分析.png', alt: '背景分析', contain: true },
            { src: 'images/ledui-产品架构.png', alt: '产品架构详情', contain: true }
        ],
        links: [
            { text: '查看原型', url: 'https://mastergo.com/goto/O1aRCoT2?file=176147466346248', icon: 'fas fa-external-link-alt' }
        ]
    },
    marketing: {
        title: '营销数据时间序列分析',
        subtitle: '广告效果预测与优化 | 2025.05 - 2025.07',
        overview: '针对广告投放数据进行深度分析，使用时间序列算法预测 CTR、CPC 等关键指标的变化趋势，为广告主的预算分配和投放策略提供数据支撑。',
        tasks: [
            '使用 Python Pandas 处理近 7 万条广告投放数据，完成数据清洗和特征工程',
            '构建时间序列预测模型，预测 CTR、CPC 等核心指标的未来趋势',
            '使用 Matplotlib 生成可视化报表，包括趋势图、渠道分析、周度分析等',
            '输出分析报告，为非技术背景的运营人员提供决策支持'
        ],
        results: '实现了对未来 7 天广告效果的准确预测，生成的可视化报表帮助运营团队快速理解数据趋势，提升了广告投放决策的效率和准确性。',
        tags: ['Python', 'Pandas', 'Matplotlib', '时间序列', '数据分析', 'CTR预测', '可视化'],
        images: [
            { src: 'images/ctr-prediction.png', alt: 'CTR预测结果' },
            { src: 'images/trend-analysis.png', alt: '广告趋势分析' },
            { src: 'images/channel-analysis.png', alt: '渠道分析' }
        ],
        links: []
    },
    chiwei: {
        title: '赤尾影视广告',
        subtitle: '全国大学生广告艺术大赛 | 学院奖优秀奖',
        overview: '参加全国大学生广告艺术大赛，带领团队完成赤尾品牌的影视广告创意策划与视频制作，最终荣获学院奖优秀奖。',
        tasks: [
            '担任团队负责人，统筹项目进度和任务分配',
            '主导创意策划，提炼品牌核心卖点，设计广告创意方案',
            '参与视频脚本撰写和分镜设计',
            '协调团队完成视频拍摄和后期制作'
        ],
        results: '作品在全国大学生广告艺术大赛中脱颖而出，荣获学院奖优秀奖，展现了团队的创意能力和执行力。',
        tags: ['广告创意', '视频制作', '团队协作', '品牌策划', '学院奖'],
        images: [
            { src: 'images/award.png', alt: '学院奖优秀奖证书', contain: true }
        ],
        links: []
    }
};

// Open Project Modal
function openProjectModal(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalSubtitle').textContent = project.subtitle;
    document.getElementById('modalOverview').textContent = project.overview;
    document.getElementById('modalResults').textContent = project.results;

    // Tasks
    const tasksList = document.getElementById('modalTasks');
    tasksList.innerHTML = project.tasks.map(task => `<li>${task}</li>`).join('');

    // Tags
    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');

    // Gallery
    const gallery = document.getElementById('modalGallery');
    gallery.innerHTML = project.images.map(img =>
        `<img src="${img.src}" alt="${img.alt}" class="${img.contain ? 'contain' : ''}" onclick="openLightbox('${img.src}')">`
    ).join('');

    // Links
    const linksContainer = document.getElementById('modalLinks');
    if (project.links.length > 0) {
        linksContainer.innerHTML = project.links.map(link =>
            `<a href="${link.url}" target="_blank"><i class="${link.icon}"></i> ${link.text}</a>`
        ).join('');
    } else {
        linksContainer.innerHTML = '';
    }

    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Project Modal
function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Lightbox for images
function openLightbox(src) {
    let lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
            <img src="" alt="Preview">
        `;
        document.body.appendChild(lightbox);
    }
    lightbox.querySelector('img').src = src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
        closeLightbox();
    }
});

// Close modal on background click
document.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
        closeProjectModal();
    }
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Fade in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-card, .contact-card, .about-card, .timeline-item').forEach(el => {
    el.classList.add('fade-in');
    fadeInObserver.observe(el);
});

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .fade-in-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Skill bar animation
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.skill-card').forEach(card => {
    skillObserver.observe(card);
});

// Typing effect for tagline
const tagline = document.querySelector('.tagline');
if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    };
    setTimeout(typeWriter, 500);
}

// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
    });
}

// Add mobile menu styles
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
    @media (max-width: 768px) {
        .nav-links.mobile-open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            padding: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            gap: 16px;
        }
        .modal-content {
            margin: 10px;
            border-radius: 16px;
        }
        .modal-header, .modal-body {
            padding: 20px;
        }
        .modal-gallery {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(mobileStyle);

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link style
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-links a.active {
        color: var(--primary);
    }
    .nav-links a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeStyle);

// Parallax effect for hero section
document.addEventListener('mousemove', (e) => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const rect = hero.getBoundingClientRect();
    if (e.clientY > rect.bottom) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    const avatar = document.querySelector('.avatar-wrapper');
    if (avatar) {
        avatar.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
    }

    const highlights = document.querySelectorAll('.highlight-item');
    highlights.forEach((item, index) => {
        const factor = (index + 1) * 0.1;
        item.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
});

// Smooth counter animation for numbers
function animateCounter(element, target, duration = 2000) {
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

// Add floating particles to hero
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
    `;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 2;
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }

    hero.insertBefore(particleContainer, hero.firstChild);

    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatStyle);
}

createParticles();

// Magnetic button effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// Cursor glow effect
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
    opacity: 0;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

// Tilt effect for project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `
            perspective(1000px)
            rotateY(${x * 10}deg)
            rotateX(${-y * 10}deg)
            translateY(-12px)
            scale(1.02)
        `;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0) scale(1)';
    });
});

// Scroll progress indicator
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #8b5cf6, #d946ef);
    z-index: 10000;
    transition: width 0.1s;
    width: 0%;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
});
