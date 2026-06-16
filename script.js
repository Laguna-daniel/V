// ============================================================
//  CONFIGURACIÓN ENTORNO 3D
// ============================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5.5;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
container.appendChild(renderer.domElement);

// ============================================================
//  LUCES
// ============================================================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
mainLight.position.set(3, 5, 6);
mainLight.castShadow = true;
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x7a1fa2, 0.8);
fillLight.position.set(-3, 0, 4);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xff0055, 0.6);
rimLight.position.set(0, -2, -5);
scene.add(rimLight);

const backLight = new THREE.DirectionalLight(0x4a00e0, 0.4);
backLight.position.set(0, 0, -6);
scene.add(backLight);

// ============================================================
//  FONDO: ESTRELLAS MEJORADAS
// ============================================================
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 4000;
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

    sizes[i] = 0.02 + Math.random() * 0.12;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const starMaterial = new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
});

const starField = new THREE.Points(starsGeometry, starMaterial);
scene.add(starField);

// ============================================================
//  PARTÍCULAS FLOTANTES (NEBULOSA)
// ============================================================
const nebulaGeo = new THREE.BufferGeometry();
const nebulaCount = 800;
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
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.15,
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
// Usa tus propias imágenes o estas de ejemplo
const txtMaluma = textureLoader.load('https://picsum.photos/400/600?random=1');
const txtLeopardo = textureLoader.load('https://picsum.photos/400/600?random=2');

// Material cristal/glassmorphism
const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.0,
    roughness: 0.03,
    transparent: true,
    opacity: 0.7,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.8,
    side: THREE.DoubleSide,
    premultipliedAlpha: true,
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

// Borde decorativo
const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0x7a1fa2,
    metalness: 0.7,
    roughness: 0.15,
    emissive: 0x4a00e0,
    emissiveIntensity: 0.15,
    clearcoat: 0.3,
});

const panelGeom = new THREE.BoxGeometry(1.3, 3.2, 0.05);

// Panel Izquierdo
const leftGroup = new THREE.Group();
const leftPanel = new THREE.Mesh(panelGeom, [glassMat, glassMat, glassMat, glassMat, matLeopardo, glassMat]);
leftPanel.position.x = -0.65;
leftPanel.castShadow = true;
leftGroup.add(leftPanel);

// Marco
const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.8, 0.06), frameMat);
frameLeft.position.set(-0.65, 0, 0.03);
leftGroup.add(frameLeft);

// Detalles dorados en esquinas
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

leftGroup.position.x = 0;
cartaGroup.add(leftGroup);

// Panel Derecho
const rightGroup = new THREE.Group();
const rightPanel = new THREE.Mesh(panelGeom, [glassMat, glassMat, glassMat, glassMat, matMaluma, glassMat]);
rightPanel.position.x = 0.65;
rightPanel.castShadow = true;
rightGroup.add(rightPanel);

const frameRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.8, 0.06), frameMat);
frameRight.position.set(0.65, 0, 0.03);
rightGroup.add(frameRight);

// Detalles dorados
for (let y of [-1.3, 1.3]) {
    for (let x of [0.25, 1.05]) {
        const corner = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.08), cornerMat);
        corner.position.set(x, y, 0.04);
        rightGroup.add(corner);
    }
}

rightGroup.position.x = 0;
cartaGroup.add(rightGroup);

// ============================================================
//  CORAZÓN MEJORADO CON GLOW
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
    bevelSegments: 6,
    steps: 2,
    bevelSize: 0.04,
    bevelThickness: 0.04,
};

const heartMat = new THREE.MeshPhysicalMaterial({
    color: 0xff0055,
    emissive: 0xff0055,
    emissiveIntensity: 0.5,
    roughness: 0.15,
    metalness: 0.4,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
});

const heart = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape, extrudeSettings), heartMat);
heart.scale.set(0.35, 0.35, 0.35);
heart.rotation.z = Math.PI;
heart.position.set(0, 0, 0.06);
cartaGroup.add(heart);

// Glow esfera
const glowSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 20, 20),
    new THREE.MeshBasicMaterial({
        color: 0xff0055,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
    })
);
glowSphere.position.set(0, 0, -0.1);
cartaGroup.add(glowSphere);

// Anillo de luz alrededor del corazón
const ringGeo = new THREE.RingGeometry(0.3, 0.35, 32);
const ringMat = new THREE.MeshBasicMaterial({
    color: 0xff0055,
    transparent: true,
    opacity: 0.2,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
});
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.position.set(0, 0, 0.02);
ring.scale.set(0.8, 0.8, 0.8);
cartaGroup.add(ring);

// ============================================================
//  CONFETTI (JavaScript)
// ============================================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ff0055', '#7a1fa2', '#4a00e0', '#ff6bcd', '#a855f7', '#ffd700', '#00ff88'];
    const shapes = ['square', 'circle', 'triangle'];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        const size = 6 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2 + Math.random() * 3;
        const rotation = Math.random() * 720;

        piece.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: ${shape === 'circle' ? '50%' : shape === 'square' ? '2px' : '0'};
            clip-path: ${shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'};
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            transform: rotate(${rotation}deg);
            box-shadow: 0 0 10px ${color}40;
        `;
        container.appendChild(piece);

        // Limpiar después de la animación
        setTimeout(() => {
            piece.remove();
        }, (delay + duration) * 1000 + 500);
    }
}

// ============================================================
//  VARIABLES DE INTERACCIÓN
// ============================================================
let mouseX = 0,
    mouseY = 0;
let isOpen = false;
const glassOverlay = document.getElementById('glass-overlay');

// ============================================================
//  EVENTOS
// ============================================================
window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

const raycaster = new THREE.Raycaster();
const clickPos = new THREE.Vector2();

window.addEventListener('click', (e) => {
    if (isOpen) return;

    clickPos.x = (e.clientX / window.innerWidth) * 2 - 1;
    clickPos.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(clickPos, camera);

    const hits = raycaster.intersectObjects(cartaGroup.children, true);
    if (hits.length > 0) {
        openCard();
    }
});

// ============================================================
//  FUNCIÓN DE APERTURA (¡TODO EL ESPECTÁCULO!)
// ============================================================
function openCard() {
    isOpen = true;
    const hint = document.getElementById('click-hint');
    hint.style.opacity = '0';

    // === 1. OVERLAY DE VIDRIO ===
    glassOverlay.classList.add('active');

    // === 2. CONFETTI ===
    setTimeout(() => {
        createConfetti();
        // Confetti adicional en oleadas
        setTimeout(createConfetti, 800);
        setTimeout(createConfetti, 1600);
    }, 400);

    // === 3. CORAZÓN DESAPARECE ===
    gsap.to(heart.scale, { x: 0, y: 0, z: 0, duration: 0.6, ease: 'back.in(2)' });
    gsap.to(glowSphere.scale, { x: 0, y: 0, z: 0, duration: 0.6, ease: 'back.in(2)' });
    gsap.to(ring.scale, { x: 0, y: 0, z: 0, duration: 0.5, ease: 'back.in(1.5)' });

    // === 4. APERTURA DE PANELES (EFECTO RESORTE) ===
    gsap.to(leftGroup.rotation, {
        y: -Math.PI + 0.3,
        duration: 3,
        ease: 'elastic.out(1, 0.4)',
        delay: 0.2,
    });
    gsap.to(rightGroup.rotation, {
        y: Math.PI - 0.3,
        duration: 3,
        ease: 'elastic.out(1, 0.4)',
        delay: 0.2,
    });

    // === 5. ACERCAR CARTA ===
    gsap.to(cartaGroup.position, {
        z: 1.8,
        duration: 2.5,
        ease: 'power3.out',
        delay: 0.1,
    });
    gsap.to(cartaGroup.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2,
        ease: 'power3.out',
        delay: 0.1,
    });

    // === 6. EFECTO DE LUZ EN EL OVERLAY ===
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
    }, 1500);

    // === 8. EFECTO DE ONDA EN EL BORDE ===
    setTimeout(() => {
        document.querySelector('#glass-overlay::before').style.opacity = '1';
    }, 500);
}

// ============================================================
//  ANIMACIÓN DE LATIDO DEL CORAZÓN
// ============================================================
function heartbeat() {
    if (!isOpen) {
        const time = Date.now() * 0.003;
        const beat = Math.sin(time) * 0.04 + 1;
        const beatGlow = Math.sin(time) * 0.08 + 1;

        heart.scale.set(0.35 * beat, 0.35 * beat, 0.35 * beat);
        glowSphere.scale.set(beatGlow, beatGlow, beatGlow);
        glowSphere.material.opacity = 0.1 + Math.sin(time) * 0.06;

        // Anillo pulsante
        const ringPulse = Math.sin(time * 1.5) * 0.05 + 0.95;
        ring.scale.set(0.8 * ringPulse, 0.8 * ringPulse, 0.8 * ringPulse);
        ring.material.opacity = 0.15 + Math.sin(time * 1.5) * 0.1;
        ring.rotation.z += 0.01;
    }
    requestAnimationFrame(heartbeat);
}
heartbeat();

// ============================================================
//  BUCLE PRINCIPAL DE RENDER
// ============================================================
function animate() {
    requestAnimationFrame(animate);

    // Rotación de fondos
    starField.rotation.y += 0.0002;
    starField.rotation.x += 0.00005;
    nebula.rotation.y += 0.0003;
    nebula.rotation.x += 0.0001;

    // Seguimiento del mouse (cuando está cerrada)
    if (!isOpen) {
        const targetX = mouseX * 1.8;
        const targetY = mouseY * 1.4;
        cartaGroup.position.x += (targetX - cartaGroup.position.x) * 0.04;
        cartaGroup.position.y += (targetY - cartaGroup.position.y) * 0.04;

        cartaGroup.rotation.y += (mouseX * 0.5 - cartaGroup.rotation.y) * 0.04;
        cartaGroup.rotation.x += (-mouseY * 0.5 - cartaGroup.rotation.x) * 0.04;

        // Flotación
        cartaGroup.position.y += Math.sin(Date.now() * 0.0012) * 0.002;
    }

    renderer.render(scene, camera);
}

animate();

// ============================================================
//  RESPONSIVE
// ============================================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================
//  EFECTO DE CARGA: ENTRADA SUAVE
// ============================================================
window.addEventListener('load', () => {
    cartaGroup.scale.set(0.8, 0.8, 0.8);
    cartaGroup.rotation.x = 0.1;
    gsap.to(cartaGroup.scale, { x: 1, y: 1, z: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)' });
    gsap.to(cartaGroup.rotation, { x: 0, duration: 1, ease: 'power3.out' });
});