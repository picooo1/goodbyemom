document.addEventListener('DOMContentLoaded', () => {

    // ==============================
    // 1. Intersection Observer
    // ==============================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                if (entry.target.classList.contains('timeline-item')) {
                    fillTimeline();
                }
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


    // ==============================
    // 2. Scroll system
    // ==============================
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleArchitectureScroll();
                fillTimeline();
                handleConceptGallery();
                ticking = false;
            });
            ticking = true;
        }
    });


    function handleArchitectureScroll() {
        const archSection = document.getElementById('architecture');
        if (!archSection) return;

        const rect = archSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        let progress = -rect.top / (rect.height - windowHeight);
        progress = Math.max(0, Math.min(1, progress));

        const ext = document.getElementById('arch-exterior');
        const int = document.getElementById('arch-interior');
        const text = document.getElementById('arch-text');

        if (!ext || !int || !text) return;

        ext.style.transform = `scale(${1 + progress * 15})`;
        ext.style.opacity = Math.max(0, 1 - progress * 1.5);
        text.style.opacity = Math.max(0, 1 - progress * 5);

        int.style.opacity = progress > 0.4 ? (progress - 0.4) * 2 : 0;
        int.style.transform = `scale(${1.2 - progress * 0.2})`;
    }


    // ==============================
    // 3. Timeline
    // ==============================
    function fillTimeline() {
        const items = document.querySelectorAll('.timeline-item');
        const progressBar = document.getElementById('timeline-progress-bar');
        if (!items.length || !progressBar) return;

        let activeCount = 0;

        items.forEach((item, index) => {
            const rect = item.getBoundingClientRect();

            if (rect.top < window.innerHeight * 0.8) {
                item.classList.add('active');
                activeCount = index + 1;
            } else {
                item.classList.remove('active');
            }
        });

        progressBar.style.height = `${(activeCount / items.length) * 100}%`;
    }


    // ==============================
    // 4. Floating Gallery (concept)
    // ==============================
    function handleConceptGallery() {
        const concept = document.getElementById("concept");
        if (!concept) return;

        const items = document.querySelectorAll(".gallery-item");
        if (!items.length) return;

        const rect = concept.getBoundingClientRect();

        let progress =
            (window.innerHeight - rect.top) /
            (window.innerHeight + rect.height);

        progress = Math.max(0, Math.min(1, progress));

        const rotation = progress * Math.PI * 2;
        const radiusX = 700;
        const radiusY = 220;

        items.forEach((item, i) => {

            const angle =
                rotation + (i * (Math.PI * 2) / items.length);

            const x = Math.cos(angle) * radiusX;
            const y = Math.sin(angle) * radiusY;

            const depth = (Math.sin(angle) + 1) / 2;
            const scale = 0.4 + depth * 0.8;

            item.style.transform = `
                translate(${x}px, ${y}px)
                scale(${scale})
            `;

            item.style.opacity = 0.25 + depth * 0.75;
            item.style.zIndex = Math.floor(depth * 100);
        });
    }


    // ==============================
    // 5. LIGHTBOX (FULLSCREEN FIXED)
    // ==============================
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.getElementById("close-lightbox");

    console.log("LIGHTBOX READY");

    document.querySelectorAll(".gallery-item img").forEach(img => {
        img.addEventListener("click", () => {

            console.log("OPEN IMAGE:", img.src);

            lightboxImg.src = img.src;
            lightbox.style.display = "flex";
        });
    });

    function closeLightbox() {
        lightbox.style.display = "none";
    }

    closeBtn?.addEventListener("click", closeLightbox);

    lightbox?.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });


    // ==============================
    // 6. THREE.JS (SAFE, NON-BLOCKING)
    // ==============================
   const container = document.getElementById('gallery-canvas-container');
            const loadingText = document.getElementById('canvas-loading');
            
            if(container && window.THREE) {
                const scene = new THREE.Scene();
                const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
                camera.position.z = 45;

                const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
                renderer.setSize(container.clientWidth, container.clientHeight);
                renderer.setPixelRatio(window.devicePixelRatio);
                container.appendChild(renderer.domElement);

                const imageGroup = new THREE.Group();
                scene.add(imageGroup);

                // Creates a fake texture for the bottom gallery
                function createTextTexture(text, index) {
                    const canvas = document.createElement('canvas');
                    canvas.width = 512; canvas.height = 384;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = index % 2 === 0 ? '#1a1a1a' : '#222222';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.strokeStyle = '#444'; ctx.lineWidth = 10;
                    ctx.strokeRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = '#888'; ctx.font = '30px sans-serif';
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
                    const texture = new THREE.CanvasTexture(canvas);
                    texture.minFilter = THREE.LinearFilter; 
                    return texture;
                }

                const galleryImages = [
    "images/exhibition1.jpeg",
    "images/exhibition2.jpeg",
    "images/exhibition3.jpeg",
    "images/exhibition4.jpeg",
    "images/exhibition5.jpeg",
    "images/exhibition6.jpeg",
    "images/exhibition7.jpeg",
    "images/exhibition8.jpeg",
    "images/exhibition9.jpeg",
    "images/exhibition10.jpeg",
    "images/exhibition11.jpeg",
    "images/exhibition12.jpeg",
    "images/exhibition13.jpeg",
    "images/exhibition14.jpeg",
    "images/exhibition15.jpeg",
    "images/exhibition16.jpeg",
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg",
    "images/photo5.jpeg",
    "images/photo6.jpeg",
    "images/photo7.jpeg"
];

const numImages = galleryImages.length;
const sphereRadius = 14; 

             const textureLoader = new THREE.TextureLoader();

for(let i=0; i<numImages; i++) {

    const texture = textureLoader.load(galleryImages[i]);
                    const plane = new THREE.Mesh(
                        new THREE.PlaneGeometry(6, 4.5),
                        new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
                    );
                    const phi = Math.acos(-1 + (2 * i) / numImages);
                    const theta = Math.sqrt(numImages * Math.PI) * phi;
                    plane.position.set(sphereRadius * Math.cos(theta) * Math.sin(phi), sphereRadius * Math.sin(theta) * Math.sin(phi), sphereRadius * Math.cos(phi));
                    plane.lookAt(plane.position.clone().multiplyScalar(2));
                    imageGroup.add(plane);
                }

                if (loadingText) loadingText.style.display = 'none'; 

                let isDragging = false;
                let previousMousePosition = { x: 0, y: 0 };
                let velocity = { x: 0.005, y: 0.002 }; 

                container.addEventListener('mousedown', (e) => { isDragging = true; previousMousePosition = { x: e.offsetX, y: e.offsetY }; velocity = { x: 0, y: 0 }; });
                container.addEventListener('mousemove', (e) => {
                    if (isDragging) {
                        const delta = { x: e.offsetX - previousMousePosition.x, y: e.offsetY - previousMousePosition.y };
                        imageGroup.rotation.y += delta.x * 0.005; imageGroup.rotation.x += delta.y * 0.005;
                        velocity = { x: delta.x * 0.0005, y: delta.y * 0.0005 };
                        previousMousePosition = { x: e.offsetX, y: e.offsetY };
                    }
                });
                window.addEventListener('mouseup', () => isDragging = false);

                window.addEventListener('resize', () => {
                    if(!container) return;
                    camera.aspect = container.clientWidth / container.clientHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(container.clientWidth, container.clientHeight);
                });

                function animate() {
                    requestAnimationFrame(animate);
                    if (!isDragging) {
                        imageGroup.rotation.y += velocity.x; imageGroup.rotation.x += velocity.y;
                        velocity.x *= 0.95; velocity.y *= 0.95;
                        if (Math.abs(velocity.x) < 0.001) imageGroup.rotation.y += 0.002;
                    }
                    imageGroup.position.y = Math.sin(Date.now() * 0.001) * 1.5;
                    renderer.render(scene, camera);
                };
                animate();
            }
        });

