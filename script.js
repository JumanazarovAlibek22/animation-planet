  // Scene
        const scene = new THREE.Scene();

        // Camera
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            10000
        );
        camera.position.set(0, 200, 400);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);

        // Controls (Mouse)
        const controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.minDistance = 100;
        controls.maxDistance = 1500;

        // Light
        const light = new THREE.PointLight(0xffffff, 2, 3000);
        scene.add(light);

        // Sun
        const sunGeo = new THREE.SphereGeometry(30, 32, 32);
        const sunMat = new THREE.MeshBasicMaterial({ color: 0xffff00 });
        const sun = new THREE.Mesh(sunGeo, sunMat);
        scene.add(sun);

        // Planet creator
        function createPlanet(size, distance, color, speed) {
            const geometry = new THREE.SphereGeometry(size, 32, 32);
            const material = new THREE.MeshStandardMaterial({ color: color });
            const mesh = new THREE.Mesh(geometry, material);

            const pivot = new THREE.Object3D();
            scene.add(pivot);
            pivot.add(mesh);

            mesh.position.x = distance;

            return { mesh, pivot, speed };
        }

        // Planets
        const planets = [
            createPlanet(5 + 60, 0xaaaaaa, 0.09),
            createPlanet(8, 90, 0xffaa00, 0.026),
            createPlanet(9, 120, 0x2233ff, 0.014),
            createPlanet(7, 150, 0xff0000, 0.0084),
            createPlanet(18, 220, 0xaa6633, 0.004),
            createPlanet(16, 300, 0xffddaa, 0.003)
        ];

        // Saturn ring
        const ringGeo = new THREE.RingGeometry(20, 30, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0xcccc99,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        planets[5].mesh.add(ring);

        // Stars
        const starsGeo = new THREE.BufferGeometry();
        const starVertices = [];

        for (let i = 0; i < 2000; i++) {
            starVertices.push(
                THREE.MathUtils.randFloatSpread(3000),
                THREE.MathUtils.randFloatSpread(3000),
                THREE.MathUtils.randFloatSpread(3000)
            );
        }

        starsGeo.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(starVertices, 3)
        );

        const starsMat = new THREE.PointsMaterial({ color: 0xffffff });
        const starField = new THREE.Points(starsGeo, starsMat);
        scene.add(starField);

        // Animation
        function animate() {
            requestAnimationFrame(animate);

            planets.forEach(p => {
                p.pivot.rotation.y += p.speed;
                p.mesh.rotation.y += 0.01;
            });

            controls.update();
            renderer.render(scene, camera);
        }

        animate();

        // Resize fix
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });