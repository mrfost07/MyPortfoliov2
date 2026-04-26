"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import './ScrollingMasonry.css';

/**
 * ScrollingMasonry - A 3-column vertically scrolling masonry grid
 * that displays project images with hover overlays.
 * Columns alternate scroll direction for visual interest.
 * 
 * @param {Object[]} projects - Array of project objects with image, name, role, demo fields
 * @param {number} speed - Animation duration in seconds (default: 80)
 * @param {string} height - CSS height value (default: "100%")
 */
export default function ScrollingMasonry({ projects = [], speed = 80, height = "100%" }) {
    // Distribute projects across 3 columns in round-robin
    const columns = useMemo(() => {
        const cols = [[], [], []];
        projects.forEach((project, i) => {
            cols[i % 3].push(project);
        });
        return cols;
    }, [projects]);

    // Direction alternates: normal, reverse, normal
    const directions = ["normal", "reverse", "normal"];

    if (!projects || projects.length === 0) return null;

    return (
        <div className="scrolling-masonry-grid" style={{ height }}>
            {columns.map((colProjects, colIndex) => {
                // Skip empty columns
                if (colProjects.length === 0) return null;

                // Duplicate items for seamless infinite scroll
                const duplicated = [...colProjects, ...colProjects];

                return (
                    <div key={colIndex} className="scroll-column">
                        <div
                            className="scroll-track"
                            style={{
                                animationDuration: `${speed + colIndex * 15}s`,
                                animationDirection: directions[colIndex],
                            }}
                        >
                            {duplicated.map((project, index) => (
                                <MasonryCard
                                    key={`${colIndex}-${index}`}
                                    project={project}
                                />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function MasonryCard({ project }) {
    const Wrapper = project.demo ? Link : "div";
    const wrapperProps = project.demo
        ? { href: project.demo, target: "_blank", rel: "noopener noreferrer" }
        : {};

    return (
        <Wrapper {...wrapperProps} className="masonry-card">
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.name || "Project"}
                    loading="lazy"
                />
            ) : (
                <div
                    style={{
                        width: "100%",
                        aspectRatio: "4/3",
                        background: "linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.3))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem" }}>
                        {project.name || "No Image"}
                    </span>
                </div>
            )}
            <div className="masonry-overlay-bg">
                <div className="masonry-overlay-content">
                    <h3>{project.name}</h3>
                    {project.role && <p>{project.role}</p>}
                </div>
            </div>
        </Wrapper>
    );
}
