"use client";
import { useState, useEffect } from 'react';
import { supabase } from '@/utils/supabase-client';
import { toast } from 'react-toastify';
import { uploadImage } from '@/utils/upload-image';
import { Trash2, Edit2, ChevronUp, ChevronDown, Award } from 'lucide-react';

export default function CertificatesForm() {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        issuer: '',
        date: '',
        description: '',
        image: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchCertificates();
    }, []);

    const fetchCertificates = async () => {
        try {
            const { data, error } = await supabase
                .from('certificates')
                .select('*')
                .order('order_index', { ascending: true });
            if (error) throw error;
            setCertificates(data || []);
        } catch (error) {
            console.error(error);
            toast.error('Error fetching certificates');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
            setUploading(true);
            const publicUrl = await uploadImage(file, 'certificates');
            setFormData(prev => ({ ...prev, image: publicUrl }));
            toast.success('Certificate image uploaded!');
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
        try {
            const payload = {
                ...formData,
                image: formData.image && formData.image.trim() !== '' ? formData.image : null,
                order_index: editingId ? formData.order_index : certificates.length
            };

            if (editingId) {
                const { error } = await supabase.from('certificates').update(payload).eq('id', editingId);
                if (error) throw error;
                toast.success('Certificate updated!');
            } else {
                const { id, ...insertPayload } = payload;
                const { error } = await supabase.from('certificates').insert(insertPayload);
                if (error) throw error;
                toast.success('Certificate added!');
            }
            resetForm();
            fetchCertificates();
        } catch (error) {
            console.error('Error saving certificate:', error);
            toast.error('Error saving certificate');
        }
    };

    const resetForm = () => {
        setFormData({ title: '', issuer: '', date: '', description: '', image: '' });
        setEditingId(null);
    };

    const handleEdit = (item) => {
        setFormData({
            ...item,
            image: item.image || ''
        });
        setEditingId(item.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this certificate?')) return;
        try {
            const { error } = await supabase.from('certificates').delete().eq('id', id);
            if (error) throw error;
            toast.success('Certificate deleted!');
            fetchCertificates();
        } catch (error) {
            toast.error('Error deleting certificate');
        }
    };

    const moveItem = async (index, direction) => {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= certificates.length) return;

        const items = [...certificates];
        const [removed] = items.splice(index, 1);
        items.splice(newIndex, 0, removed);

        const updates = items.map((item, i) => ({ id: item.id, order_index: i }));

        // Optimistic: reflect the new order immediately, then persist the rows
        // in parallel rather than one sequential round trip each.
        setCertificates(items.map((item, i) => ({ ...item, order_index: i })));

        try {
            const results = await Promise.all(
                updates.map((update) =>
                    supabase.from('certificates').update({ order_index: update.order_index }).eq('id', update.id)
                )
            );
            const failed = results.find((r) => r.error);
            if (failed) throw failed.error;
        } catch (error) {
            console.error(error);
            toast.error('Error reordering');
            fetchCertificates();
        }
    };

    if (loading) return <div className="text-center py-8">Loading...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
                <Award className="text-[#16f2b3]" size={24} />
                {editingId ? 'Edit Certificate' : 'Add Certificate'}
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 bg-[#0d1224] p-4 rounded-lg border border-[#2a3241]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Certificate Title *</label>
                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., AWS Certified Solutions Architect"
                            required
                            className="w-full bg-[#1a202c] p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3] focus:border-transparent transition-all"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Issuing Organization</label>
                        <input
                            name="issuer"
                            value={formData.issuer}
                            onChange={handleChange}
                            placeholder="e.g., Amazon Web Services"
                            className="w-full bg-[#1a202c] p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3] focus:border-transparent transition-all"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Date Obtained</label>
                        <input
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="e.g., January 2024"
                            className="w-full bg-[#1a202c] p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3] focus:border-transparent transition-all"
                        />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                        <label className="mb-1 text-sm text-gray-400">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Brief description of the certification"
                            rows="2"
                            className="w-full bg-[#1a202c] p-3 rounded-lg border border-[#2a3241] focus:ring-2 focus:ring-[#16f2b3] focus:border-transparent transition-all resize-none"
                        />
                    </div>
                    <div className="flex flex-col md:col-span-2">
                        <label className="mb-2 text-sm text-gray-400">Certificate Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            disabled={uploading}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-600 file:text-white hover:file:bg-violet-700 cursor-pointer"
                        />
                        {formData.image && (
                            <div className="mt-3">
                                <img src={formData.image} alt="Preview" className="max-h-48 w-auto object-contain rounded-lg border border-[#2a3241]" />
                            </div>
                        )}
                    </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={uploading}
                        className="flex-1 sm:flex-none bg-[#16f2b3] text-[#0d1224] px-6 py-3 rounded-lg font-bold hover:opacity-90 transition-all disabled:opacity-50"
                    >
                        {uploading ? 'Uploading...' : editingId ? 'Update' : 'Add Certificate'}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="flex-1 sm:flex-none bg-gray-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-700 transition-all"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {/* List */}
            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-300">Your Certificates ({certificates.length})</h3>
                {certificates.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No certificates yet. Add your first one above!</p>
                ) : (
                    certificates.map((item, index) => (
                        <div key={item.id} className="bg-[#0d1224] p-4 rounded-lg border border-[#2a3241] flex flex-col sm:flex-row gap-4">
                            {/* Reorder Controls */}
                            <div className="flex sm:flex-col justify-center gap-1">
                                <button
                                    onClick={() => moveItem(index, -1)}
                                    disabled={index === 0}
                                    className="p-2 text-gray-400 hover:text-white disabled:opacity-30 transition-all"
                                >
                                    <ChevronUp size={20} />
                                </button>
                                <button
                                    onClick={() => moveItem(index, 1)}
                                    disabled={index === certificates.length - 1}
                                    className="p-2 text-gray-400 hover:text-white disabled:opacity-30 transition-all"
                                >
                                    <ChevronDown size={20} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col sm:flex-row gap-4">
                                {item.image && (
                                    <img src={item.image} alt={item.title} className="w-full sm:w-32 h-24 object-cover rounded-lg border border-[#2a3241]" />
                                )}
                                <div className="flex-1">
                                    <h4 className="font-bold text-lg">{item.title}</h4>
                                    {item.issuer && <p className="text-sm text-[#16f2b3]">{item.issuer}</p>}
                                    {item.date && <p className="text-xs text-gray-500">{item.date}</p>}
                                    {item.description && <p className="text-sm text-gray-400 mt-1 line-clamp-2">{item.description}</p>}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex sm:flex-col gap-2 justify-end">
                                <button
                                    onClick={() => handleEdit(item)}
                                    className="p-3 text-blue-400 hover:bg-[#1a202c] rounded-lg transition-all"
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="p-3 text-red-400 hover:bg-[#1a202c] rounded-lg transition-all"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
