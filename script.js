
async function initializeBrain() {

    const container = document.getElementById("brain-container");

    if (!container) return;

    try {

        const THREE = await import(
            "https://esm.sh/three@0.170.0"
        );

        const { STLLoader } = await import(
            "https://esm.sh/three@0.170.0/examples/jsm/loaders/STLLoader.js"
        );

        const { OrbitControls } = await import(
            "https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js"
        );

        const { mergeVertices } = await import(
            "https://esm.sh/three@0.170.0/examples/jsm/utils/BufferGeometryUtils.js"
        );


        // 01. Display Area

        container.style.position = "relative";
        container.style.overflow = "visible";

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            35, 1, 0.1, 100
        );

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.setClearColor(0x000000, 0);

        renderer.outputColorSpace =
            THREE.SRGBColorSpace;

        renderer.toneMapping =
            THREE.ACESFilmicToneMapping;

        renderer.toneMappingExposure = 1;

        renderer.domElement.style.display = "block";
        renderer.domElement.style.cursor = "grab";

        container.appendChild(renderer.domElement);


        // 02. Crystal Reflection Environment

        const studio = new THREE.Scene();

        studio.background = new THREE.Color(0x030b13);

        function lightPanel(
            color, intensity, width, height, x, y, z
        ) {

            const panel = new THREE.Mesh(
                new THREE.PlaneGeometry(width, height),
                new THREE.MeshBasicMaterial({
                    color: new THREE.Color(color)
                        .multiplyScalar(intensity),
                    side: THREE.DoubleSide
                })
            );

            panel.position.set(x, y, z);
            panel.lookAt(0, 0, 0);

            studio.add(panel);

        }

        lightPanel(
            0xffffff, 5, 1.2, 7, -5, 3, 4
        );

        lightPanel(
            0x35ffc4, 3, 1.5, 6, 5, 1, -3
        );

        lightPanel(
            0x79cfff, 3, 5, 0.8, 0, 6, 0
        );

        lightPanel(
            0x00a88c, 1.5, 2, 4, -3, -2, -5
        );

        const pmrem = new THREE.PMREMGenerator(renderer);

        scene.environment = pmrem.fromScene(
            studio, 0.01
        ).texture;

        pmrem.dispose();


        // 03. Load Original Brain

        const loader = new STLLoader();

        let original = await loader.loadAsync(
            "./brain.stl"
        );

        original.rotateX(-Math.PI / 2);

        original.computeBoundingBox();

        const bounds = original.boundingBox;

        const fullHeight =
            bounds.max.y - bounds.min.y;


        // 04. Remove Lower Spinal Extension

        const cutRatio = 0.24;

        const cutHeight =
            bounds.min.y + fullHeight * cutRatio;

        const positions = original.attributes.position;

        const vertices = [];

        for (let i = 0; i < positions.count; i += 3) {

            let polygon = [
                new THREE.Vector3()
                    .fromBufferAttribute(positions, i),

                new THREE.Vector3()
                    .fromBufferAttribute(positions, i + 1),

                new THREE.Vector3()
                    .fromBufferAttribute(positions, i + 2)
            ];

            const clipped = [];

            for (let j = 0; j < polygon.length; j++) {

                const a = polygon[j];

                const b =
                    polygon[(j + 1) % polygon.length];

                const insideA = a.y >= cutHeight;
                const insideB = b.y >= cutHeight;

                if (insideA) clipped.push(a.clone());

                if (insideA !== insideB) {

                    const t =
                        (cutHeight - a.y) / (b.y - a.y);

                    clipped.push(
                        a.clone().lerp(b, t)
                    );

                }

            }

            for (let j = 1; j < clipped.length - 1; j++) {

                for (const v of [
                    clipped[0],
                    clipped[j],
                    clipped[j + 1]
                ]) {

                    vertices.push(v.x, v.y, v.z);

                }

            }

        }

        let geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(vertices, 3)
        );

        geometry = mergeVertices(geometry, 0.001);

        geometry.computeVertexNormals();

        geometry.center();
        geometry.computeBoundingBox();

        const size = new THREE.Vector3();

        geometry.boundingBox.getSize(size);

        const scale = 5 / Math.max(
            size.x, size.y, size.z
        );

        geometry.scale(scale, scale, scale);

        geometry.computeBoundingSphere();

        original.dispose();


       // 05. Transparent Crystal Surface

const glassMaterial =
    new THREE.MeshPhysicalMaterial({

        color: 0x48c4d4,

        metalness: 0.02,
        roughness: 0.26,

        transparent: true,
        opacity: 0.80,

        transmission: 0,
        thickness: 0,

        ior: 1.46,

        clearcoat: 0.65,
        clearcoatRoughness: 0.25,

        envMapIntensity: 2.0,

        emissive: 0x167e96,
        emissiveIntensity: 0.06,

        specularIntensity: 0.8,

        depthWrite: true,

        side: THREE.FrontSide

    });


        // 06. Reflective Crystal Edges

        const edgeMaterial = new THREE.ShaderMaterial({

            transparent: true,
            depthWrite: false,

            side: THREE.FrontSide,

            blending: THREE.AdditiveBlending,

            uniforms: {

                mint: {
                    value: new THREE.Color(0x39e8b6)
                },

                ice: {
                    value: new THREE.Color(0xb8eaff)
                }

            },

            vertexShader: `
                varying vec3 vNormal;
                varying vec3 vView;

                void main() {

                    vec4 p = modelViewMatrix *
                        vec4(position, 1.0);

                    vNormal = normalize(
                        normalMatrix * normal
                    );

                    vView = normalize(-p.xyz);

                    gl_Position = projectionMatrix * p;

                }
            `,

            fragmentShader: `
                uniform vec3 mint;
                uniform vec3 ice;

                varying vec3 vNormal;
                varying vec3 vView;

                void main() {

                    vec3 n = normalize(vNormal);

                    vec3 v = normalize(vView);

                    float rim = pow(
                        1.0 - abs(dot(n, v)),
                        2.8
                    );

                    float tint = clamp(
                        n.y * 0.5 + 0.5,
                        0.0,
                        1.0
                    );

                    vec3 color = mix(mint, ice, tint);

                    gl_FragColor = vec4(
                        color,
                        rim * 0.35
                    );

                }
            `

        });


        // 07. Assemble Brain

        const brainGroup = new THREE.Group();

        const glass = new THREE.Mesh(
            geometry, glassMaterial
        );

        const edges = new THREE.Mesh(
            geometry, edgeMaterial
        );

        glass.renderOrder = 1;
        edges.renderOrder = 2;

        brainGroup.add(glass);
        //brainGroup.add(edges);

        scene.add(brainGroup);


        // 08. Camera and Rotation

        const controls = new OrbitControls(
            camera,
            renderer.domElement
        );

        controls.enableDamping = true;

        controls.enablePan = false;
        controls.enableZoom = false;

        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.3;

        const direction = new THREE.Vector3(
            1, 0.15, 0.7
        ).normalize();

        camera.position.copy(direction)
            .multiplyScalar(10);

        controls.target.set(0, 0, 0);


        // 09. Automatic Camera Fit

        function resize() {

            const width = container.clientWidth;

            const height = Math.max(
                100,
                container.clientHeight + 20
            );

            if (!width) return;

            camera.aspect = width / height;

            const verticalFov =
                THREE.MathUtils.degToRad(camera.fov);

            const horizontalFov = 2 * Math.atan(
                Math.tan(verticalFov / 2) *
                camera.aspect
            );

            const limitingFov = Math.min(
                verticalFov, horizontalFov
            );

            const radius =
                geometry.boundingSphere.radius + 0.15;

            const distance =
                radius / Math.sin(limitingFov / 2)
                * 0.94;

            const currentDirection =
                camera.position.clone().normalize();

            camera.position.copy(currentDirection)
                .multiplyScalar(distance);

            camera.updateProjectionMatrix();

            renderer.setSize(width, height);

            controls.update();

        }

        resize();

        new ResizeObserver(resize).observe(container);


        // 10. Floating Animation

        const clock = new THREE.Clock();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {

            controls.autoRotate = false;

        }

        function animate() {

            requestAnimationFrame(animate);

            const delta = clock.getDelta();

            if (!reducedMotion) {

                brainGroup.position.y =
                    0.15 + Math.sin(clock.elapsedTime * 0.7)
                    * 0.12;

            }

            controls.update(delta);

            renderer.render(scene, camera);

        }

        animate();


        // 11. Model Attribution

        const credit = document.createElement("a");

        credit.href =
            "https://commons.wikimedia.org/wiki/File:3DPX-003765_3DModel_of_Brain_Nevit_Dilmen.stl";

        credit.textContent =
            "Brain model: Nevit Dilmen · CC BY-SA 3.0 · Adapted";

        credit.target = "_blank";

        credit.rel = "noopener noreferrer";

        credit.style.cssText =
            "position:absolute;bottom:0;left:0;" +
            "width:100%;text-align:center;" +
            "font-size:10px;color:#aabccc;";

        //container.appendChild(credit);

    } catch (error) {

        console.error("Brain model error:", error);

        container.innerHTML =
            '<p style="color:#aabccc;text-align:center;">' +
            'Unable to load the 3D brain model.' +
            '</p>';

    }

}

initializeBrain();
