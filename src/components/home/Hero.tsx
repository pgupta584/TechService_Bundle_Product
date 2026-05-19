import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, Zap, ChevronDown, Play } from 'lucide-react';
import { COMPANY } from '../../lib/constants';

const SLIDES = [
	{
		img: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&h=900&fit=crop&q=90',
		heading: 'Powering India with',
		highlight: 'Quality & Trust',
		sub: 'Premium cables, switchgears & electrical solutions engineered for every project.',
	},
	{
		img: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1600&h=900&fit=crop&q=90',
		heading: 'Advanced Power',
		highlight: 'Distribution Systems',
		sub: 'ISI-certified switchgears and distribution panels for safe, reliable electricity.',
	},
	{
		img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1600&h=900&fit=crop&q=90',
		heading: 'Expert Electricians',
		highlight: 'On Every Project',
		sub: 'Skilled workforce delivering world-class installation and commissioning services.',
	},
	{
		img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600&h=900&fit=crop&q=90',
		heading: 'Industrial-Grade',
		highlight: 'Electrical Panels',
		sub: 'Custom MCC, PCC, and APFC panels built to exacting standards for industry.',
	},
  {
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=900&fit=crop&q=90',
    heading: 'Energy-Efficient',
    highlight: 'LED Lighting',
    sub: 'BEE star-rated LED solutions cutting energy costs by up to 60%.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const textRef = useRef<HTMLDivElement>(null);
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => setCurrent(idx);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, 5500);
  };

	useEffect(() => {
		startAuto();
		return () => {
			if (intervalRef.current) clearInterval(intervalRef.current);
		};
	}, []);

	// GSAP text reveal on slide change
	useEffect(() => {
		if (!textRef.current) return;
		const els = textRef.current.querySelectorAll('.gsap-text');
		gsap.fromTo(
			els,
			{ y: 40, opacity: 0 },
			{ y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: 'power3.out' }
		);
	}, [current]);

	const scrollDown = () => {
		window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
	};

	return (
		<section className="relative h-screen min-h-[600px] max-h-[960px] overflow-hidden flex items-center">
			{/* ── Slide Images (Ken Burns zoom) ── */}
			<AnimatePresence initial={false}>
				<motion.div
					key={current}
					className="absolute inset-0 z-0"
					initial={{ opacity: 0, scale: 1.08 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 1.4, ease: 'easeInOut' }}
				>
					<img
						src={SLIDES[current].img}
						alt={SLIDES[current].heading}
						className="w-full h-full object-cover"
					/>
				</motion.div>
			</AnimatePresence>

			{/* ── Multi-layer Overlay ── */}
			<div className="absolute inset-0 z-10 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
			<div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/80 via-transparent to-primary/20" />

			{/* ── Circuit pattern ── */}
			<div
				className="absolute inset-0 z-10 opacity-[0.04]"
				style={{
					backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fff' stroke-width='0.5'%3E%3Cpath d='M30 0v20M30 40v20M0 30h20M40 30h20'/%3E%3Ccircle cx='30' cy='30' r='3' fill='%23fff'/%3E%3C/g%3E%3C/svg%3E")`,
				}}
			/>

			{/* ── Content ── */}
			<div className="relative z-20 container-max px-4 sm:px-6 lg:px-8 w-full">
				<div className="max-w-3xl" ref={textRef}>
					{/* Badge */}
					<motion.div
						key={`badge-${current}`}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.2 }}
						className="gsap-text inline-flex items-center gap-2 bg-accent/20 backdrop-blur-md border border-accent/40 rounded-full px-4 py-1.5 mb-6"
					>
						<Zap className="w-4 h-4 text-accent fill-accent" />
						<span className="text-white/95 text-sm font-semibold tracking-wide">
							{COMPANY.name} — Since {COMPANY.founded}
						</span>
					</motion.div>

					{/* Heading */}
					<h1 className="gsap-text font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-extrabold text-white leading-[1.1] tracking-tight">
						{SLIDES[current].heading}{' '}
						<span className="relative inline-block">
							<span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">
								{SLIDES[current].highlight}
							</span>
							{/* Underline glow */}
							<span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-accent/70 to-transparent rounded-full" />
						</span>
					</h1>

					{/* Sub */}
					<p className="gsap-text mt-5 text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">
						{SLIDES[current].sub}
					</p>

					{/* CTAs */}
					<div className="gsap-text mt-8 flex flex-wrap gap-4 items-center">
						<Link
							to="/products"
							className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-accent/30 hover:shadow-accent/50 hover:-translate-y-0.5 transition-all duration-300"
						>
							Explore Products
							<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
						</Link>
						<Link
							to="/contact"
							className="group inline-flex items-center gap-2 border-2 border-white/40 hover:border-white bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-300"
						>
							<Play size={16} className="fill-white" />
							Get a Quote
						</Link>
					</div>

					{/* Trust badges */}
					<div className="gsap-text mt-10 flex flex-wrap gap-3">
						{['ISI Certified', 'Pan-India Delivery', 'ISO 9001:2015', '25+ Years Trust'].map((b) => (
							<span
								key={b}
								className="text-xs font-semibold text-white/70 border border-white/20 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full"
							>
								✓ {b}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* ── Slide Dots ── */}
			<div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2">
				{SLIDES.map((_, i) => (
					<button
						key={i}
						onClick={() => {
							goTo(i);
							if (intervalRef.current) clearInterval(intervalRef.current);
							startAuto();
						}}
						className={`transition-all duration-400 rounded-full ${
							i === current
								? 'w-8 h-2.5 bg-accent'
								: 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
						}`}
					/>
				))}
			</div>

			{/* ── Slide Counter ── */}
			<div className="absolute top-6 right-8 z-20 hidden md:flex items-center gap-2 text-white/60 text-sm font-mono">
				<span className="text-white font-bold text-base">
					{String(current + 1).padStart(2, '0')}
				</span>
				<span className="w-12 h-px bg-white/30 relative overflow-hidden">
					<motion.span
						className="absolute inset-y-0 left-0 bg-accent"
						initial={{ width: '0%' }}
						animate={{ width: '100%' }}
						key={current}
						transition={{ duration: 5.5, ease: 'linear' }}
					/>
				</span>
				<span>{String(SLIDES.length).padStart(2, '0')}</span>
			</div>

			{/* ── Scroll Down ── */}
			<button
				onClick={scrollDown}
				className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/50 hover:text-white transition-colors"
			>
				<span className="text-[10px] font-semibold tracking-widest uppercase">Scroll</span>
				<motion.div
					animate={{ y: [0, 6, 0] }}
					transition={{ duration: 1.5, repeat: Infinity }}
				>
					<ChevronDown size={20} />
				</motion.div>
			</button>

			{/* ── Bottom Wave ── */}
			<div className="absolute bottom-0 left-0 right-0 z-20">
				<svg viewBox="0 0 1440 60" fill="none" className="w-full">
					<path
						d="M0 30L60 26C120 22 240 14 360 16C480 18 600 30 720 34C840 38 960 34 1080 28C1200 22 1320 14 1380 10L1440 6V60H0V30Z"
						fill="#FAFBFC"
					/>
				</svg>
			</div>
		</section>
	);
}

