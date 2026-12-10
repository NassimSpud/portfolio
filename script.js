/* ============================================================
   1. IMPORTS (For 3D Journey)
   ============================================================ */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

window.THREE = { ...THREE, EffectComposer, RenderPass, UnrealBloomPass };

/* ============================================================
   2. SHARED APPS DATA
   ============================================================ */
const shot = u => `https://image.thum.io/get/width/600/crop/800/${u}`;
window.APPS = [
    { name: 'Ember', url: 'https://emberlimited.vercel.app/', station: 1, anchorY: 72,
      blurb: 'Lifestyle store in Eldoret: aquariums, tech accessories, botanical beauty and fashion.' },
    { name: 'Tuzo Fund', url: 'https://tuzofund.co.ke/', station: 2, anchorY: 80,
      blurb: 'Fundraising platform with payment and authentication flows.' },
    { name: 'Tujitume', url: 'https://tujitume.com/', station: 3, anchorY: 68,
      blurb: 'Web app with dynamic features, payment gateways and an optimised database.' },
    { name: 'Avenza Stays', url: 'https://avenza.co.ke/', station: 4, anchorY: 84,
      blurb: 'Hotel and lodge booking across Kenya: search, book and pay online.' }
].map(a => ({ ...a, preview: shot(a.url) }));

/* ============================================================
   3. LIVE APPLICATIONS GALLERY
   ============================================================ */
(() => {
    const grid = document.getElementById('appsGrid');
    if (!grid) return;
    grid.innerHTML = window.APPS.map(a => {
        const domain = new URL(a.url).hostname.replace('www.', '');
        return `
        <a class="project-preview app-card" href="${a.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${a.name} live site">
            <div class="project-preview__hud"><span class="project-preview__dot"></span><span class="project-preview__title">LIVE VIEW // ${a.name}</span></div>
            <div class="project-preview__body">
                <img class="project-preview__img" src="${a.preview}" alt="Screenshot of ${domain}" loading="lazy" referrerpolicy="no-referrer">
                <div class="project-preview__scanlines"></div>
            </div>
            <div class="app-card__info"><h4>${a.name}</h4><p>${a.blurb}</p></div>
            <div class="project-preview__footer"><span>${domain}</span><span>OPEN ↗</span></div>
        </a>`;
    }).join('');
})();

/* ============================================================
   4. PORTFOLIO INTERACTIONS
   ============================================================ */
(function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 50;
        navbar.style.background = scrolled ? 'rgba(28, 30, 33, 0.95)' : 'rgba(28, 30, 33, 0.82)';
        backToTop.classList.toggle('visible', scrolled);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    hamburger.addEventListener('click', () => {
        const isActive = navLinks.classList.toggle('active');
        hamburger.classList.toggle('active', isActive);
        hamburger.setAttribute('aria-expanded', isActive);
    });
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach((el) => revealObserver.observe(el));
    }

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = 'nassimahmed305@gmail.com';
            const label = copyBtn.querySelector('.copy-label');
            const iconCopy = copyBtn.querySelector('.icon-copy');
            const iconCheck = copyBtn.querySelector('.icon-check');
            try {
                await navigator.clipboard.writeText(email);
                copyBtn.classList.add('copied');
                if (label) label.textContent = 'copied';
                if (iconCopy) iconCopy.style.display = 'none';
                if (iconCheck) iconCheck.style.display = 'inline-block';
                setTimeout(() => {
                    copyBtn.classList.remove('copied');
                    if (label) label.textContent = 'copy';
                    if (iconCopy) iconCopy.style.display = 'inline-block';
                    if (iconCheck) iconCheck.style.display = 'none';
                }, 2000);
            } catch (err) {}
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('cf-name').value.trim();
            const email = document.getElementById('cf-email').value.trim();
            const message = document.getElementById('cf-message').value.trim();
            const subject = `Portfolio inquiry from ${name || 'a visitor'}`;
            const body = `${message}\n\n— ${name}${email ? ' (' + email + ')' : ''}`;
            window.location.href = `mailto:nassimahmed305@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }
})();

/* ============================================================
   5. NAIROBI 254 — 3D CITY JOURNEY
   ============================================================ */
(() => {
    'use strict';

    const boot = () => {
        if (window.Nairobi254 && typeof window.Nairobi254.destroy === 'function') {
            window.Nairobi254.destroy();
        }

        const $ = (selector, root = document) => root.querySelector(selector);
        const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
        const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        const THREE = window.THREE;

        const canvas = $('#c');
        if (!THREE || !canvas) {
            document.body.classList.add('no-gl');
            console.warn('[Nairobi254] Three.js or canvas#c was not found. Keeping the HTML fallback visible.');
            return;
        }

        const V3 = THREE.Vector3;
        const M = THREE.MathUtils;
        const clamp = (v, a = 0, b = 1) => M.clamp(v, a, b);
        const lerp = (a, b, t) => a + (b - a) * t;
        const smoothstep = (a, b, x) => {
            const t = clamp((x - a) / (b - a));
            return t * t * (3 - 2 * t);
        };
        const css = (name, fallback) => {
            const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
            return value || fallback;
        };

        const STATIONS = [
            { name: 'KICC', area: 'NAIROBI CBD', full: 'Kenyatta International Convention Centre', km: 0.0, side: 1, u: 0.075 },
            { name: 'TIMES TOWER', area: 'NAIROBI CBD', full: 'Times Tower', km: 1.5, side: -1, u: 0.245 },
            { name: 'BRITAM TOWER', area: 'UPPER HILL', full: 'Britam Tower', km: 3.1, side: 1, u: 0.415 },
            { name: 'UAP OLD MUTUAL', area: 'UPPER HILL', full: 'UAP Old Mutual Tower', km: 4.7, side: -1, u: 0.585 },
            { name: 'GTC', area: 'WESTLANDS', full: 'Global Trade Centre', km: 6.4, side: 1, u: 0.755 },
            { name: 'WESTLANDS', area: 'WESTLANDS', full: 'Nairobi 254 terminus', km: 8.0, side: -1, u: 0.925 }
        ];

        const stopElements = $$('.stop').slice(0, STATIONS.length);
        const nav = $('.nav');
        const skip = $('.skip');
        const hud = { km: $('#km'), speed: $('#kmh'), now: $('#now'), next: $('#next') };
        const journeySection = $('#journey');
        const heroOverlay = $('.journey-hero-inner');

        const hasWebGL = (() => {
            try {
                const test = document.createElement('canvas');
                return !!(test.getContext('webgl2') || test.getContext('webgl'));
            } catch (_) { return false; }
        })();

        if (!hasWebGL) {
            document.body.classList.add('no-gl');
            return;
        }

        document.body.classList.add('gl');
        document.body.classList.remove('no-gl');

        let renderer, scene, camera, composer;
        let animationFrame = 0;
        let destroyed = false;
        let isPageVisible = !document.hidden;
        let resizeObserver = null;
        let themeObserver = null;
        let themeMedia = null;
        let lastFrame = performance.now();
        let elapsed = 0;
        let progress = 0;
        let speed = 0;
        let activeStation = -1;
        let scrollTarget = 0;
        let lookTarget = new V3();
        const disposables = new Set();
        const navButtons = [];
        const listeners = [];

        const listen = (target, event, handler, options) => {
            target.addEventListener(event, handler, options);
            listeners.push(() => target.removeEventListener(event, handler, options));
        };

        try {
            renderer = new THREE.WebGLRenderer({
                canvas, antialias: true, alpha: false, powerPreference: 'high-performance'
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
            renderer.setSize(window.innerWidth, window.innerHeight, false);
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
            else if ('outputEncoding' in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
            if (THREE.ACESFilmicToneMapping) renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.0;

            scene = new THREE.Scene();
            camera = new THREE.PerspectiveCamera(51, window.innerWidth / window.innerHeight, 0.1, 1100);
            camera.position.set(0, 10, 28);

            const hasBloom = typeof THREE.EffectComposer !== 'undefined' && typeof THREE.UnrealBloomPass !== 'undefined';
            if (hasBloom) {
                composer = new THREE.EffectComposer(renderer);
                composer.addPass(new THREE.RenderPass(scene, camera));
                const bloomPass = new THREE.UnrealBloomPass(
                    new THREE.Vector2(window.innerWidth, window.innerHeight), 1.2, 0.5, 0.1
                );
                composer.addPass(bloomPass);
            }

            const palette = {
                sky: css('--sky', '#0c0f14'),
                ground: css('--ground', '#101722'),
                structure: css('--struct', '#171e29'),
                gold: css('--accent', '#c8a96a'),
                grid: css('--grid', '#303746')
            };

            const materials = {};
            materials.ground = new THREE.MeshStandardMaterial({ color: palette.ground, roughness: 0.95, metalness: 0.05 });
            materials.structure = new THREE.MeshStandardMaterial({ color: palette.structure, roughness: 0.82, metalness: 0.18 });
            materials.dark = new THREE.MeshStandardMaterial({ color: 0x080c13, roughness: 0.85, metalness: 0.12 });
            materials.gold = new THREE.MeshBasicMaterial({ color: palette.gold, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false });
            materials.goldSoft = new THREE.MeshBasicMaterial({ color: palette.gold, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false });
            materials.goldSolid = new THREE.MeshStandardMaterial({ color: palette.gold, emissive: palette.gold, emissiveIntensity: 0.55, metalness: 0.65, roughness: 0.34 });
            materials.window = new THREE.MeshBasicMaterial({ color: 0xffd98b, transparent: true, opacity: 0.68 });
            materials.tree = new THREE.MeshStandardMaterial({ color: 0x182b27, roughness: 1 });
            materials.rail = new THREE.MeshStandardMaterial({ color: 0x929ba9, metalness: 0.78, roughness: 0.32 });
            materials.trainBody = new THREE.MeshStandardMaterial({ color: 0x46505c, metalness: 0.18, roughness: 0.62 });
            materials.trainDark = new THREE.MeshStandardMaterial({ color: 0x101722, metalness: 0.45, roughness: 0.28 });
            materials.trainGlass = new THREE.MeshPhysicalMaterial({ color: 0x101925, metalness: 0.08, roughness: 0.3, transparent: true, opacity: 0.96, clearcoat: 0.5 });
            materials.trainGold = new THREE.MeshStandardMaterial({ color: 0x887044, emissive: 0x2a1c0c, emissiveIntensity: 0.08, metalness: 0.35, roughness: 0.52 });

            const hemi = new THREE.HemisphereLight(0x9aaccb, 0x080d14, 1.35);
            scene.add(hemi);
            const moon = new THREE.DirectionalLight(0xd9e3f5, 1.25);
            moon.position.set(-35, 58, 24);
            moon.castShadow = true;
            moon.shadow.mapSize.set(1024, 1024);
            moon.shadow.camera.left = -100; moon.shadow.camera.right = 100;
            moon.shadow.camera.top = 100; moon.shadow.camera.bottom = -100;
            scene.add(moon);
            const goldFill = new THREE.PointLight(0xdca94d, 0.65, 45, 2);
            scene.add(goldFill);

            const particleCount = 1500;
            const particleGeo = new THREE.BufferGeometry();
            const particlePositions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particleCount * 3; i += 3) {
                particlePositions[i] = (Math.random() - 0.5) * 250;
                particlePositions[i + 1] = Math.random() * 50;
                particlePositions[i + 2] = 150 - Math.random() * 800;
            }
            particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
            const particleMat = new THREE.PointsMaterial({
                color: 0xd8a84e, size: 0.35, transparent: true, opacity: 0.35,
                blending: THREE.AdditiveBlending, depthWrite: false
            });
            const particleSystem = new THREE.Points(particleGeo, particleMat);
            scene.add(particleSystem);

            let grid = null;
            function applyTheme() {
                palette.sky = css('--sky', '#0c0f14');
                palette.ground = css('--ground', '#101722');
                palette.structure = css('--struct', '#171e29');
                palette.gold = css('--accent', '#c8a96a');
                palette.grid = css('--grid', '#303746');
                scene.background = new THREE.Color(palette.sky);
                scene.fog = new THREE.FogExp2(palette.sky, 0.0027);
                materials.ground.color.set(palette.ground);
                materials.structure.color.set(palette.structure);
                materials.gold.color.set(palette.gold);
                materials.goldSoft.color.set(palette.gold);
                materials.goldSolid.color.set(palette.gold);
                materials.goldSolid.emissive.set(palette.gold);
                if (grid) {
                    scene.remove(grid);
                    grid.geometry.dispose();
                    grid.material.dispose();
                }
                grid = new THREE.GridHelper(1100, 275, palette.grid, palette.grid);
                grid.position.set(0, 0.015, -260);
                const gridMaterials = Array.isArray(grid.material) ? grid.material : [grid.material];
                gridMaterials.forEach(m => { m.transparent = true; m.opacity = 0.29; });
                scene.add(grid);
            }
            applyTheme();

            const route = new THREE.CatmullRomCurve3([
                new V3(0, 0, 86), new V3(0, 0, 54), new V3(9, 0, 8),
                new V3(-8, 0, -48), new V3(12, 0, -105), new V3(-7, 0, -164),
                new V3(9, 0, -222), new V3(-5, 0, -280), new V3(8, 0, -339),
                new V3(-4, 0, -398), new V3(4, 0, -456), new V3(0, 0, -520)
            ], false, 'centripetal', 0.35);
            const routeLength = route.getLength();
            const at = u => route.getPointAt(clamp(u));
            const tangent = u => route.getTangentAt(clamp(u)).normalize();
            const lateral = u => {
                const t = tangent(u);
                return new V3(t.z, 0, -t.x).normalize();
            };
            const worldOffset = metres => metres / routeLength;
            const seeded = (() => {
                let seed = 254;
                return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            })();

            const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
            const addMesh = (parent, geometry, position, material = materials.structure, outline = true, outlineOpacity = 0.95) => {
                const mesh = new THREE.Mesh(geometry, material);
                mesh.position.copy(position);
                mesh.castShadow = true; mesh.receiveShadow = true;
                parent.add(mesh);
                if (outline) {
                    const edgeGeo = new THREE.EdgesGeometry(geometry, 18);
                    const edgeMat = outlineOpacity > 0.5 ? materials.gold : materials.goldSoft;
                    const edge = new THREE.LineSegments(edgeGeo, edgeMat);
                    mesh.add(edge);
                    disposables.add(edgeGeo);
                }
                disposables.add(geometry);
                return mesh;
            };
            const addLine = (parent, points, material = materials.gold) => {
                const geometry = new THREE.BufferGeometry().setFromPoints(points);
                const line = new THREE.Line(geometry, material);
                parent.add(line);
                disposables.add(geometry);
                return line;
            };
            const addBandBox = (parent, y, width, depth, mat = materials.goldSoft) => {
                const hw = width / 2, hd = depth / 2;
                addLine(parent, [new V3(-hw, y, -hd), new V3(hw, y, -hd), new V3(hw, y, hd), new V3(-hw, y, hd), new V3(-hw, y, -hd)], mat);
            };
            const addVerticals = (parent, y0, y1, width, depth, count = 5, mat = materials.goldSoft) => {
                const hw = width / 2, hd = depth / 2;
                for (let i = 0; i <= count; i++) {
                    const x = lerp(-hw, hw, i / count);
                    addLine(parent, [new V3(x, y0, hd), new V3(x, y1, hd)], mat);
                    addLine(parent, [new V3(x, y0, -hd), new V3(x, y1, -hd)], mat);
                }
                for (let i = 0; i <= Math.max(2, Math.round(count * depth / width)); i++) {
                    const z = lerp(-hd, hd, i / Math.max(2, Math.round(count * depth / width)));
                    addLine(parent, [new V3(hw, y0, z), new V3(hw, y1, z)], mat);
                    addLine(parent, [new V3(-hw, y0, z), new V3(-hw, y1, z)], mat);
                }
            };
            const makeLabel = text => {
                const c = document.createElement('canvas');
                c.width = 768; c.height = 128;
                const ctx = c.getContext('2d');
                ctx.clearRect(0, 0, c.width, c.height);
                ctx.font = '600 37px Arial, sans-serif';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.shadowColor = '#d8a84e'; ctx.shadowBlur = 18;
                ctx.fillStyle = '#f2d58c';
                ctx.fillText(text.toUpperCase(), c.width / 2, c.height / 2);
                const texture = new THREE.CanvasTexture(c);
                if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
                const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0.9 }));
                sprite.scale.set(22, 3.7, 1);
                disposables.add(texture);
                return sprite;
            };

            const ground = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500), materials.ground);
            ground.rotation.x = -Math.PI / 2;
            ground.position.set(0, -0.06, -250);
            ground.receiveShadow = true;
            scene.add(ground);
            disposables.add(ground.geometry);

            [-1, 1].forEach(side => {
                const points = [];
                for (let i = 0; i <= 420; i++) {
                    const u = i / 420;
                    const p = at(u), n = lateral(u);
                    points.push(new V3(p.x + n.x * side * 0.82, 0.16, p.z + n.z * side * 0.82));
                }
                const railCurve = new THREE.CatmullRomCurve3(points);
                const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 850, 0.075, 7, false), materials.rail);
                rail.castShadow = true;
                scene.add(rail);
                disposables.add(rail.geometry);
            });

            const sleeperCount = Math.floor(routeLength / 1.45);
            const sleeperGeo = new THREE.BoxGeometry(2.6, 0.16, 0.42);
            const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x252b35, roughness: 0.93 });
            const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, sleeperCount);
            const dummy = new THREE.Object3D();
            for (let i = 0; i < sleeperCount; i++) {
                const u = i / sleeperCount, p = at(u), t = tangent(u);
                dummy.position.set(p.x, 0.045, p.z);
                dummy.rotation.set(0, Math.atan2(t.x, t.z), 0);
                dummy.updateMatrix();
                sleepers.setMatrixAt(i, dummy.matrix);
            }
            sleepers.instanceMatrix.needsUpdate = true;
            scene.add(sleepers);
            disposables.add(sleeperGeo);
            disposables.add(sleeperMat);

            const lampCount = 92;
            const lampPoleGeo = new THREE.CylinderGeometry(0.075, 0.11, 4.6, 6);
            const lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x1e2632, roughness: 0.8, metalness: 0.2 });
            const lampPoles = new THREE.InstancedMesh(lampPoleGeo, lampPoleMat, lampCount);
            const lampHeads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.19, 8, 8), materials.goldSolid, lampCount);
            for (let i = 0; i < lampCount; i++) {
                const u = 0.025 + (i / lampCount) * 0.95;
                const p = at(u), n = lateral(u), side = i % 2 ? -1 : 1;
                dummy.position.set(p.x + n.x * side * 6.8, 2.3, p.z + n.z * side * 6.8);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                lampPoles.setMatrixAt(i, dummy.matrix);
                dummy.position.y = 4.65; dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                lampHeads.setMatrixAt(i, dummy.matrix);
            }
            lampPoles.instanceMatrix.needsUpdate = true;
            lampHeads.instanceMatrix.needsUpdate = true;
            scene.add(lampPoles, lampHeads);
            disposables.add(lampPoleGeo);
            disposables.add(lampPoleMat);
            disposables.add(lampHeads.geometry);

            const CITY_COUNT = 205;
            const cityGeo = new THREE.BoxGeometry(1, 1, 1);
            const cityMesh = new THREE.InstancedMesh(cityGeo, materials.structure, CITY_COUNT);
            cityMesh.castShadow = true; cityMesh.receiveShadow = true;
            const edgePositions = [];
            const unitEdges = [
                [-.5,-.5,-.5,.5,-.5,-.5], [.5,-.5,-.5,.5,.5,-.5], [.5,.5,-.5,-.5,.5,-.5], [-.5,.5,-.5,-.5,-.5,-.5],
                [-.5,-.5,.5,.5,-.5,.5], [.5,-.5,.5,.5,.5,.5], [.5,.5,.5,-.5,.5,.5], [-.5,.5,.5,-.5,-.5,.5],
                [-.5,-.5,-.5,-.5,-.5,.5], [.5,-.5,-.5,.5,-.5,.5], [.5,.5,-.5,.5,.5,.5], [-.5,.5,-.5,-.5,.5,.5]
            ];
            const windowMatrices = [];
            for (let i = 0; i < CITY_COUNT; i++) {
                const u = 0.025 + seeded() * 0.95;
                const p = at(u), n = lateral(u), side = seeded() < 0.5 ? -1 : 1;
                const offset = 23 + seeded() * 77;
                const width = 4.5 + seeded() * 10;
                const depth = 5 + seeded() * 12;
                const height = 7 + Math.pow(seeded(), 0.65) * 48;
                const x = p.x + n.x * side * offset;
                const z = p.z + n.z * side * offset;
                const rotation = (seeded() - 0.5) * 0.26;
                dummy.position.set(x, height / 2, z);
                dummy.rotation.set(0, rotation, 0);
                dummy.scale.set(width, height, depth);
                dummy.updateMatrix();
                cityMesh.setMatrixAt(i, dummy.matrix);
                const cos = Math.cos(rotation), sin = Math.sin(rotation);
                for (const e of unitEdges) {
                    for (let k = 0; k < 6; k += 3) {
                        const lx = e[k] * width, ly = e[k + 1] * height, lz = e[k + 2] * depth;
                        edgePositions.push(x + lx * cos + lz * sin, height / 2 + ly, z - lx * sin + lz * cos);
                    }
                }
                const faceZ = z - side * (depth / 2 + 0.025);
                const rows = Math.min(8, Math.floor(height / 4.5));
                const cols = Math.min(4, Math.max(2, Math.floor(width / 2.4)));
                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        if (seeded() > 0.58) continue;
                        const wx = x + (c - (cols - 1) / 2) * (width / (cols + 1));
                        const wy = 2.1 + r * Math.min(4.1, height / (rows + 1));
                        const wm = new THREE.Object3D();
                        wm.position.set(wx, wy, faceZ);
                        wm.rotation.y = side > 0 ? Math.PI : 0;
                        wm.scale.set(0.34, 0.55, 0.08);
                        wm.updateMatrix();
                        windowMatrices.push(wm.matrix.clone());
                    }
                }
            }
            cityMesh.instanceMatrix.needsUpdate = true;
            scene.add(cityMesh);
            disposables.add(cityGeo);
            const cityEdgesGeo = new THREE.BufferGeometry();
            cityEdgesGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
            const cityEdges = new THREE.LineSegments(cityEdgesGeo, new THREE.LineBasicMaterial({ color: palette.gold, transparent: true, opacity: 0.17, depthWrite: false }));
            scene.add(cityEdges);
            disposables.add(cityEdgesGeo);
            const windowGeo = new THREE.BoxGeometry(1, 1, 1);
            const windows = new THREE.InstancedMesh(windowGeo, materials.window, Math.max(1, windowMatrices.length));
            windowMatrices.forEach((matrix, i) => windows.setMatrixAt(i, matrix));
            windows.instanceMatrix.needsUpdate = true;
            scene.add(windows);
            disposables.add(windowGeo);

            const skylineCount = 85;
            const skyline = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x090e17, roughness: 0.95 }), skylineCount);
            const endPoint = at(0.98);
            for (let i = 0; i < skylineCount; i++) {
                const angle = (seeded() - 0.5) * Math.PI * 1.05;
                const distance = 105 + seeded() * 205;
                const h = 20 + seeded() * 100;
                const w = 5 + seeded() * 14;
                dummy.position.set(endPoint.x + Math.sin(angle) * distance, h / 2, endPoint.z - Math.cos(angle) * distance);
                dummy.rotation.set(0, seeded() * Math.PI, 0);
                dummy.scale.set(w, h, w * (0.8 + seeded() * 0.5));
                dummy.updateMatrix();
                skyline.setMatrixAt(i, dummy.matrix);
            }
            skyline.instanceMatrix.needsUpdate = true;
            scene.add(skyline);
            disposables.add(skyline.geometry);
            disposables.add(skyline.material);

            const treeCount = 68;
            const treeGeo = new THREE.ConeGeometry(1.55, 5.4, 7);
            const trees = new THREE.InstancedMesh(treeGeo, materials.tree, treeCount);
            for (let i = 0; i < treeCount; i++) {
                const u = 0.34 + seeded() * 0.27;
                const p = at(u), n = lateral(u), side = seeded() < 0.5 ? -1 : 1;
                const offset = 18 + seeded() * 32;
                dummy.position.set(p.x + n.x * side * offset, 2.7, p.z + n.z * side * offset);
                dummy.rotation.set(0, seeded() * Math.PI, 0);
                const scale = 0.7 + seeded() * 0.65;
                dummy.scale.set(scale, scale, scale);
                dummy.updateMatrix();
                trees.setMatrixAt(i, dummy.matrix);
            }
            trees.instanceMatrix.needsUpdate = true;
            scene.add(trees);
            disposables.add(treeGeo);

            const ring = (parent, radius, y, opacity = 0.65) => {
                const points = [];
                for (let i = 0; i <= 72; i++) {
                    const a = (i / 72) * Math.PI * 2;
                    points.push(new V3(Math.cos(a) * radius, y, Math.sin(a) * radius));
                }
                const mat = opacity > 0.5 ? materials.gold : materials.goldSoft;
                return addLine(parent, points, mat);
            };
            const addFloors = (parent, width, depth, height, floors, mat = materials.goldSoft) => {
                for (let i = 1; i < floors; i++) addBandBox(parent, (height / floors) * i, width + 0.02, depth + 0.02, mat);
            };
            const addWindowGrid = (parent, width, depth, height, rows, cols) => {
                const positions = [];
                const hw = width / 2, hd = depth / 2;
                for (let r = 1; r <= rows; r++) {
                    const y = (height / (rows + 1)) * r;
                    for (let c = 1; c <= cols; c++) {
                        const x = -hw + (width / (cols + 1)) * c;
                        positions.push([x, y, hd + 0.025], [x, y, -hd - 0.025]);
                    }
                }
                const g = new THREE.BufferGeometry();
                const v = [];
                positions.forEach(([x, y, z]) => { v.push(x - .25, y - .55, z, x + .25, y - .55, z, x + .25, y + .55, z, x - .25, y + .55, z); });
                const indices = [];
                for (let i = 0; i < positions.length; i++) {
                    const k = i * 4; indices.push(k, k + 1, k + 1, k + 2, k + 2, k + 3, k + 3, k);
                }
                g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
                g.setIndex(indices);
                const lines = new THREE.LineSegments(g, materials.goldSoft);
                parent.add(lines);
                disposables.add(g);
            };

            function buildKICC(group) {
                addMesh(group, new THREE.CylinderGeometry(12, 12, 3.2, 48), new V3(0, 1.6, 0));
                addMesh(group, new THREE.CylinderGeometry(8.8, 8.8, 2.2, 48), new V3(0, 4.3, 0));
                ring(group, 11.9, 3.15); ring(group, 9, 5.35);
                addMesh(group, new THREE.CylinderGeometry(3.8, 3.8, 28, 32), new V3(0, 20, 0));
                addVerticals(group, 7, 33.5, 7.62, 7.62, 20);
                for (let y = 8; y < 34; y += 4.2) ring(group, 3.86, y, 0.75);
                addMesh(group, new THREE.CylinderGeometry(5.6, 3.8, 5.6, 36), new V3(0, 36.8, 0));
                ring(group, 5.55, 39.55); ring(group, 4.2, 40.0);
                addMesh(group, new THREE.CylinderGeometry(5.7, 5.7, 1.1, 36), new V3(0, 40.1, 0));
                addMesh(group, new THREE.CylinderGeometry(0.14, 0.14, 3.6, 8), new V3(0, 42.4, 0), materials.goldSolid, false);
                const label = makeLabel('KICC · NAIROBI CBD'); label.position.set(0, 48, 0); group.add(label);
            }
            function buildTimes(group) {
                addMesh(group, box(8.8, 43, 8.8), new V3(0, 21.5, 0));
                addFloors(group, 8.8, 8.8, 43, 13);
                addVerticals(group, 1, 43, 8.85, 8.85, 8);
                addMesh(group, box(7.3, 4, 7.3), new V3(0, 45, 0));
                const crown = new THREE.CylinderGeometry(4.4, 3.6, 5.2, 4);
                crown.rotateY(Math.PI / 4);
                addMesh(group, crown, new V3(0, 49.6, 0));
                addMesh(group, new THREE.CylinderGeometry(0.09, 0.13, 9, 6), new V3(0, 56.8, 0), materials.goldSolid, false);
                const label = makeLabel('TIMES TOWER · CBD'); label.position.set(0, 63, 0); group.add(label);
            }
            function buildBritam(group) {
                addMesh(group, box(11, 7, 10), new V3(0, 3.5, 0));
                const body = new THREE.CylinderGeometry(1.45, 6.0, 51, 4, 1, false);
                body.rotateY(Math.PI / 4);
                addMesh(group, body, new V3(0, 32.5, 0));
                for (let i = 1; i <= 13; i++) {
                    const y = 7 + i * 3.65;
                    const radius = lerp(5.7, 1.7, i / 14);
                    const points = [];
                    for (let j = 0; j <= 4; j++) {
                        const a = Math.PI / 4 + j * Math.PI / 2;
                        points.push(new V3(Math.cos(a) * radius, y, Math.sin(a) * radius));
                    }
                    addLine(group, points, materials.goldSoft);
                }
                addMesh(group, new THREE.ConeGeometry(1.35, 10, 4), new V3(0, 63, 0), materials.structure, true, 1);
                addMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 8, 6), new V3(0, 72, 0), materials.goldSolid, false);
                const label = makeLabel('BRITAM TOWER · UPPER HILL'); label.position.set(0, 79, 0); group.add(label);
            }
            function buildUAP(group) {
                addMesh(group, box(10.5, 58, 9.5), new V3(0, 29, 0));
                addFloors(group, 10.5, 9.5, 58, 17);
                addVerticals(group, 1, 57.8, 10.55, 9.55, 12);
                addWindowGrid(group, 10.5, 9.5, 58, 12, 5);
                addMesh(group, box(9.7, 3.2, 8.8), new V3(0, 59.1, 0));
                const label = makeLabel('UAP OLD MUTUAL · UPPER HILL'); label.position.set(0, 68, 0); group.add(label);
            }
            function buildGTC(group) {
                const towers = [
                    { x: -7.0, z: 1.0, w: 6.8, d: 6.8, h: 61 },
                    { x: 1.0, z: -1.0, w: 7.5, d: 7.5, h: 72 },
                    { x: 8.0, z: 3.8, w: 6.0, d: 6.0, h: 53 },
                    { x: -1.5, z: 9.0, w: 6.2, d: 6.2, h: 47 },
                    { x: 7.0, z: -7.5, w: 5.8, d: 5.8, h: 42 }
                ];
                towers.forEach((t, i) => {
                    addMesh(group, box(t.w, t.h, t.d), new V3(t.x, t.h / 2, t.z));
                    addFloors(group, t.w, t.d, t.h, Math.max(9, Math.round(t.h / 5.2)));
                    addVerticals(group, 1, t.h - 0.5, t.w, t.d, 6);
                    if (i === 1) addMesh(group, box(t.w + 0.15, 2.6, t.d + 0.15), new V3(t.x, t.h + 1.3, t.z), materials.goldSolid, false);
                });
                const label = makeLabel('GTC · WESTLANDS'); label.position.set(0, 84, 0); group.add(label);
            }
            function buildWestlands(group) {
                addMesh(group, box(17, 0.55, 22), new V3(0, 0.28, 0));
                [-7, 7].forEach(x => {
                    addMesh(group, new THREE.CylinderGeometry(0.18, 0.22, 7, 8), new V3(x, 3.5, -6), materials.goldSolid, false);
                    addMesh(group, new THREE.CylinderGeometry(0.18, 0.22, 7, 8), new V3(x, 3.5, 6), materials.goldSolid, false);
                });
                addMesh(group, box(18, 0.55, 17), new V3(0, 7.2, 0));
                addMesh(group, box(18.5, 0.2, 0.28), new V3(0, 7.25, 8.5), materials.goldSolid, false);
                const skylineSpecs = [
                    [-19, 22, -13, 8, 22, 8], [-10, 29, -16, 7, 29, 7],
                    [18, 25, -12, 8, 25, 8], [11, 18, 12, 9, 18, 8],
                    [-21, 15, 13, 8, 15, 8], [23, 35, 3, 7, 35, 7]
                ];
                skylineSpecs.forEach(s => {
                    addMesh(group, box(s[3], s[4], s[5]), new V3(s[0], s[1] / 2, s[2]), materials.dark, true, 0.45);
                });
                const label = makeLabel('WESTLANDS · ARRIVAL'); label.position.set(0, 46, 0); group.add(label);
            }

            const builders = [buildKICC, buildTimes, buildBritam, buildUAP, buildGTC, buildWestlands];
            const landmarks = [];
            STATIONS.forEach((station, i) => {
                const group = new THREE.Group();
                const p = at(station.u);
                const n = lateral(station.u);
                const forward = tangent(station.u);
                group.position.copy(p).addScaledVector(n, station.side * 15);
                group.rotation.y = Math.atan2(forward.x, forward.z);
                builders[i](group);
                const buildingLight = new THREE.PointLight(0xffc978, 2.4, 30, 2);
                buildingLight.position.set(-station.side * (i === 0 ? 11 : 6), 6.5, 0);
                group.add(buildingLight);
                scene.add(group);
                landmarks.push({ group, station, position: group.position.clone() });

                const stationRing = new THREE.Mesh(
                    new THREE.RingGeometry(7.4, 7.58, 64),
                    new THREE.MeshBasicMaterial({ color: palette.gold, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
                );
                stationRing.rotation.x = -Math.PI / 2;
                stationRing.position.copy(group.position);
                stationRing.position.y = 0.075;
                scene.add(stationRing);
                disposables.add(stationRing.geometry);
                disposables.add(stationRing.material);
            });

            STATIONS.forEach(station => {
                const p = at(station.u), n = lateral(station.u);
                const platform = new THREE.Mesh(box(11.5, 0.42, 13), new THREE.MeshStandardMaterial({ color: 0x222a35, metalness: 0.25, roughness: 0.78 }));
                platform.position.copy(p).addScaledVector(n, station.side * 5.4);
                platform.position.y = 0.2;
                platform.rotation.y = Math.atan2(tangent(station.u).x, tangent(station.u).z);
                platform.receiveShadow = true;
                scene.add(platform);
                disposables.add(platform.geometry);
                disposables.add(platform.material);
            });

            const PROJECTS = STATIONS.map((_, i) => (window.APPS || []).find(a => a.station === i) || null);
            const projectLayer = document.createElement('div');
            projectLayer.className = 'project-layer';
            document.body.appendChild(projectLayer);

            const projectPills = [];
            PROJECTS.forEach((proj, i) => {
                if (!proj) return;
                const domain = new URL(proj.url).hostname.replace('www.', '');
                const card = document.createElement('a');
                card.href = proj.url;
                card.target = '_blank';
                card.rel = 'noopener noreferrer';
                card.className = 'project-preview';
                card.setAttribute('aria-label', `Open ${proj.name} live site`);
                card.innerHTML = `
                    <div class="project-preview__hud">
                        <span class="project-preview__dot"></span>
                        <span class="project-preview__title">LIVE VIEW // ${proj.name}</span>
                    </div>
                    <div class="project-preview__body">
                        <img class="project-preview__img" src="${proj.preview}" alt="" loading="lazy" referrerpolicy="no-referrer">
                        <div class="project-preview__scanlines"></div>
                    </div>
                    <div class="project-preview__footer">
                        <span>${domain}</span>
                        <span>OPEN ↗</span>
                    </div>
                `;
                card.style.opacity = '0';
                card.style.pointerEvents = 'none';
                projectLayer.appendChild(card);
                projectPills.push({
                    el: card,
                    stationIndex: i,
                    anchorY: proj.anchorY,
                    base: landmarks[i].position.clone()
                });
            });

            const _camDir = new V3();
            const _worldPos = new V3();
            const _toPoint = new V3();
            const _ndc = new V3();
            function updateProjectPills() {
                camera.getWorldDirection(_camDir);
                const vw = window.innerWidth;
                const vh = window.innerHeight;
                projectPills.forEach(pill => {
                    const distance = Math.abs(progress - pill.stationIndex / (STATIONS.length - 1));
                    const visibility = clamp(1 - distance / 0.13);
                    if (visibility < 0.02) {
                        pill.el.style.opacity = '0';
                        pill.el.style.pointerEvents = 'none';
                        return;
                    }
                    _worldPos.set(pill.base.x, pill.base.y + pill.anchorY, pill.base.z);
                    _toPoint.copy(_worldPos).sub(camera.position);
                    if (_toPoint.dot(_camDir) <= 0) {
                        pill.el.style.opacity = '0';
                        pill.el.style.pointerEvents = 'none';
                        return;
                    }
                    _ndc.copy(_worldPos).project(camera);
                    if (Math.abs(_ndc.x) > 1.25 || Math.abs(_ndc.y) > 1.25) {
                        pill.el.style.opacity = '0';
                        pill.el.style.pointerEvents = 'none';
                        return;
                    }
                    const x = (_ndc.x * 0.5 + 0.5) * vw;
                    const y = (-_ndc.y * 0.5 + 0.5) * vh;
                    pill.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
                    pill.el.style.opacity = String(visibility);
                    pill.el.style.pointerEvents = 'auto';
                });
            }

            const kv = (k, v) => `<p class="r kv"><b>${k}</b><span>${v}</span></p>`;
            const chips = (...a) => `<p class="r chips">${a.map(x => `<i>${x}</i>`).join('')}</p>`;
            const note = t => `<p class="r note">${t}</p>`;
            const CREDS = [
                { tag: 'Profile', title: 'Nassim Ahmed', y: 34,
                  html: kv('Role', 'Full-Stack Developer') + kv('Base', 'Nairobi, Kenya') + kv('Experience', '2+ years') +
                        kv('Focus', 'Web platforms &amp; payments') + kv('Status', '<em class="ok">● Available</em>') },
                { tag: 'Frontend · Design', title: 'Interfaces that hold up', y: 36,
                  html: chips('React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Figma') +
                        note('Designs in Figma before building, so the shipped product matches the plan.') },
                { tag: 'Backend · Data', title: 'The systems beneath', y: 38,
                  html: chips('Python', 'Flask', 'Django', 'PHP', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL') +
                        note('Python and PHP backends with the databases underneath.') },
                { tag: 'Payments · Auth', title: 'Where bugs cost money', y: 36,
                  html: chips('M-Pesa APIs', 'OTP authentication', 'Payment gateways') +
                        note('Wires up payment and authentication flows end to end, the parts of a product where a bug actually costs someone money.') },
                { tag: 'Live applications', title: 'Shipped and running', y: 42,
                  html: kv('Ember', 'Lifestyle store') + kv('Tuzo Fund', 'Fundraising · React') +
                        kv('Tujitume', 'Web app · Laravel') + kv('Avenza', 'Stays booking') +
                        note('All four are live. See the full gallery in Projects.') },
                { tag: 'Open channel', title: "Let's build something", y: 14,
                  html: kv('Email', '<a href="mailto:nassimahmed305@gmail.com">nassimahmed305@gmail.com</a>') +
                        kv('Phone', '<a href="tel:+254711172559">0711 172 559</a>') +
                        kv('GitHub', '<a href="https://github.com/NassimSpud" target="_blank" rel="noopener noreferrer">NassimSpud</a>') +
                        kv('LinkedIn', '<a href="https://www.linkedin.com/in/nassim-ahmed-579356329" target="_blank" rel="noopener noreferrer">nassim-ahmed</a>') +
                        note('Currently exploring TypeScript, serverless and database indexing.') +
                        '<p class="r"><a class="btn btn-primary" href="#contact">Send a message</a></p>' }
            ];

            const credLayer = document.createElement('div');
            credLayer.className = 'cred-layer';
            document.body.appendChild(credLayer);
            const beamGeo = new THREE.CylinderGeometry(0.14, 0.14, 140, 8, 1, true);
            disposables.add(beamGeo);

            const creds = CREDS.map((c, i) => {
                const el = document.createElement('aside');
                el.className = 'cred';
                el.setAttribute('aria-label', c.tag);
                el.inert = true;
                el.innerHTML = `<div class="cred__hud"><span>${c.tag}</span><span>${String(i + 1).padStart(2, '0')}/${String(CREDS.length).padStart(2, '0')}</span></div>` +
                               `<div class="cred__body"><h3 class="r">${c.title}</h3>${c.html}</div>`;
                el.querySelectorAll('.r').forEach((r, k) => r.style.setProperty('--i', k));
                credLayer.appendChild(el);

                const mat = new THREE.MeshBasicMaterial({ color: palette.gold, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
                const beam = new THREE.Mesh(beamGeo, mat);
                beam.position.set(landmarks[i].position.x, 70, landmarks[i].position.z);
                scene.add(beam);
                disposables.add(mat);

                return { el, beam, mat, i, y: c.y, base: landmarks[i].position.clone(), mid: i === 0 ? 0.09 : i / (STATIONS.length - 1) };
            });

            function updateCreds() {
                const vw = window.innerWidth, vh = window.innerHeight, mobile = vw <= 768;
                const leave = clamp((journeySection.getBoundingClientRect().bottom - vh * 0.45) / (vh * 0.4));
                creds.forEach(c => {
                    let vis = clamp(1 - Math.abs(progress - c.mid) / 0.09) * leave;
                    c.mat.opacity = 0.05 + 0.3 * vis;
                    let x = vw / 2, y = 76;
                    if (!mobile) {
                        _worldPos.set(c.base.x, c.base.y + c.y, c.base.z);
                        _toPoint.copy(_worldPos).sub(camera.position);
                        if (_toPoint.dot(_camDir) <= 0) vis = 0;
                        else {
                            _ndc.copy(_worldPos).project(camera);
                            x = clamp((_ndc.x * 0.5 + 0.5) * vw, 170, vw - 170);
                            y = clamp((-_ndc.y * 0.5 + 0.5) * vh + 36, 70, vh - 400);
                        }
                    }
                    const on = vis > 0.5;
                    c.el.style.opacity = vis < 0.02 ? '0' : String(vis);
                    c.el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, 0)`;
                    c.el.classList.toggle('on', on);
                    c.el.classList.toggle('docked', mobile);
                    c.el.inert = !on;
                });
            }

            // Train
            const train = new THREE.Group();
            scene.add(train);
            const wheelGeo = new THREE.CylinderGeometry(0.43, 0.43, 0.28, 16);
            wheelGeo.rotateZ(Math.PI / 2);
            const wheelMat = new THREE.MeshStandardMaterial({ color: 0x090d13, metalness: 0.72, roughness: 0.35 });
            const wheels = [];
            const carGroups = [];
            function createCar(index) {
                const car = new THREE.Group();
                const isLead = index === 0;
                const length = isLead ? 9.2 : 8.3;
                const body = new THREE.Mesh(box(2.75, 2.75, length), materials.trainBody);
                body.position.y = 2.15; body.castShadow = true; car.add(body);
                const lower = new THREE.Mesh(box(2.82, 0.48, length - 0.2), materials.trainDark);
                lower.position.y = 0.95; car.add(lower);
                const roof = new THREE.Mesh(box(2.48, 0.26, length - 0.6), materials.trainDark);
                roof.position.y = 3.62; car.add(roof);
                const waist = new THREE.Mesh(box(2.82, 0.16, length - 0.1), materials.trainGold);
                waist.position.y = 1.55; car.add(waist);
                const glass = new THREE.Mesh(box(2.78, 0.93, length - 1.05), materials.trainGlass);
                glass.position.y = 2.65; car.add(glass);
                for (let z = -length / 2 + 1.05; z < length / 2 - 0.7; z += 1.28) {
                    const mullion = new THREE.Mesh(box(0.045, 1.0, 0.06), materials.trainGold);
                    mullion.position.set(0, 2.65, z); car.add(mullion);
                }
                const end = new THREE.Mesh(box(2.4, 0.22, 0.16), materials.trainGold);
                end.position.set(0, 3.06, length / 2 - 0.12); car.add(end);
                const bogieZ = length * 0.31;
                [-1, 1].forEach(side => {
                    const bogie = new THREE.Mesh(box(2.25, 0.42, 1.65), materials.trainDark);
                    bogie.position.set(0, 0.65, side * bogieZ); car.add(bogie);
                    [-0.65, 0.65].forEach(z => {
                        const w1 = new THREE.Mesh(wheelGeo, wheelMat);
                        w1.position.set(-1.18, 0.56, side * bogieZ + z); car.add(w1); wheels.push(w1);
                        const w2 = new THREE.Mesh(wheelGeo, wheelMat);
                        w2.position.set(1.18, 0.56, side * bogieZ + z); car.add(w2); wheels.push(w2);
                    });
                });
                if (isLead) {
                    const nose = new THREE.Mesh(new THREE.BoxGeometry(2.72, 1.28, 0.38), materials.trainBody);
                    nose.position.set(0, 2.12, length / 2 + 0.12);
                    nose.rotation.x = -0.12; car.add(nose);
                    const windscreen = new THREE.Mesh(box(2.16, 0.69, 0.08), materials.trainDark);
                    windscreen.position.set(0, 2.78, length / 2 + 0.33); car.add(windscreen);
                    [-0.86, 0.86].forEach(x => {
                        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), materials.trainGold);
                        lamp.position.set(x, 1.72, length / 2 + 0.36); car.add(lamp);
                        const light = new THREE.PointLight(0xffd98b, 1.5, 27, 2);
                        light.position.set(x, 1.85, length / 2 + 0.65); car.add(light);
                    });
                    const destination = makeLabel('NRB 254');
                    destination.scale.set(4.6, 0.76, 1);
                    destination.position.set(0, 3.2, length / 2 + 0.42); car.add(destination);
                }
                const equipment = new THREE.Mesh(box(0.75, 0.26, 2.2), materials.trainDark);
                equipment.position.set(0, 3.86, 0); car.add(equipment);
                carGroups.push(car);
                train.add(car);
            }
            createCar(0); createCar(1); createCar(2);
            const carSpacing = 10.3;

            const navStyle = document.createElement('style');
            navStyle.dataset.nairobi254 = 'nav';
            navStyle.textContent = `
                .nav .nairobi254-dot{appearance:none;display:inline-block;width:7px;height:7px;min-width:7px;padding:0;margin:0 4px;border:1px solid rgba(200,169,106,.6);border-radius:99px;background:rgba(200,169,106,.22);cursor:pointer;opacity:.72;transition:width .35s ease,opacity .35s ease,background .35s ease,box-shadow .35s ease;}
                .nav .nairobi254-dot:hover{opacity:1;background:rgba(200,169,106,.72);}
                .nav .nairobi254-dot[aria-current="step"]{width:23px;background:#c8a96a;opacity:1;box-shadow:0 0 13px rgba(200,169,106,.55);}
                .nav .nairobi254-dot:focus-visible{outline:2px solid #f1d18d;outline-offset:4px;}
                @media(prefers-reduced-motion:reduce){.nav .nairobi254-dot{transition:none;}}
            `;
            document.head.appendChild(navStyle);

            const readScroll = () => {
                if (!journeySection) { scrollTarget = 0; return; }
                const rect = journeySection.getBoundingClientRect();
                const total = journeySection.offsetHeight - window.innerHeight;
                if (total <= 0) { scrollTarget = 0; return; }
                scrollTarget = clamp(-rect.top / total);
            };
            const navigateTo = index => {
                const i = clamp(index, 0, STATIONS.length - 1);
                const target = i / (STATIONS.length - 1);
                if (!journeySection) return;
                const rect = journeySection.getBoundingClientRect();
                const sectionTop = rect.top + window.scrollY;
                const total = journeySection.offsetHeight - window.innerHeight;
                window.scrollTo({ top: sectionTop + target * total, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            };

            if (nav) {
                nav.setAttribute('aria-label', 'Nairobi 254 journey navigation');
                STATIONS.forEach((station, i) => {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'nairobi254-dot';
                    button.setAttribute('aria-label', `Go to ${station.full}`);
                    button.setAttribute('title', station.full);
                    button.addEventListener('click', () => navigateTo(i));
                    const reference = skip && skip.parentElement === nav ? skip : null;
                    nav.insertBefore(button, reference);
                    navButtons.push(button);
                });
            }
            if (skip) listen(skip, 'click', () => {
                const about = document.getElementById('about');
                if (about) about.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
                else navigateTo(STATIONS.length - 1);
            });

            listen(window, 'scroll', readScroll, { passive: true });
            listen(window, 'resize', resize, { passive: true });
            listen(document, 'visibilitychange', () => {
                isPageVisible = !document.hidden;
                if (isPageVisible) lastFrame = performance.now();
            });
            readScroll();

            function resize() {
                if (!renderer || !camera) return;
                const width = Math.max(1, window.innerWidth);
                const height = Math.max(1, window.innerHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 720 ? 1.2 : 1.5));
                renderer.setSize(width, height, false);
                if (composer) composer.setSize(width, height);
                camera.aspect = width / height;
                camera.updateProjectionMatrix();
            }
            resize();

            themeMedia = window.matchMedia?.('(prefers-color-scheme: light)');
            if (themeMedia?.addEventListener) themeMedia.addEventListener('change', applyTheme);
            themeObserver = new MutationObserver(applyTheme);
            themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style', 'class'] });

            const journeyStart = STATIONS[0].u;
            const journeyEnd = STATIONS[STATIONS.length - 1].u;
            const routeU = p => lerp(journeyStart, journeyEnd, clamp(p));
            const nearestStation = p => {
                let best = 0, bestDistance = Infinity;
                STATIONS.forEach((station, i) => {
                    const d = Math.abs(p - i / (STATIONS.length - 1));
                    if (d < bestDistance) { bestDistance = d; best = i; }
                });
                return { index: best, distance: bestDistance };
            };

            function updateStops(stationIndex) {
                stopElements.forEach((el, i) => {
                    const d = Math.abs(progress - i / Math.max(1, STATIONS.length - 1));
                    const opacity = clamp(1 - d / 0.105);
                    el.style.opacity = String(opacity);
                    el.style.visibility = opacity > 0.015 ? 'visible' : 'hidden';
                    el.style.transform = `translate3d(0, ${(1 - opacity) * 15}px, 0)`;
                    el.style.pointerEvents = opacity > 0.6 ? 'auto' : 'none';
                    el.setAttribute('aria-hidden', opacity > 0.05 ? 'false' : 'true');
                });
                if (stationIndex !== activeStation) {
                    activeStation = stationIndex;
                    navButtons.forEach((button, i) => {
                        if (i === stationIndex) button.setAttribute('aria-current', 'step');
                        else button.removeAttribute('aria-current');
                    });
                }
            }

            function updateHud(station) {
                const stationData = STATIONS[station.index];
                const next = STATIONS[Math.min(station.index + 1, STATIONS.length - 1)];
                const isNear = station.distance < 0.055;
                if (hud.now) {
                    const status = progress > 0.985 ? 'ARRIVED' : (isNear ? 'AT STATION' : 'EN ROUTE');
                    hud.now.textContent = `${status}  ·  ${stationData.name}  ·  ${stationData.area}  ·  ${String(station.index + 1).padStart(2, '0')}/${String(STATIONS.length).padStart(2, '0')}`;
                    hud.now.setAttribute('aria-live', 'polite');
                }
                if (hud.km) hud.km.textContent = (progress * 8.0).toFixed(1);
                if (hud.speed) hud.speed.textContent = String(Math.round(speed)).padStart(3, '0');
                if (hud.next) hud.next.textContent = progress > 0.985 ? 'DESTINATION REACHED' : `NEXT · ${next.name}`;
            }

            function updateHeroOverlay() {
                if (!heroOverlay) return;
                const fade = clamp(1 - progress / 0.12);
                heroOverlay.style.opacity = String(fade);
                heroOverlay.style.transform = `translate3d(0, ${-progress * 100}px, 0)`;
                heroOverlay.style.pointerEvents = fade > 0.4 ? 'auto' : 'none';
            }

            function updateCamera(dt, p, u, station) {
                const pos = at(u);
                const dir = tangent(u);
                const side = lateral(u);
                const finalBlend = smoothstep(0.82, 1, p);
                const mobile = window.innerWidth < 720;
                const baseFov = mobile ? 57 : 51;
                const targetFov = baseFov + (speed / 140) * 8;
                camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 5));
                camera.updateProjectionMatrix();

                const behind = mobile ? 32 : 27;
                const height = mobile ? 15 : 12.5;
                const desiredPos = pos.clone().addScaledVector(dir, -behind).addScaledVector(side, mobile ? 4 : 2).add(new V3(0, height + finalBlend * 19, 0));
                const desiredLook = pos.clone().addScaledVector(dir, mobile ? 19 : 23).add(new V3(0, 4.2 + finalBlend * 4.5, 0));

                const stationFocus = landmarks[station.index].position.clone().add(new V3(0, station.index === 2 ? 35 : 22, 0));
                const focusAmount = smoothstep(0.16, 0.025, station.distance) * 0.58;
                desiredLook.lerp(stationFocus, focusAmount);
                if (p > 0.94) desiredLook.lerp(new V3(0, 22, -455), finalBlend * 0.45);

                const cameraEase = prefersReducedMotion ? 1 : 1 - Math.exp(-dt * (mobile ? 3.0 : 3.8));
                camera.position.lerp(desiredPos, cameraEase);
                lookTarget.lerp(desiredLook, cameraEase);
                camera.lookAt(lookTarget);
            }

            function updateTrain(p, u, dt) {
                carGroups.forEach((car, i) => {
                    const carU = clamp(u - worldOffset(carSpacing * i));
                    const here = at(carU);
                    const ahead = at(clamp(carU + worldOffset(5)));
                    car.position.copy(here);
                    car.position.y = 0;
                    const nextPoint = at(clamp(carU + worldOffset(8)));
                    const dir = new V3().subVectors(nextPoint, here);
                    const currentForward = new V3(0, 0, 1).applyQuaternion(car.quaternion);
                    const turn = new V3().crossVectors(currentForward, dir).y;
                    car.lookAt(ahead);
                    car.rotateZ(turn * -0.08);
                });
                const suspension = prefersReducedMotion ? 0 : Math.sin(elapsed * 7.5) * 0.025;
                carGroups.forEach((car, i) => { car.position.y = suspension * (1 - i * 0.12); });
                wheels.forEach(wheel => { wheel.rotation.x += dt * clamp(speed / 35, 0.08, 1.8); });
                const lightPos = at(clamp(u + worldOffset(5)));
                goldFill.position.set(lightPos.x, 4.5, lightPos.z);
            }

            function frame(now) {
                if (destroyed) return;
                animationFrame = requestAnimationFrame(frame);
                if (!isPageVisible) return;
                const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
                lastFrame = now;
                elapsed += dt;

                particleSystem.rotation.y = elapsed * 0.02;

                const previous = progress;
                const scrollEase = prefersReducedMotion ? 1 : 1 - Math.exp(-dt * 5.3);
                progress += (scrollTarget - progress) * scrollEase;
                if (Math.abs(scrollTarget - progress) < 0.00008) progress = scrollTarget;
                const rawSpeed = Math.abs(progress - previous) / dt * 8.0 * 3600;
                speed += (Math.min(140, rawSpeed) - speed) * (1 - Math.exp(-dt * 3.5));
                if (Math.abs(scrollTarget - progress) < 0.0005) speed *= Math.exp(-dt * 4.2);

                const station = nearestStation(progress);
                const u = routeU(progress);
                updateTrain(progress, u, dt);
                updateCamera(dt, progress, u, station);
                updateStops(station.index);
                updateHud(station);
                updateHeroOverlay();
                updateProjectPills();
                updateCreds();

                landmarks.forEach((landmark, i) => {
                    const distance = Math.abs(progress - i / (STATIONS.length - 1));
                    landmark.group.scale.setScalar(1 + (1 - smoothstep(0.01, 0.2, distance)) * 0.012);
                });

                if (composer) composer.render();
                else renderer.render(scene, camera);
            }

            window.Nairobi254 = {
                goTo: navigateTo,
                getProgress: () => progress,
                getActiveStation: () => STATIONS[nearestStation(progress).index],
                destroy: () => {
                    if (destroyed) return;
                    destroyed = true;
                    cancelAnimationFrame(animationFrame);
                    listeners.forEach(remove => remove());
                    navButtons.forEach(button => button.remove());
                    navStyle.remove();
                    projectPills.forEach(pill => pill.el.remove());
                    projectLayer.remove();
                    credLayer.remove();
                    creds.forEach(c => scene.remove(c.beam));
                    resizeObserver?.disconnect();
                    themeObserver?.disconnect();
                    if (themeMedia?.removeEventListener) themeMedia.removeEventListener('change', applyTheme);
                    disposables.forEach(resource => resource?.dispose?.());
                    if (renderer) renderer.dispose();
                    if (composer) composer.dispose();
                    document.body.classList.remove('gl');
                    delete window.Nairobi254;
                }
            };

            if (window.ResizeObserver && canvas.parentElement) {
                resizeObserver = new ResizeObserver(resize);
                resizeObserver.observe(canvas.parentElement);
            }

            animationFrame = requestAnimationFrame(frame);
            console.info('[Nairobi254] 3D journey initialized.');
        } catch (error) {
            document.body.classList.remove('gl');
            document.body.classList.add('no-gl');
            try {
                if (renderer) renderer.dispose();
                if (composer) composer.dispose();
            } catch (_) {}
            console.error('[Nairobi254] Initialization failed; HTML fallback remains available.', error);
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
        boot();
    }
})();