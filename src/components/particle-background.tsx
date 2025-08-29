"use client"

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useTheme } from 'next-themes';

const ParticleBackground: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const { resolvedTheme } = useTheme();

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        mountRef.current.appendChild(renderer.domElement);

        const particleCount = 1000;
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
            
            velocities[i * 3] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
            velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
        }
        
        const particles = new THREE.BufferGeometry();
        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const lightColor = new THREE.Color(0x575A6B); 
        const darkColor = new THREE.Color(0xD0D0FF);
        
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.015,
            color: resolvedTheme === 'dark' ? darkColor : lightColor,
        });

        const particleSystem = new THREE.Points(particles, particleMaterial);
        scene.add(particleSystem);
        
        camera.position.z = 5;

        const mouse = new THREE.Vector2();
        const handleMouseMove = (event: MouseEvent) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);
        
        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();
            
            const positionAttribute = particleSystem.geometry.getAttribute('position') as THREE.BufferAttribute;
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                let x = positionAttribute.getX(i);
                let y = positionAttribute.getY(i);
                let z = positionAttribute.getZ(i);

                x += velocities[i3] * 0.1;
                y += velocities[i3 + 1] * 0.1;
                z += velocities[i3 + 2] * 0.1;
                
                x += Math.sin(elapsedTime + i) * 0.001;
                y += Math.cos(elapsedTime + i) * 0.001;

                if (x > 5 || x < -5 || y > 5 || y < -5 || z > 5 || z < -5) {
                    x = (Math.random() - 0.5) * 10;
                    y = (Math.random() - 0.5) * 10;
                    z = (Math.random() - 0.5) * 10;
                }

                positionAttribute.setXYZ(i, x, y, z);
            }
            positionAttribute.needsUpdate = true;

            particleSystem.rotation.y = elapsedTime * 0.02 + mouse.x * 0.2;
            particleSystem.rotation.x = elapsedTime * 0.02 + mouse.y * 0.2;
            
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, [resolvedTheme]);

    return <div ref={mountRef} className="absolute top-0 left-0 w-full h-full" />;
};

export default ParticleBackground;
