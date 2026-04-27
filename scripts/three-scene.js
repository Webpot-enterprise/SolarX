// Subtle Three.js Energy Orb Background for Hero

if (document.getElementById('three-canvas-container')) {
    
    const container = document.getElementById('three-canvas-container');
    const scene = new THREE.Scene();
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Create Particles
    const particleCount = 800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorBrand = new THREE.Color('#16a34a'); // Brand
    const colorLight = new THREE.Color('#4ade80'); // Brand Light

    for (let i = 0; i < particleCount * 3; i += 3) {
        // Create spherical distribution
        const r = 15 + Math.random() * 5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);

        positions[i] = r * Math.sin(phi) * Math.cos(theta);
        positions[i+1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i+2] = r * Math.cos(phi);

        // Mix colors
        const mixedColor = colorBrand.clone().lerp(colorLight, Math.random());
        colors[i] = mixedColor.r;
        colors[i+1] = mixedColor.g;
        colors[i+2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Material
    const material = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(geometry, material);
    
    // Move to right side
    particleSystem.position.x = 10;
    scene.add(particleSystem);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) * 0.001;
        mouseY = (event.clientY - windowHalfY) * 0.001;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Gentle rotation
        particleSystem.rotation.y = elapsedTime * 0.05;
        particleSystem.rotation.z = elapsedTime * 0.02;

        // Mouse parallax easing
        targetX = mouseX * 2;
        targetY = mouseY * 2;
        
        particleSystem.rotation.x += 0.05 * (targetY - particleSystem.rotation.x);
        particleSystem.rotation.y += 0.05 * (targetX - particleSystem.rotation.y);

        // Gentle breathing scale
        const scale = 1 + Math.sin(elapsedTime * 0.5) * 0.05;
        particleSystem.scale.set(scale, scale, scale);

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}