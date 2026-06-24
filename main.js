/**
 * VERTEX INFRATECH
 * Core Interactive Scripts (Three.js, GSAP, Leaflet, Sliders, Forms)
 * Est. 2022
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Register GSAP ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Init sections
  initMobileNav();
  initHeaderScroll();
  initHeroCanvas();
  initOneRoofCanvas();
  initGsapAnimations();
  initStatsCounters();
  initPortfolioFilter();
  initBeforeAfterSlider();
  initTestimonialsSlider();
  initLeafletMap();
  initContactForm();
  initMicroInteractions();
});

/* ==========================================================================
   1. MOBILE NAV & OVERLAY
   ========================================================================== */
function initMobileNav() {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openMenu() {
    mobileNav.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ==========================================================================
   2. HEADER SCROLL STATE
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Navigation Link on Scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   3D BRAND LOGO GENERATOR (Three.js)
   ========================================================================== */
function create3DLogo(isHero = true) {
  const logoGroup = new THREE.Group();

  // Left leg shape
  const leftLegShape = new THREE.Shape();
  leftLegShape.moveTo(-3, 2);
  leftLegShape.lineTo(-1.2, 2);
  leftLegShape.lineTo(0.3, -2);
  leftLegShape.lineTo(-1.5, -2);
  leftLegShape.closePath();

  // Middle orange wedge shape
  const orangeWedgeShape = new THREE.Shape();
  orangeWedgeShape.moveTo(-0.9, 2);
  orangeWedgeShape.lineTo(0.9, 2);
  orangeWedgeShape.lineTo(0.2, 0.25);
  orangeWedgeShape.lineTo(-1.6, 0.25);
  orangeWedgeShape.closePath();

  // Right leg shape
  const rightLegShape = new THREE.Shape();
  rightLegShape.moveTo(1.2, 2);
  rightLegShape.lineTo(3, 2);
  rightLegShape.lineTo(1.5, -2);
  rightLegShape.lineTo(-0.3, -2);
  rightLegShape.closePath();

  // Extrude Settings
  const extrudeSettings = {
    depth: 0.5,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.05
  };

  // Materials
  const charcoalMat = new THREE.MeshPhysicalMaterial({
    color: 0x222A36,
    metalness: 0.8,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
  });

  const orangeMat = new THREE.MeshPhysicalMaterial({
    color: 0xF2641F,
    metalness: 0.8,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    emissive: 0xF2641F,
    emissiveIntensity: isHero ? 0.35 : 0.7
  });

  const buildingMat = new THREE.MeshBasicMaterial({
    color: 0xFFFFFF,
    transparent: true,
    opacity: 0.95
  });

  // Create Meshes
  const leftLegGeom = new THREE.ExtrudeGeometry(leftLegShape, extrudeSettings);
  const leftLegMesh = new THREE.Mesh(leftLegGeom, charcoalMat);
  leftLegMesh.position.z = -0.25;
  logoGroup.add(leftLegMesh);

  const orangeWedgeGeom = new THREE.ExtrudeGeometry(orangeWedgeShape, extrudeSettings);
  const orangeWedgeMesh = new THREE.Mesh(orangeWedgeGeom, orangeMat);
  orangeWedgeMesh.position.z = -0.25;
  logoGroup.add(orangeWedgeMesh);

  const rightLegGeom = new THREE.ExtrudeGeometry(rightLegShape, extrudeSettings);
  const rightLegMesh = new THREE.Mesh(rightLegGeom, charcoalMat);
  rightLegMesh.position.z = -0.25;
  logoGroup.add(rightLegMesh);

  // Building overlay (only on the left leg front face)
  // Building 1 (leftmost, tall)
  const b1Geom = new THREE.BoxGeometry(0.3, 1.2, 0.02);
  const b1Mesh = new THREE.Mesh(b1Geom, buildingMat);
  b1Mesh.position.set(-1.6, -0.6, 0.28);
  logoGroup.add(b1Mesh);

  // Building 2 (middle, taller, angled roof)
  const b2Shape = new THREE.Shape();
  b2Shape.moveTo(-0.17, -0.7);
  b2Shape.lineTo(-0.17, 0.5);
  b2Shape.lineTo(0.17, 0.7);
  b2Shape.lineTo(0.17, -0.7);
  b2Shape.closePath();

  const b2Extrude = { depth: 0.02, bevelEnabled: false };
  const b2Geom = new THREE.ExtrudeGeometry(b2Shape, b2Extrude);
  const b2Mesh = new THREE.Mesh(b2Geom, buildingMat);
  b2Mesh.position.set(-1.18, -0.1, 0.27);
  logoGroup.add(b2Mesh);

  // Building 3 (rightmost, shorter)
  const b3Geom = new THREE.BoxGeometry(0.3, 0.8, 0.02);
  const b3Mesh = new THREE.Mesh(b3Geom, buildingMat);
  b3Mesh.position.set(-0.8, -0.8, 0.28);
  logoGroup.add(b3Mesh);

  return logoGroup;
}

/* ==========================================================================
   3. HERO SECTION 3D CANVAS (Three.js)
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  // Renderer Setup
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  
  // Camera Setup
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 5, 20);
  camera.lookAt(0, 0, 0);

  // Group container
  const heroGroup = new THREE.Group();
  scene.add(heroGroup);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
  scene.add(ambientLight);

  const orangeLight = new THREE.PointLight(0xF2641F, 8, 30);
  orangeLight.position.set(0, 2, 2);
  scene.add(orangeLight);

  const dirLight = new THREE.DirectionalLight(0x2B3340, 2);
  dirLight.position.set(5, 15, 5);
  scene.add(dirLight);

  // Procedural low-poly city skyline
  const buildings = [];
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1E2530,
    metalness: 0.9,
    roughness: 0.1,
    transmission: 0.6,
    thickness: 1.2,
    transparent: true,
    opacity: 0.85,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
  });

  const citySize = 12;
  const numBuildings = 20;

  for (let i = 0; i < numBuildings; i++) {
    const width = 1 + Math.random() * 1.5;
    const height = 3 + Math.random() * 7;
    const depth = 1 + Math.random() * 1.5;
    
    const geom = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geom, glassMaterial);
    
    // Position buildings on a grid around center
    const theta = (i / numBuildings) * Math.PI * 2;
    const radius = 2.5 + Math.random() * 4.5;
    
    mesh.position.x = Math.cos(theta) * radius;
    mesh.position.z = Math.sin(theta) * radius;
    mesh.position.y = height / 2 - 3; // Shift bottom down
    
    heroGroup.add(mesh);
    buildings.push(mesh);
  }

  // Glowing 3D brand logo symbol at center
  const chevronGroup = create3DLogo(true);
  chevronGroup.position.set(0, 0.5, 0); // Float slightly up
  heroGroup.add(chevronGroup);

  // Background drifting geometry
  const particleGroup = new THREE.Group();
  scene.add(particleGroup);

  const wireframeMaterial = new THREE.MeshBasicMaterial({
    color: 0x8A93A3,
    wireframe: true,
    transparent: true,
    opacity: 0.08
  });

  const orangeGlassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xF2641F,
    transparent: true,
    opacity: 0.15,
    roughness: 0.1,
    transmission: 0.9
  });

  const driftObjects = [];

  for (let k = 0; k < 15; k++) {
    let geom;
    let mat = wireframeMaterial;
    
    const randType = Math.random();
    if (randType < 0.4) {
      geom = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    } else if (randType < 0.7) {
      geom = new THREE.TetrahedronGeometry(1.2);
      mat = orangeGlassMaterial;
    } else {
      geom = new THREE.OctahedronGeometry(1);
    }

    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 15 - 5
    );
    
    mesh.userData = {
      rotX: (Math.random() - 0.5) * 0.005,
      rotY: (Math.random() - 0.5) * 0.005,
      speedY: (Math.random() - 0.5) * 0.003
    };

    particleGroup.add(mesh);
    driftObjects.push(mesh);
  }

  // Mouse Interaction (Parallax)
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.01;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.01;
  });

  // Resize handler
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Animation Loop
  const clock = new THREE.Clock();
  
  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate skyline and V centerpiece
    heroGroup.rotation.y = elapsedTime * 0.04;
    chevronGroup.rotation.y = -elapsedTime * 0.08;
    
    // Pulse light
    orangeLight.intensity = 6 + Math.sin(elapsedTime * 2.5) * 2.5;

    // Drifting particles animation
    driftObjects.forEach(obj => {
      obj.rotation.x += obj.userData.rotX;
      obj.rotation.y += obj.userData.rotY;
      obj.position.y += obj.userData.speedY;
      
      // Wrap around bounds
      if (obj.position.y > 15) obj.position.y = -15;
      if (obj.position.y < -15) obj.position.y = 15;
    });

    // Parallax effect (lerp camera position based on mouse)
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;
    
    camera.position.x = targetX * 1.5;
    camera.position.y = 5 + (targetY * -1);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   4. ONE ROOF HIGHLIGHT 3D CANVAS (Three.js)
   ========================================================================== */
function initOneRoofCanvas() {
  const canvas = document.getElementById('oneRoofCanvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 4, 12);
  camera.lookAt(0, 0, 0);

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambient);

  const directional = new THREE.DirectionalLight(0xffffff, 0.7);
  directional.position.set(5, 10, 3);
  scene.add(directional);

  const pointOrange = new THREE.PointLight(0xF2641F, 5, 15);
  pointOrange.position.set(0, 0.5, 0);
  scene.add(pointOrange);

  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // --- MODEL CREATION ---
  // Left half = Civil/Architecture (Solid + Wireframe)
  // Right half = Electrical (Nodes + Glowing wires)
  
  const houseGroup = new THREE.Group();
  mainGroup.add(houseGroup);

  // 1. Civil House Base (Box)
  const baseWidth = 3;
  const baseHeight = 2;
  const baseDepth = 3;
  const baseGeom = new THREE.BoxGeometry(baseWidth, baseHeight, baseDepth);

  // 2. Civil Roof (Prism)
  const roofGeom = new THREE.ConeGeometry(2.3, 1.5, 4);
  roofGeom.rotateY(Math.PI / 4); // Align square base of cone
  
  // Left Side (Civil Construction Representation)
  // We use clipping planes to split the model in half down x=0!
  const localPlanes = [
    new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0) // Keep left side only (x < 0)
  ];
  
  const slateMaterial = new THREE.MeshStandardMaterial({
    color: 0x2B3340,
    roughness: 0.5,
    metalness: 0.2,
    clippingPlanes: localPlanes,
    clipShadows: true,
    side: THREE.DoubleSide
  });

  const baseMeshLeft = new THREE.Mesh(baseGeom, slateMaterial);
  baseMeshLeft.position.y = baseHeight / 2;
  houseGroup.add(baseMeshLeft);

  const roofMeshLeft = new THREE.Mesh(roofGeom, slateMaterial);
  roofMeshLeft.position.y = baseHeight + 0.75;
  houseGroup.add(roofMeshLeft);

  // Wireframe overlays for Left Side
  const wireMatLeft = new THREE.MeshBasicMaterial({
    color: 0x8A93A3,
    wireframe: true,
    clippingPlanes: localPlanes,
    side: THREE.DoubleSide
  });
  const baseWireLeft = new THREE.Mesh(baseGeom, wireMatLeft);
  baseWireLeft.position.y = baseHeight / 2;
  baseWireLeft.scale.set(1.002, 1.002, 1.002);
  houseGroup.add(baseWireLeft);

  const roofWireLeft = new THREE.Mesh(roofGeom, wireMatLeft);
  roofWireLeft.position.y = baseHeight + 0.75;
  roofWireLeft.scale.set(1.002, 1.002, 1.002);
  houseGroup.add(roofWireLeft);

  // Right Side (Electrical Infrastructure Representation)
  // We place a glowing electrical network on the right side (x > 0)
  const rightPlane = [
    new THREE.Plane(new THREE.Vector3(1, 0, 0), 0) // Keep right side only (x > 0)
  ];

  const wireMatRight = new THREE.MeshBasicMaterial({
    color: 0xF2641F,
    wireframe: true,
    clippingPlanes: rightPlane,
    transparent: true,
    opacity: 0.35
  });

  const baseWireRight = new THREE.Mesh(baseGeom, wireMatRight);
  baseWireRight.position.y = baseHeight / 2;
  houseGroup.add(baseWireRight);

  const roofWireRight = new THREE.Mesh(roofGeom, wireMatRight);
  roofWireRight.position.y = baseHeight + 0.75;
  houseGroup.add(roofWireRight);

  // Glowing nodes (Vertices) on the right side
  const nodeGeom = new THREE.SphereGeometry(0.08, 8, 8);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0xFF8A3D });
  
  // Define key vertex positions of base and roof
  const nodeCoords = [
    [1.5, 0, 1.5], [1.5, 0, -1.5], [1.5, 2, 1.5], [1.5, 2, -1.5], [0, 2, 1.5], [0, 2, -1.5],
    [1.5, 1, 0], [1.5, 2, 0], [0.75, 2.75, 0.75], [0.75, 2.75, -0.75], [0, 3.5, 0]
  ];

  nodeCoords.forEach(coords => {
    // Only place on the right side or center
    if (coords[0] >= 0) {
      const node = new THREE.Mesh(nodeGeom, nodeMat);
      node.position.set(coords[0], coords[1], coords[2]);
      houseGroup.add(node);
    }
  });

  // Glowing 3D brand logo symbol at center intersection
  const centerVGroup = create3DLogo(false);
  centerVGroup.scale.set(0.35, 0.35, 0.35); // Scale down to fit the house merging point
  centerVGroup.position.set(0, 1.2, 1.6); // Float in front at merge center
  mainGroup.add(centerVGroup);

  // Enable renderer clipping
  renderer.localClippingEnabled = true;

  // Resize handler
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Anim
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotate main group
    mainGroup.rotation.y = elapsedTime * 0.15;
    
    // Float and rotate center V logo
    centerVGroup.position.y = 1.2 + Math.sin(elapsedTime * 3) * 0.1;
    centerVGroup.rotation.y = elapsedTime * 0.6; // Spin!

    // Pulse node lights
    pointOrange.intensity = 4 + Math.sin(elapsedTime * 4) * 2;

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   5. GSAP SCROLL-TRIGGERED ANIMATIONS
   ========================================================================== */
function initGsapAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Fallback: simple CSS scroll detection if GSAP CDN fails
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-up-element').forEach(el => {
      observer.observe(el);
    });
    return;
  }

  // Fade Up Elements
  gsap.utils.toArray('.animate-on-scroll').forEach(element => {
    gsap.fromTo(element, 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none"
        }
      }
    );
  });

  // Staggered grids
  gsap.utils.toArray('.stagger-grid').forEach(grid => {
    const children = grid.children;
    gsap.fromTo(children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power1.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%"
        }
      }
    );
  });

  // Parallax backdrop shapes
  gsap.to('.drift-bg-shape', {
    yPercent: -20,
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      scrub: true
    }
  });
}

/* ==========================================================================
   6. STATS COUNTER UP
   ========================================================================== */
function initStatsCounters() {
  const statItems = document.querySelectorAll('.stat-number');
  
  statItems.forEach(item => {
    const target = parseInt(item.getAttribute('data-target'), 10);
    const suffix = item.getAttribute('data-suffix') || '';
    
    // Set text to 0 initially
    item.textContent = "0" + suffix;

    const counterObj = { value: 0 };
    
    if (typeof gsap !== 'undefined') {
      gsap.to(counterObj, {
        value: target,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 90%"
        },
        onUpdate: () => {
          item.textContent = Math.floor(counterObj.value) + suffix;
        }
      });
    } else {
      // Fallback native intersection observer + setInterval
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            let current = 0;
            const step = target / 50;
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                item.textContent = target + suffix;
                clearInterval(timer);
              } else {
                item.textContent = Math.floor(current) + suffix;
              }
            }, 30);
            observer.unobserve(item);
          }
        });
      }, { threshold: 0.5 });
      observer.observe(item);
    }
  });
}

/* ==========================================================================
   7. PORTFOLIO FILTER & LIGHTBOX
   ========================================================================== */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  const compareWrapper = document.querySelector('.renovation-compare-wrap');

  if (!portfolioCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          // Anim fade-in
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });

      // Show/Hide before-after slider for renovations
      if (compareWrapper) {
        if (filter === 'all' || filter === 'renovation') {
          compareWrapper.style.display = 'block';
          setTimeout(() => { compareWrapper.style.opacity = '1'; }, 10);
        } else {
          compareWrapper.style.opacity = '0';
          setTimeout(() => { compareWrapper.style.display = 'none'; }, 300);
        }
      }
    });
  });

  // Lightbox View
  const lightbox = document.getElementById('portfolioLightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-content') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (lightbox && lightboxImg) {
    portfolioCards.forEach(card => {
      card.addEventListener('click', () => {
        const imgSrc = card.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });

    lightboxClose.addEventListener('click', () => {
      lightbox.style.display = 'none';
      document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }
}

/* ==========================================================================
   8. BEFORE/AFTER RENOVATION SLIDER
   ========================================================================== */
function initBeforeAfterSlider() {
  const container = document.querySelector('.renovation-slider-container');
  const afterImage = document.querySelector('.image-after');
  const handle = document.querySelector('.slider-handle');

  if (!container || !afterImage || !handle) return;

  let isDragging = false;

  function setSliderWidth(xPosition) {
    const rect = container.getBoundingClientRect();
    let x = xPosition - rect.left;
    
    // Boundary check
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    
    const percentage = (x / rect.width) * 100;
    afterImage.style.width = percentage + '%';
    handle.style.left = percentage + '%';
  }

  function onMove(e) {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setSliderWidth(clientX);
  }

  function startDragging() {
    isDragging = true;
  }

  function stopDragging() {
    isDragging = false;
  }

  // Mouse Events
  handle.addEventListener('mousedown', startDragging);
  window.addEventListener('mouseup', stopDragging);
  window.addEventListener('mousemove', onMove);

  // Touch Events (Mobile)
  handle.addEventListener('touchstart', startDragging);
  window.addEventListener('touchend', stopDragging);
  window.addEventListener('touchmove', onMove);

  // Center on init
  setSliderWidth(container.getBoundingClientRect().width / 2 + container.getBoundingClientRect().left);
}

/* ==========================================================================
   9. TESTIMONIALS SLIDER
   ========================================================================== */
function initTestimonialsSlider() {
  const track = document.querySelector('.testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const btnPrev = document.querySelector('.testimonials-nav-btn.prev');
  const btnNext = document.querySelector('.testimonials-nav-btn.next');

  if (!track || !cards.length) return;

  let currentIndex = 0;
  const cardCount = cards.length;

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  function slideNext() {
    currentIndex = (currentIndex + 1) % cardCount;
    updateSlider();
  }

  function slidePrev() {
    currentIndex = (currentIndex - 1 + cardCount) % cardCount;
    updateSlider();
  }

  if (btnNext) btnNext.addEventListener('click', slideNext);
  if (btnPrev) btnPrev.addEventListener('click', slidePrev);

  // Auto Play Slider
  let autoPlayTimer = setInterval(slideNext, 6000);

  // Reset auto play on manual action
  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(slideNext, 6000);
  }

  if (btnNext) btnNext.addEventListener('click', resetAutoPlay);
  if (btnPrev) btnPrev.addEventListener('click', resetAutoPlay);
}

/* ==========================================================================
   10. LEAFLET DARK THEMED MAP
   ========================================================================== */
function initLeafletMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  // Vertex Location: Latitude 13.106826, Longitude 77.546965
  const lat = 13.106826;
  const lng = 77.546965;
  const zoomLevel = 14;

  // Initialize Map
  const map = L.map('map', {
    scrollWheelZoom: false, // Prevent zoom on page scroll
    zoomControl: true
  }).setView([lat, lng], zoomLevel);

  // Add CartoDB Dark Matter tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors &copy; <a href=\"https://carto.com/attributions\">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }).addTo(map);

  // Custom pulsing orange pin icon
  const customPin = L.divIcon({
    className: 'custom-leaflet-marker',
    html: '<div class="pulsing-pin"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });

  // Add Marker
  const marker = L.marker([lat, lng], { icon: customPin }).addTo(map);

  // Add Popup Info with direct Google Maps directions redirect link
  marker.bindPopup(`
    <div style="background-color:#2B3340; color:#FFF; font-family:'Space Grotesk', sans-serif; font-size:12px; padding:5px 8px; border-radius:4px; border:1px solid rgba(255,255,255,0.08); text-align:center;">
      <strong style="color:#F2641F; font-size:13px; text-transform:uppercase;">Vertex Infratech</strong><br/>
      Vessandra, Karnataka 560064<br/>
      <a href="https://www.google.com/maps/search/?api=1&query=13.106826,77.546965" target="_blank" style="display:inline-block; margin-top:6px; color:#FF8A3D; font-weight:700; text-decoration:underline;">Get Directions</a>
    </div>
  `).openPopup();
}

/* ==========================================================================
   11. CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toastMsg');

  if (!form || !toast) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Read Fields
    const name = document.getElementById('formName').value.trim();
    const phone = document.getElementById('formPhone').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const projectType = document.getElementById('formProjectType').value;
    const message = document.getElementById('formMessage').value.trim();

    // Basic Validations
    if (!name || !phone || !email || !projectType) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    // Phone Format Validation (simple 10 digit)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/[^0-9]/g, ""))) {
      showToast("Please enter a valid 10-digit phone number.", "error");
      return;
    }

    // Simulated API send success
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    setTimeout(() => {
      showToast("Thank you! Your inquiry has been sent successfully. We will get in touch shortly.", "success");
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });

  function showToast(text, type) {
    toast.textContent = text;
    if (type === "error") {
      toast.style.borderLeftColor = "#f44336";
    } else {
      toast.style.borderLeftColor = "var(--accent-orange)";
    }
    
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
}

/* ==========================================================================
   12. MICRO-INTERACTIONS & 3D TILT EFFECT
   ========================================================================== */
function initMicroInteractions() {
  const tiltCards = document.querySelectorAll('.glass-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside element
      const y = e.clientY - rect.top;  // y position inside element
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles (max 8 degrees tilt)
      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}
