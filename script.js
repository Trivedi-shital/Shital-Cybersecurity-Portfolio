import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const container = document.getElementById('three-container');

if (container) {

    // Create Scene
    const scene = new THREE.Scene();

    // Create Camera
    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.z = 6;

    // Create Renderer
    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Create Shield Shape
    const shape = new THREE.Shape();

    shape.moveTo(0, 1.5);
    shape.lineTo(1, 1);
    shape.lineTo(0.85, -0.5);
    shape.lineTo(0, -1.5);
    shape.lineTo(-0.85, -0.5);
    shape.lineTo(-1, 1);
    shape.closePath();

    // Create 3D Shield
    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.08,
        bevelSize: 0.08,
        bevelSegments: 4
    });

    geometry.center();

    const material = new THREE.MeshStandardMaterial({
        color: 0x087de0,
        metalness: 0.35,
        roughness: 0.25
    });

    const shield = new THREE.Mesh(geometry, material);
    scene.add(shield);

    // White Check Mark
    const points = [
        new THREE.Vector3(-0.45, 0.05, 0.22),
        new THREE.Vector3(-0.12, -0.30, 0.22),
        new THREE.Vector3(0.48, 0.40, 0.22)
    ];

    const curve = new THREE.CatmullRomCurve3(points);

    const checkGeometry = new THREE.TubeGeometry(
        curve,
        30,
        0.055,
        8,
        false
    );

    const checkMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff
    });

    const checkMark = new THREE.Mesh(checkGeometry, checkMaterial);
    shield.add(checkMark);

    // Lighting
    const light1 = new THREE.DirectionalLight(0xffffff, 3);
    light1.position.set(3, 4, 5);
    scene.add(light1);

    const light2 = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(light2);

    const light3 = new THREE.PointLight(0x1689e8, 2);
    light3.position.set(-3, 2, 3);
    scene.add(light3);

    // Animation
    function animate() {

        requestAnimationFrame(animate);

        shield.rotation.y += 0.008;

        renderer.render(scene, camera);
    }

    animate();

    // Responsive
    window.addEventListener('resize', () => {

        const width = container.clientWidth;
        const height = container.clientHeight;

        if (width > 0 && height > 0) {

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        }
    });

}