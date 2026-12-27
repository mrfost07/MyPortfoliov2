"use client";
import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase-client';
import { toast } from 'react-toastify';
import { User, Mail, Phone, MapPin, Github, Linkedin, Facebook, Twitter, FileText, Image as ImageIcon, Save } from 'lucide-react';
import { uploadImage } from '@/utils/upload-image';

// Defined OUTSIDE ProfileForm to prevent re-creation on every render (fixes focus loss)
const InputField = ({ icon: Icon, label, name, type = "text", placeholder, required = false, value, onChange, disabled = false, maxLength }) => (
    <div className="flex flex-col">
        <label className="mb-1.5 text-xs sm:text-sm text-gray-400 flex items-center gap-1.5">
            {Icon && <Icon size={14} />}
            {label} {required && <span className="text-pink-500">*</span>}
        </label>
        <input
            type={type}
            name={name}
            value={value || ''}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            maxLength={maxLength}
            className="w-full bg-[#0d1224] px-3 py-2.5 sm:p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3]/50 focus:border-[#16f2b3] outline-none transition-all duration-200 text-sm sm:text-base text-white placeholder-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        />
    </div>
);

const TextAreaField = ({ label, name, placeholder, rows = 3, value, onChange }) => (
    <div className="flex flex-col">
        <label className="mb-1.5 text-xs sm:text-sm text-gray-400">{label}</label>
        <textarea
            name={name}
            value={value || ''}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full bg-[#0d1224] px-3 py-2.5 sm:p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3]/50 focus:border-[#16f2b3] outline-none transition-all duration-200 text-sm sm:text-base text-white placeholder-gray-600 resize-none"
        />
    </div>
);

export default function ProfileForm() {
    const [profile, setProfile] = useState({
        name: '', designation: '', hero_word: '', short_name: '', description: '', bio: '',
        email: '', phone: '', address: '',
        github: '', facebook: '', linkedin: '', twitter: '', stackoverflow: '',
        leetcode: '', dev_username: '', resume: '', profile_image: '',
        experience_count: '', experience_label: ''
    });
    // Columns the live table actually has. hero_word/short_name and
    // experience_count/experience_label are optional (see
    // supabase-add-hero-word.sql and supabase-add-experience-stat.sql), so only
    // send what exists or the upsert fails with "column does not exist".
    const [columns, setColumns] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profile')
                .select('*')
                .limit(1)
                .maybeSingle();
            if (error) throw error;
            if (data) {
                setProfile((prev) => ({ ...prev, ...data }));
                setColumns(Object.keys(data));
            }
        } catch (error) {
            console.error(error);
            toast.error('Error fetching profile');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            setUploading(true);
            const publicUrl = await uploadImage(file, 'profile');
            setProfile(prev => ({ ...prev, profile_image: publicUrl }));
            toast.success('Image uploaded!');
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error uploading image');
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            // Drop keys the table doesn't have, so an un-migrated database
            // still saves the fields it does know about. Blank optional fields
            // are stored as NULL rather than "" so "unset" has one meaning.
            const entries = Object.entries(profile)
                .filter(([key]) => !columns || columns.includes(key))
                .map(([key, value]) =>
                    typeof value === 'string' && value.trim() === '' ? [key, null] : [key, value]
                );
            const payload = Object.fromEntries(entries);

            const { data, error } = profile.id
                ? await supabase.from('profile').update(payload).eq('id', profile.id).select()
                : await supabase.from('profile').insert(payload).select();

            if (error) throw error;

            // First save has no id yet — keep it so the next save updates
            // rather than inserting a second profile row.
            if (data?.[0]) {
                setProfile((prev) => ({ ...prev, ...data[0] }));
                setColumns(Object.keys(data[0]));
            }
            toast.success('Profile saved successfully!');
        } catch (error) {
            console.error(error);
            toast.error(error.message || 'Error updating profile');
        } finally {
            setSaving(false);
        }
    };

    // Without its columns this section can't be saved, so lock it and say why.
    const needsExperienceColumns = Boolean(columns)
        && !['experience_count', 'experience_label'].every((key) => columns.includes(key));

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-[#16f2b3] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <User className="text-[#16f2b3]" size={24} />
                    Edit Profile
                </h2>
            </div>

            {/* Basic Info Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Basic Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField icon={User} label="Name" name="name" placeholder="Your full name" required value={profile.name} onChange={handleChange} />
                    <InputField label="Designation" name="designation" placeholder="e.g., Software Engineer" required value={profile.designation} onChange={handleChange} />
                    <InputField label="Hero Word — the giant word behind your photo" name="hero_word" placeholder="Defaults to the last word of Designation" value={profile.hero_word} onChange={handleChange} />
                    <InputField label="Logo Text — navbar & menu" name="short_name" placeholder="Defaults to first name + last initial" value={profile.short_name} onChange={handleChange} />
                </div>
                <TextAreaField label="Hero Description — use {name} for pink text, {designation} for green text" name="description" placeholder="Hello,&#10;This is {name}, I'm a Professional {designation}." rows={3} value={profile.description} onChange={handleChange} />
                <TextAreaField label="About Me (Bio)" name="bio" placeholder="Detailed bio for the About section" rows={4} value={profile.bio} onChange={handleChange} />
            </div>

            {/* Roles & Experience circle */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Roles &amp; Experience Circle
                </h3>
                {needsExperienceColumns && (
                    <p className="text-sm text-yellow-400 bg-[#0d1224] border border-[#2a3241] rounded-lg p-3">
                        To edit these, run supabase-add-experience-stat.sql once in the Supabase SQL Editor, then reload this page.
                    </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Number — the big figure beside your bio" name="experience_count" placeholder="Blank = count of your Experience entries" maxLength={8} disabled={needsExperienceColumns} value={profile.experience_count} onChange={handleChange} />
                    <InputField label="Label — the text under the number" name="experience_label" placeholder="Blank = Roles & Experience" maxLength={40} disabled={needsExperienceColumns} value={profile.experience_label} onChange={handleChange} />
                </div>
                <p className="text-xs text-gray-500">
                    The job list itself (title, company, duration) is edited in the Experience tab.
                </p>
            </div>

            {/* Contact Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <InputField icon={Mail} label="Email" name="email" type="email" placeholder="your@email.com" value={profile.email} onChange={handleChange} />
                    <InputField icon={Phone} label="Phone" name="phone" placeholder="+1 234 567 890" value={profile.phone} onChange={handleChange} />
                    <InputField icon={MapPin} label="Address" name="address" placeholder="City, Country" value={profile.address} onChange={handleChange} />
                </div>
            </div>

            {/* Social Links Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Social Links
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField icon={Github} label="GitHub" name="github" placeholder="https://github.com/username" value={profile.github} onChange={handleChange} />
                    <InputField icon={Linkedin} label="LinkedIn" name="linkedin" placeholder="https://linkedin.com/in/username" value={profile.linkedin} onChange={handleChange} />
                    <InputField icon={Facebook} label="Facebook" name="facebook" placeholder="https://facebook.com/username" value={profile.facebook} onChange={handleChange} />
                    <InputField icon={Twitter} label="Twitter" name="twitter" placeholder="https://twitter.com/username" value={profile.twitter} onChange={handleChange} />
                    <InputField label="StackOverflow" name="stackoverflow" placeholder="https://stackoverflow.com/users/..." value={profile.stackoverflow} onChange={handleChange} />
                    <InputField label="LeetCode" name="leetcode" placeholder="https://leetcode.com/username" value={profile.leetcode} onChange={handleChange} />
                    <InputField label="Dev.to Username" name="dev_username" placeholder="your-dev-username" value={profile.dev_username} onChange={handleChange} />
                </div>
            </div>

            {/* Resume & Image Section */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider border-b border-[#2a3241] pb-2">
                    Resume & Profile Image
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField icon={FileText} label="Resume URL" name="resume" placeholder="Link to your resume" value={profile.resume} onChange={handleChange} />
                    <div className="flex flex-col">
                        <label className="mb-1.5 text-sm text-gray-400 flex items-center gap-1.5">
                            <ImageIcon size={14} />
                            Profile Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={uploading}
                            className="block w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-violet-600 file:text-white hover:file:bg-violet-700 cursor-pointer"
                        />
                    </div>
                </div>
                {profile.profile_image && (
                    <div className="flex justify-center sm:justify-start">
                        <img
                            src={profile.profile_image}
                            alt="Profile"
                            className="h-24 w-24 object-cover rounded-full border-2 border-[#16f2b3]"
                        />
                    </div>
                )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#2a3241]">
                <button
                    type="submit"
                    disabled={saving || uploading}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#16f2b3] text-[#0d1224] px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-all disabled:opacity-50"
                >
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save Profile'}
                </button>
            </div>
        </form>
    );
}
