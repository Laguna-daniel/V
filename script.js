// ============================================================
//  CONFIGURACIÓN ENTORNO 3D (OPTIMIZADO PARA MÓVIL)
// ============================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
const pixelRatio = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = isMobile ? 6 : 5.5;

const renderer = new THREE.WebGLRenderer({ 
    antialias: !isMobile, 
    alpha: true,
    powerPreference: "high-performance"
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(pixelRatio);
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
container.appendChild(renderer.domElement);

// ============================================================
//  LUCES
// ============================================================
const ambientLight = new THREE.AmbientLight(0xffffff, isMobile ? 0.5 : 0.4);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, isMobile ? 1.8 : 1.5);
mainLight.position.set(3, 5, 6);
if (!isMobile) mainLight.castShadow = true;
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x7a1fa2, isMobile ? 1 : 0.8);
fillLight.position.set(-3, 0, 4);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xff0055, isMobile ? 0.8 : 0.6);
rimLight.position.set(0, -2, -5);
scene.add(rimLight);

const backLight = new THREE.DirectionalLight(0x4a00e0, 0.4);
backLight.position.set(0, 0, -6);
scene.add(backLight);

// ============================================================
//  FONDO: ESTRELLAS (OPTIMIZADO)
// ============================================================
const starsCount = isMobile ? 2000 : 4000;
const starsGeometry = new THREE.BufferGeometry();
const positions = new Float32Array(starsCount * 3);
const colors = new Float32Array(starsCount * 3);
const sizes = new Float32Array(starsCount);

const palette = [
    new THREE.Color(0xff0055),
    new THREE.Color(0x7a1fa2),
    new THREE.Color(0x4a00e0),
    new THREE.Color(0xff6bcd),
    new THREE.Color(0xa855f7),
    new THREE.Color(0xffffff),
];

for (let i = 0; i < starsCount; i++) {
    const i3 = i * 3;
    const radius = 10 + Math.random() * 15;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    sizes[i] = 0.02 + Math.random() * (isMobile ? 0.08 : 0.12);
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const starMaterial = new THREE.PointsMaterial({
    size: isMobile ? 0.05 : 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
});

const starField = new THREE.Points(starsGeometry, starMaterial);
scene.add(starField);

// ============================================================
//  NEBULOSA (OPTIMIZADO)
// ============================================================
const nebulaCount = isMobile ? 400 : 800;
const nebulaGeo = new THREE.BufferGeometry();
const nebulaPos = new Float32Array(nebulaCount * 3);
const nebulaColors = new Float32Array(nebulaCount * 3);
for (let i = 0; i < nebulaCount; i++) {
    const i3 = i * 3;
    nebulaPos[i3] = (Math.random() - 0.5) * 40;
    nebulaPos[i3 + 1] = (Math.random() - 0.5) * 40;
    nebulaPos[i3 + 2] = (Math.random() - 0.5) * 40;
    const c = palette[Math.floor(Math.random() * 3)];
    nebulaColors[i3] = c.r * 0.3;
    nebulaColors[i3 + 1] = c.g * 0.3;
    nebulaColors[i3 + 2] = c.b * 0.3;
}
nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPos, 3));
nebulaGeo.setAttribute('color', new THREE.BufferAttribute(nebulaColors, 3));

const nebulaMat = new THREE.PointsMaterial({
    size: isMobile ? 0.05 : 0.08,
    vertexColors: true,
    transparent: true,
    opacity: isMobile ? 0.1 : 0.15,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
});
const nebula = new THREE.Points(nebulaGeo, nebulaMat);
scene.add(nebula);

// ============================================================
//  CARTA MEJORADA
// ============================================================
const cartaGroup = new THREE.Group();
scene.add(cartaGroup);

const textureLoader = new THREE.TextureLoader();
// En móvil usamos imágenes más pequeñas para mejor rendimiento
const imgSize = isMobile ? '200/300' : '400/600';
const txtMaluma = textureLoader.load(`https://picsum.photos/${imgSize}?random=1`);
const txtLeopardo = textureLoader.load(`https://picsum.photos/${imgSize}?random=2`);

// Material cristal
const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.0,
    roughness: 0.03,
    transparent: true,
    opacity: isMobile ? 0.6 : 0.7,
    clearcoat: isMobile ? 0.3 : 0.5,
    clearcoatRoughness: 0.2,
    envMapIntensity: isMobile ? 0.5 : 0.8,
    side: THREE.DoubleSide,
});

const matMaluma = new THREE.MeshPhysicalMaterial({
    map: txtMaluma,
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 0.2,
});

const matLeopardo = new THREE.MeshPhysicalMaterial({
    map: txtLeopardo,
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 0.2,
});

const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0x7a1fa2,
    metalness: 0.7,
    roughness: 0.15,
    emissive: 0x4a00e0,
    emissiveIntensity: isMobile ? 0.1 : 0.15,
    clearcoat: 0.3,
});

const panelGeom = new THREE.BoxGeometry(isMobile ? 1.1 : 1.3, isMobile ? 2.8 : 3.2, 0.05);

// Panel Izquierdo
const leftGroup = new THREE.Group();
const leftPanel = new THREE.Mesh(panelGeom, [glassMat, glassMat, glassMat, glassMat, matLeopardo, glassMat]);
leftPanel.position.x = isMobile ? -0.55 : -0.65;
leftPanel.castShadow = !isMobile;
leftGroup.add(leftPanel);

const frameLeft = new THREE.Mesh(
    new THREE.BoxGeometry(isMobile ? 0.85 : 1.0, isMobile ? 2.4 : 2.8, 0.06), 
    frameMat
);
frameLeft.position.set(isMobile ? -0.55 : -0.65, 0, 0.03);
leftGroup.add(frameLeft);

// Esquinas doradas (solo en desktop para rendimiento)
if (!isMobile) {
    const cornerMat = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0xffd700,
        emissiveIntensity: 0.05,
    });
    for (let y of [-1.3, 1.3]) {
        for (let x of [-1.05, -0.25]) {
            const corner = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), cornerMat);
            corner.position.set(x, y, 0.04);
            leftGroup.add(corner);
        }
    }
}

leftGroup.position.x = 0;
cartaGroup.add(leftGroup);

// Panel Derecho
const rightGroup = new THREE.Group();
const rightPanel = new THREE.Mesh(panelGeom, [glassMat, glassMat, glassMat, glassMat, matMaluma, glassMat]);
rightPanel.position.x = isMobile ? 0.55 : 0.65;
rightPanel.castShadow = !isMobile;
rightGroup.add(rightPanel);

const frameRight = new THREE.Mesh(
    new THREE.BoxGeometry(isMobile ? 0.85 : 1.0, isMobile ? 2.4 : 2.8, 0.06), 
    frameMat
);
frameRight.position.set(isMobile ? 0.55 : 0.65, 0, 0.03);
rightGroup.add(frameRight);

if (!isMobile) {
    const cornerMat = new THREE.MeshPhysicalMaterial({
        color: 0xffd700,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0xffd700,
        emissiveIntensity: 0.05,
    });
    for (let y of [-1.3, 1.3]) {
        for (let x of [0.25, 1.05]) {
            const corner = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), cornerMat);
            corner.position.set(x, y, 0.04);
            rightGroup.add(corner);
        }
    }
}

rightGroup.position.x = 0;
cartaGroup.add(rightGroup);

// ============================================================
//  CORAZÓN MEJORADO
// ============================================================
const heartShape = new THREE.Shape();
heartShape.moveTo(0, 0.25);
heartShape.bezierCurveTo(0, 0.25, 0.2, 0.6, 0.5, 0.6);
heartShape.bezierCurveTo(0.9, 0.6, 0.9, 0.25, 0.9, 0.25);
heartShape.bezierCurveTo(0.9, -0.1, 0.45, -0.5, 0, -0.8);
heartShape.bezierCurveTo(-0.45, -0.5, -0.9, -0.1, -0.9, 0.25);
heartShape.bezierCurveTo(-0.9, 0.25, -0.9, 0.6, -0.5, 0.6);
heartShape.bezierCurveTo(-0.2, 0.6, 0, 0.25, 0, 0.25);

const extrudeSettings = {
    depth: 0.04,
    bevelEnabled: true,
    bevelSegments: isMobile ? 3 : 6,
    steps: isMobile ? 1 : 2,
    bevelSize: 0.04,
    bevelThickness: 0.04,
};

const heartMat = new THREE.MeshPhysicalMaterial({
    color: 0xff0055,
    emissive: 0xff0055,
    emissiveIntensity: isMobile ? 0.3 : 0.5,
    roughness: 0.15,
    metalness: 0.4,
    clearcoat: isMobile ? 0.4 : 0.6,
    clearcoatRoughness: 0.2,
});

const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape, extrudeSettings), heartMat);
const heartScale = isMobile ? 0.3 : 0.35;
heart.scale.set(heartScale, heartScale, heartScale);
heart.rotation.z = Math.PI;
heart.position.set(0, 0, 0.06);
cartaGroup.add(heart);

// Glow esfera (más sutil en móvil)
const glowSphere = new THREE.Mesh(
    new THREE.SphereGeometry(isMobile ? 0.3 : 0.4, isMobile ? 12 : 20, isMobile ? 12 : 20),
    new THREE.MeshBasicMaterial({
        color: 0xff0055,
        transparent: true,
        opacity: isMobile ? 0.08 : 0.12,
        blending: THREE.AdditiveBlending,
    })
);
glowSphere.position.set(0, 0, -0.1);
cartaGroup.add(glowSphere);

// Anillo (solo desktop para rendimiento)
let ring = null;
if (!isMobile) {
    const ringGeo = new THREE.RingGeometry(0.3, 0.35, 32);
    const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff0055,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
    });
    ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 0, 0.02);
    ring.scale.set(0.8, 0.8, 0.8);
    cartaGroup.add(ring);
}

// ============================================================
//  CONFETTI (Optimizado para móvil)
// ============================================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff0055', '#7a1fa2', '#4a00e0', '#ff6bcd', '#a855f7', '#ffd700', '#00ff88', '#ff3366'];
    const count = isMobile ? 40 : 80;
    
    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const size = isMobile ? 4 + Math.random() * 6 : 6 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2 + Math.random() * 3;
        const rotation = Math.random() * 720;
        const shape = Math.random() > 0.5 ? '50%' : '2px';

        piece.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${shape};
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            transform: rotate(${rotation}deg);
            box-shadow: 0 0 15px ${color}30;
            will-change: transform, opacity;
        `;
        container.appendChild(piece);

        setTimeout(() => {
            if (piece.parentNode) piece.remove();
        }, (delay + duration) * 1000 + 500);
    }
}

// ============================================================
//  INTERACCIÓN (Mouse + Táctil)
// ============================================================
let mouseX = 0,
    mouseY = 0;
let touchX = 0,
    touchY = 0;
let isOpen = false;
const glassOverlay = document.getElementById('glass-overlay');

// Mouse events
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

// Touch events
window.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (touch) {
        touchX = (touch.clientX / window.innerWidth) * 2 - 1;
        touchY = -(touch.clientY / window.innerHeight) * 2 + 1;
    }
}, { passive: true });

window.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch && !isOpen) {
        touchX = (touch.clientX / window.innerWidth) * 2 - 1;
        touchY = -(touch.clientY / window.innerHeight) * 2 + 1;
        checkClick(touch.clientX, touch.clientY);
    }
}, { passive: true });

// Raycaster para detección de clics/taps
const raycaster = new THREE.Raycaster();
const clickPos = new THREE.Vector2();

function checkClick(clientX, clientY) {
    if (isOpen) return;
    
    clickPos.x = (clientX / window.innerWidth) * 2 - 1;
    clickPos.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(clickPos, camera);

    const hits = raycaster.intersectObjects(cartaGroup.children, true);
    if (hits.length > 0) {
        openCard();
    }
}

// Click mouse
window.addEventListener('click', (e) => {
    if (isOpen) return;
    checkClick(e.clientX, e.clientY);
});

// ============================================================
//  APERTURA DE CARTA (¡EL ESPECTÁCULO!)
// ============================================================
function openCard() {
    if (isOpen) return;
    isOpen = true;
    
    const hint = document.getElementById('click-hint');
    hint.style.opacity = '0';

    // === 1. OVERLAY DE VIDRIO ===
    glassOverlay.classList.add('active');

    // === 2. CONFETTI (con delay para móvil) ===
    setTimeout(() => {
        createConfetti();
        setTimeout(createConfetti, isMobile ? 1000 : 800);
        setTimeout(createConfetti, isMobile ? 2000 : 1600);
    }, isMobile ? 600 : 400);

    // === 3. CORAZÓN DESAPARECE ===
    gsap.to(heart.scale, { 
        x: 0, y: 0, z: 0, 
        duration: isMobile ? 0.5 : 0.6, 
        ease: 'back.in(2)' 
    });
    gsap.to(glowSphere.scale, { 
        x: 0, y: 0, z: 0, 
        duration: isMobile ? 0.5 : 0.6, 
        ease: 'back.in(2)' 
    });
    if (ring) {
        gsap.to(ring.scale, { x: 0, y: 0, z: 0, duration: 0.5, ease: 'back.in(1.5)' });
    }

    // === 4. APERTURA DE PANELES ===
    gsap.to(leftGroup.rotation, {
        y: -Math.PI + 0.3,
        duration: isMobile ? 2.8 : 3,
        ease: 'elastic.out(1, 0.4)',
        delay: 0.2,
    });
    gsap.to(rightGroup.rotation, {
        y: Math.PI - 0.3,
        duration: isMobile ? 2.8 : 3,
        ease: 'elastic.out(1, 0.4)',
        delay: 0.2,
    });

    // === 5. ACERCAR CARTA ===
    gsap.to(cartaGroup.position, {
        z: isMobile ? 2.2 : 1.8,
        duration: isMobile ? 2.2 : 2.5,
        ease: 'power3.out',
        delay: 0.1,
    });
    gsap.to(cartaGroup.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: isMobile ? 1.8 : 2,
        ease: 'power3.out',
        delay: 0.1,
    });

    // === 6. EFECTO DE LUZ ===
    setTimeout(() => {
        glassOverlay.style.boxShadow = `
            0 30px 80px rgba(0,0,0,0.9),
            inset 0 1px 0 rgba(255,255,255,0.1),
            0 0 120px rgba(168,85,247,0.2),
            0 0 200px rgba(255,0,85,0.08)
        `;
    }, 300);

    // === 7. MOSTRAR PIROPO ===
    setTimeout(() => {
        document.getElementById('piropo').classList.add('visible');
    }, isMobile ? 1800 : 1500);

    // === 8. VIBRACIÓN (si está disponible) ===
    if (navigator.vibrate) {
        navigator.vibrate(30);
    }
}

// ============================================================
//  LATIDO DEL CORAZÓN
// ============================================================
function heartbeat() {
    if (!isOpen) {
        const time = Date.now() * 0.003;
        const beat = Math.sin(time) * 0.04 + 1;
        const beatGlow = Math.sin(time) * 0.08 + 1;

        heart.scale.set(heartScale * beat, heartScale * beat, heartScale * beat);
        glowSphere.scale.set(beatGlow, beatGlow, beatGlow);
        glowSphere.material.opacity = (isMobile ? 0.06 : 0.1) + Math.sin(time) * (isMobile ? 0.03 : 0.06);

        if (ring) {
            const ringPulse = Math.sin(time * 1.5) * 0.05 + 0.95;
            ring.scale.set(0.8 * ringPulse, 0.8 * ringPulse, 0.8 * ringPulse);
            ring.material.opacity = 0.15 + Math.sin(time * 1.5) * 0.1;
            ring.rotation.z += 0.01;
        }
    }
    requestAnimationFrame(heartbeat);
}
heartbeat();

// ============================================================
//  BUCLE PRINCIPAL
// ============================================================
function animate() {
    requestAnimationFrame(animate);

    starField.rotation.y += 0.0002;
    starField.rotation.x += 0.00005;
    nebula.rotation.y += 0.0003;
    nebula.rotation.x += 0.0001;

    if (!isOpen) {
        // Usar touch o mouse según disponibilidad
        const currentX = 'ontouchstart' in window ? touchX : mouseX;
        const currentY = 'ontouchstart' in window ? touchY : mouseY;
        
        const targetX = currentX * (isMobile ? 1.5 : 1.8);
        const targetY = currentY * (isMobile ? 1.2 : 1.4);
        const speed = isMobile ? 0.06 : 0.04;
        
        cartaGroup.position.x += (targetX - cartaGroup.position.x) * speed;
        cartaGroup.position.y += (targetY - cartaGroup.position.y) * speed;

        cartaGroup.rotation.y += (currentX * (isMobile ? 0.3 : 0.5) - cartaGroup.rotation.y) * speed;
        cartaGroup.rotation.x += (-currentY * (isMobile ? 0.3 : 0.5) - cartaGroup.rotation.x) * speed;

        cartaGroup.position.y += Math.sin(Date.now() * 0.0012) * (isMobile ? 0.0015 : 0.002);
    }

    renderer.render(scene, camera);
}

animate();

// ============================================================
//  RESPONSIVE Y REINICIO
// ============================================================
function handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', () => {
    setTimeout(handleResize, 300);
});

// ============================================================
//  CARGA INICIAL
// ============================================================
window.addEventListener('load', () => {
    // Ocultar pantalla de carga
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 800);

    // Animación de entrada
    cartaGroup.scale.set(0.7, 0.7, 0.7);
    cartaGroup.rotation.x = 0.1;
    gsap.to(cartaGroup.scale, { 
        x: 1, y: 1, z: 1, 
        duration: isMobile ? 1 : 1.2, 
        ease: 'elastic.out(1, 0.5)' 
    });
    gsap.to(cartaGroup.rotation, { 
        x: 0, 
        duration: isMobile ? 0.8 : 1, 
        ease: 'power3.out' 
    });
});

// ============================================================
//  PREVENIR SCROLL EN MÓVIL
// ============================================================
document.addEventListener('touchmove', (e) => {
    if (e.target === document.body) {
        e.preventDefault();
    }
}, { passive: false });