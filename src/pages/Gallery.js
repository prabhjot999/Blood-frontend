import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Simple gallery page with responsive grid and lightbox viewer
export default function Gallery() {
	// Image data (can be replaced with real assets later)
	const images = useMemo(
		() => [
			{ id: 1, src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop', alt: 'Donor smiling after donation' },
			{ id: 2, src: 'https://images.unsplash.com/photo-1584516150909-c43483ee7932?q=80&w=1600&auto=format&fit=crop', alt: 'Nurse preparing equipment' },
			{ id: 3, src: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1600&auto=format&fit=crop', alt: 'Blood donation camp crowd' },
			{ id: 4, src: 'https://images.unsplash.com/photo-1516542076529-1ea3854896e1?q=80&w=1600&auto=format&fit=crop', alt: 'Volunteers organizing supplies' },
			{ id: 5, src: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=1600&auto=format&fit=crop', alt: 'Medical professional checking vitals' },
			{ id: 6, src: 'https://images.unsplash.com/photo-1576765608305-6b86b52678a1?q=80&w=1600&auto=format&fit=crop', alt: 'Donation bed area' },
			{ id: 7, src: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1600&auto=format&fit=crop', alt: 'Group photo of donors' },
			{ id: 8, src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop', alt: 'Registration desk volunteers' },
			{ id: 9, src: 'https://images.unsplash.com/photo-1516570161787-2fd917215a42?q=80&w=1600&auto=format&fit=crop', alt: 'Post-donation refreshments' },
			{ id: 10, src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1600&auto=format&fit=crop', alt: 'Celebrating successful drive' },
			{ id: 11, src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop', alt: 'Volunteer helping donor' },
			{ id: 12, src: 'https://images.unsplash.com/photo-1519681393700-8508f3ddc467?q=80&w=1600&auto=format&fit=crop', alt: 'Health check-up' },
		],
		[]
	);

	const [lightboxIndex, setLightboxIndex] = useState(null);

	const openLightbox = (index) => setLightboxIndex(index);
	const closeLightbox = () => setLightboxIndex(null);
	const nextImage = () => setLightboxIndex((i) => (i + 1) % images.length);
	const prevImage = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length);

	return (
		<div className="py-12">
			<div className="container mx-auto px-4">
				<div className="mb-8 text-center">
					<h1 className="text-3xl md:text-4xl font-extrabold text-blood-700">Gallery & Memories</h1>
					<p className="mt-2 text-gray-600">Snapshots from our past donation drives and community moments.</p>
				</div>

				{/* Grid */}
				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
					{images.map((img, idx) => (
						<motion.button
							key={img.id}
							onClick={() => openLightbox(idx)}
							className="group relative block focus:outline-none rounded-xl overflow-hidden"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, delay: idx * 0.03 }}
						>
							<img
								src={img.src}
								alt={img.alt}
								loading="lazy"
								className="h-36 sm:h-44 md:h-52 lg:h-56 w-full object-cover transform transition-transform duration-300 group-hover:scale-110"
							/>
							<div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
							<div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
								<span className="inline-block text-xs px-2 py-1 rounded-md bg-white/90 text-gray-800 font-medium shadow">{img.alt}</span>
							</div>
						</motion.button>
					))}
				</div>
			</div>

			{/* Lightbox */}
			<AnimatePresence>
				{lightboxIndex !== null && (
					<motion.div
						className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						<button
							aria-label="Close"
							onClick={closeLightbox}
							className="absolute top-4 right-4 text-white/80 hover:text-white"
						>
							<svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
						</button>

						<button onClick={prevImage} className="absolute left-4 md:left-8 text-white/80 hover:text-white p-2">◀</button>
						<button onClick={nextImage} className="absolute right-4 md:right-8 text-white/80 hover:text-white p-2">▶</button>

						<motion.img
							key={images[lightboxIndex].id}
							src={images[lightboxIndex].src}
							alt={images[lightboxIndex].alt}
							initial={{ scale: 0.95, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.95, opacity: 0 }}
							className="max-h-[80vh] w-auto rounded-xl shadow-2xl"
						/>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

