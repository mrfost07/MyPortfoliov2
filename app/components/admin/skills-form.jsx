"use client";
import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase-client';
import { toast } from 'react-toastify';
import { Code, Check, Star, Plus, Trash2 } from 'lucide-react';

const AVAILABLE_SKILLS = [
    "HTML", "CSS", "JS", "React", "Next JS", "Nuxt JS", "Node JS", "Vue", "Angular", "Docker", "Photoshop", "Illustrator", "Svelte", "GCP", "Azure", "Fastify", "Haxe", "Ionic", "Markdown", "Microsoft Office", "Picsart", "Sketch", "Unity", "WolframAlpha", "Adobe XD", "After Effects", "Bootstrap", "Bulma", "CapacitorJs", "Coffeescript", "MemSQL", "C", "C++", "C#", "Python", "Java", "Julia", "Matlab", "Swift", "Ruby", "Kotlin", "Go", "PHP", "Flutter", "Dart", "Typescript", "Git", "Figma", "Canva", "Ubuntu", "MongoDB", "Tailwind", "ViteJS", "VuetifyJS", "MySQL", "PostgreSQL", "AWS", "Firebase", "Blender", "Premiere Pro", "Adobe Audition", "Deno", "Django", "Gimp", "Graphql", "Lightroom", "MaterialUI", "Nginx", "Numpy", "OpenCV", "Pytorch", "Selenium", "Strapi", "Tensorflow", "Webex", "Wordpress"
];

// Group skills by category for better organization
const SKILL_CATEGORIES = {
    "Languages": ["HTML", "CSS", "JS", "Typescript", "Python", "Java", "C", "C++", "C#", "Go", "PHP", "Ruby", "Kotlin", "Swift", "Dart", "Julia", "Coffeescript", "Matlab"],
    "Frontend": ["React", "Next JS", "Vue", "Nuxt JS", "Angular", "Svelte", "Bootstrap", "Tailwind", "MaterialUI", "VuetifyJS", "Bulma"],
    "Backend": ["Node JS", "Django", "Fastify", "Strapi", "Deno", "Nginx"],
    "Mobile": ["Flutter", "Ionic", "CapacitorJs"],
    "Database": ["MongoDB", "MySQL", "PostgreSQL", "MemSQL", "Firebase"],
    "Cloud & DevOps": ["Docker", "AWS", "GCP", "Azure", "Git", "Ubuntu"],
    "AI/ML": ["Tensorflow", "Pytorch", "OpenCV", "Numpy", "Selenium"],
    "Design": ["Figma", "Photoshop", "Illustrator", "Adobe XD", "Canva", "Sketch", "Gimp", "Lightroom"],
    "Video/3D": ["Blender", "Premiere Pro", "After Effects", "Adobe Audition", "Unity"],
    "Other": ["ViteJS", "Graphql", "Markdown", "Microsoft Office", "Picsart", "WolframAlpha", "Webex", "Wordpress", "Haxe"]
};

// The hero card only has room for a handful before it overflows the column.
const HERO_LIMIT = 6;

export default function SkillsForm() {
    const [skills, setSkills] = useState([]);
    // show_in_hero is optional (see supabase-add-hero-skills.sql) — only write
    // it when the table actually has the column.
    const [hasHeroColumn, setHasHeroColumn] = useState(false);
    const [customName, setCustomName] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const { data, error } = await supabase.from('skills').select('*').order('name');
            if (error) throw error;
            setSkills(data || []);
            if (data?.length) setHasHeroColumn('show_in_hero' in data[0]);
        } catch (error) {
            console.error(error);
            toast.error('Error fetching skills');
        } finally {
            setLoading(false);
        }
    };

    const rowFor = (name) => skills.find((s) => s.name === name);
    const enabledSkills = skills.filter((s) => s.is_enabled);
    const heroSkills = enabledSkills.filter((s) => s.show_in_hero);

    const toggleSkill = async (name) => {
        const existing = rowFor(name);
        const nextEnabled = !existing?.is_enabled;
        setSaving(true);

        try {
            if (existing) {
                const patch = { is_enabled: nextEnabled };
                // Dropping a skill shouldn't leave it starred in the hero.
                if (!nextEnabled && hasHeroColumn) patch.show_in_hero = false;

                const { error } = await supabase.from('skills').update(patch).eq('id', existing.id);
                if (error) throw error;
                setSkills((prev) => prev.map((s) => (s.id === existing.id ? { ...s, ...patch } : s)));
            } else {
                const { data, error } = await supabase
                    .from('skills')
                    .insert({ name, is_enabled: true })
                    .select();
                if (error) throw error;
                if (data?.[0]) setSkills((prev) => [...prev, data[0]]);
            }
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error updating skill');
        } finally {
            setSaving(false);
        }
    };

    const toggleHero = async (skill) => {
        if (!hasHeroColumn) {
            toast.error('Run supabase-add-hero-skills.sql to enable hero highlights.');
            return;
        }

        const next = !skill.show_in_hero;
        if (next && heroSkills.length >= HERO_LIMIT) {
            toast.error(`The hero card fits ${HERO_LIMIT} items — unstar one first.`);
            return;
        }

        setSaving(true);
        try {
            const { error } = await supabase
                .from('skills')
                .update({ show_in_hero: next })
                .eq('id', skill.id);
            if (error) throw error;
            setSkills((prev) => prev.map((s) => (s.id === skill.id ? { ...s, show_in_hero: next } : s)));
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error updating hero list');
        } finally {
            setSaving(false);
        }
    };

    const addCustomSkill = async (e) => {
        e.preventDefault();
        const name = customName.trim();
        if (!name) return;

        if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
            toast.error(`"${name}" is already in your list.`);
            return;
        }

        setSaving(true);
        try {
            const { data, error } = await supabase
                .from('skills')
                .insert({ name, is_enabled: true })
                .select();
            if (error) throw error;
            if (data?.[0]) setSkills((prev) => [...prev, data[0]]);
            setCustomName('');
            toast.success(`Added "${name}".`);
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error adding skill');
        } finally {
            setSaving(false);
        }
    };

    const removeSkill = async (skill) => {
        if (!confirm(`Remove "${skill.name}" completely?`)) return;
        setSaving(true);
        try {
            const { error } = await supabase.from('skills').delete().eq('id', skill.id);
            if (error) throw error;
            setSkills((prev) => prev.filter((s) => s.id !== skill.id));
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error removing skill');
        } finally {
            setSaving(false);
        }
    };

    // Anything the fixed catalogue doesn't know about was added by hand.
    const customSkills = skills.filter((s) => !AVAILABLE_SKILLS.includes(s.name));

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-[#16f2b3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Code className="text-[#16f2b3]" size={24} />
                    Manage Skills
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="bg-[#16f2b3] text-[#0d1224] px-2 py-1 rounded font-bold">
                        {enabledSkills.length}
                    </span>
                    selected
                </div>
            </div>

            {/* ---------- Hero highlights ---------- */}
            <div className="space-y-3 bg-[#0d1224] border border-[#2a3241] rounded-xl p-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                        <Star size={16} className="text-yellow-400" />
                        Hero list
                    </h3>
                    <span className="text-xs text-gray-500">
                        {heroSkills.length}/{HERO_LIMIT} starred
                    </span>
                </div>
                <p className="text-gray-400 text-sm">
                    These show in the card beside your photo at the top of the page.
                    Star up to {HERO_LIMIT} of your selected skills — if none are
                    starred, the first few are used automatically.
                </p>

                {!hasHeroColumn && (
                    <p className="text-xs text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-2.5">
                        Run <code className="font-mono">supabase-add-hero-skills.sql</code> in the
                        Supabase SQL editor to turn this on.
                    </p>
                )}

                {enabledSkills.length === 0 ? (
                    <p className="text-sm text-gray-500">Select some skills below first.</p>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {enabledSkills.map((skill) => (
                            <button
                                key={skill.id}
                                type="button"
                                onClick={() => toggleHero(skill)}
                                disabled={saving || !hasHeroColumn}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 disabled:opacity-50 ${skill.show_in_hero
                                    ? 'bg-yellow-400 text-[#0d1224]'
                                    : 'bg-[#1a202c] text-gray-400 border border-[#2a3241] hover:border-yellow-400 hover:text-yellow-400'
                                    }`}
                            >
                                <Star size={13} fill={skill.show_in_hero ? 'currentColor' : 'none'} />
                                {skill.name}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* ---------- Add your own ---------- */}
            <form onSubmit={addCustomSkill} className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Add your own
                </h3>
                <p className="text-gray-400 text-sm">
                    Not in the list below? Add anything — e.g. &ldquo;Web Development&rdquo;
                    or &ldquo;UI/UX Design&rdquo;. Items without a matching icon show their
                    first letter instead.
                </p>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={customName}
                        maxLength={40}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="e.g. Web Development"
                        className="flex-1 bg-[#0d1224] px-3 py-2.5 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3]/50 focus:border-[#16f2b3] outline-none transition-all text-sm text-white placeholder-gray-600"
                    />
                    <button
                        type="submit"
                        disabled={saving || !customName.trim()}
                        className="flex items-center gap-1.5 bg-[#16f2b3] text-[#0d1224] px-4 py-2.5 rounded-lg font-bold text-sm disabled:opacity-50"
                    >
                        <Plus size={16} />
                        Add
                    </button>
                </div>

                {customSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                        {customSkills.map((skill) => (
                            <span
                                key={skill.id}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-[#1a202c] border border-[#2a3241] text-gray-300"
                            >
                                {skill.name}
                                <button
                                    type="button"
                                    onClick={() => removeSkill(skill)}
                                    disabled={saving}
                                    className="text-gray-500 hover:text-red-400 transition-colors"
                                    aria-label={`Remove ${skill.name}`}
                                >
                                    <Trash2 size={13} />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </form>

            {/* ---------- Catalogue ---------- */}
            <div className="space-y-6">
                <p className="text-gray-400 text-sm">
                    Click a skill to toggle it on or off. Selected skills appear in the
                    sliding stack on your portfolio.
                </p>

                {Object.entries(SKILL_CATEGORIES).map(([category, names]) => (
                    <div key={category} className="space-y-3">
                        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                            {category}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {names.map((name) => {
                                const isEnabled = Boolean(rowFor(name)?.is_enabled);
                                return (
                                    <button
                                        key={name}
                                        type="button"
                                        onClick={() => toggleSkill(name)}
                                        disabled={saving}
                                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 disabled:opacity-50 ${isEnabled
                                            ? 'bg-[#16f2b3] text-[#0d1224]'
                                            : 'bg-[#0d1224] text-gray-400 border border-[#2a3241] hover:border-[#16f2b3] hover:text-[#16f2b3]'
                                            }`}
                                    >
                                        {isEnabled && <Check size={14} />}
                                        {name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
