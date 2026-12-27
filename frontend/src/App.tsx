import { useState,useEffect } from 'react'
import { Code,Layers2,Medal,Mail,Library,GitBranch,Play, X, Menu } from 'lucide-react';
import CertificatesSection from './components/CertificateSection';
import './App.css'


const tabs = [
    "Home",
    "Expertise",
    "Projects",
    "Certificates",
    "Contact"
]

const App = () => 
{
    const [selectedTab,setSelectedTab] = useState<number>(0);
    const [isMenuOpen,setIsMenuOpen] = useState<boolean>(false);

    useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            const index = tabs.findIndex(
                (tab) => tab.toLowerCase() === entry.target.id
            );
            if (index !== -1) setSelectedTab(index);
            }
        });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );

    tabs.forEach((tab) => {
        const el = document.getElementById(tab.toLowerCase());
        if (el) observer.observe(el);
    });

    return () => observer.disconnect();
    }, []);

    const handleTabClick = (tab: string, idx: number) => 
    {
        setSelectedTab(idx);
        const element = document.getElementById(tab.toLowerCase());
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className='flex flex-col w-full min-h-dvh bg-zinc-950 gap-4'>
            <nav className='fixed w-full px-6 py-2 z-50'>
                <div className='flex items-center justify-between md:justify-start'>
                    <h1 className='uppercase text-xl font-bold text-white'>Portfolio</h1>
                    <button className='md:hidden text-amber-800' type='button' onClick={()=>setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? (
                            <X/>
                        ):
                        (
                            <Menu/>
                        )}
                    </button>
                    <div className='hidden md:block flex-1 justify-center'>
                        <ul className='flex justify-center items-center gap-8 text-sm text-white'>
                            {
                                tabs.map((e,idx) =>(
                                    <li key={idx} onClick={() => handleTabClick(e,idx)} className={selectedTab === idx ? 'underline decoration-solid decoration-2 underline-offset-8 decoration-amber-600 hover:text-amber-700 active:text-amber-700 cursor-pointer' : 'hover:text-amber-700 active:text-amber-700 cursor-pointer'}>{e}</li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
                {
                    isMenuOpen && (
                        <ul className='md:hidden flex flex-col gap-4 px-4 py-6 bg-zinc-950/50 backdrop-blur-md rounded-lg border-b border-zinc-800 text-sm text-white'>
                            {
                                tabs.map((e,idx) =>(
                                    <li key={idx*2} onClick={() => handleTabClick(e,idx)} className={selectedTab === idx ? 'underline decoration-solid decoration-2 underline-offset-8 decoration-amber-600 hover:text-amber-700 active:text-amber-700 cursor-pointer' : 'hover:text-amber-700 active:text-amber-700 cursor-pointer'}>{e}</li>
                                ))
                            }
                        </ul>
                    )
                }
            </nav>
            <section id="home" className='relative w-full h-dvh overflow-hidden'>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(255,255,255,0.08),transparent_50%)]" />
                <img src="me.png" alt="Myself" className='h-[48%] md:h-[85%] w-full top-14 md:top-auto md:bottom-0 right-0 left-0 mx-auto md:left-auto md:right-12 object-contain object-right brightness-90 contrast-115 saturate-90 [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]'/>
                <div className="absolute inset-0 bg-gradient-to-r from-[#1d1d1f] via-[#1d1d1f]/50 to-transparent pointer-events-none" />
                <div className='absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none' />

                <div className='absolute inset-0 z-10 flex flex-col justify-end md:justify-center px-6 pt-16 md:px-16 pb-12 md:pb-0'>
                    <span className='uppercase text-xs md:text-sm text-amber-500 font-bold tracking-widest mb-2'>Hello, My Name Is</span>
                    <h1 className='text-5xl sm:text-7xl md:text-8xl text-zinc-200 font-bold'>Prem Kumar<br/>Mishra</h1>
                    <p className='text-zinc-300 text-sm font-semibold mt-2 max-w-xl md:text-base leading-relaxed'>
                        I specialize in building AI-powered full-stack applications, scalable backend architectures, and RAG pipelines. From machine learning and computer vision systems to intelligent document processing, I take complete ownership of complex codebases to deliver production-ready software.
                    </p>
                </div>
            </section>
            <section id="expertise" className='flex flex-col gap-4 px-6 py-16 scroll-mt-20'>
                <div className='flex gap-3 items-center'>
                    <Code className='text-amber-600'/>
                    <span className='text-lg md:text-xl font-semibold text-white'>Technical Expertise</span>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-2'>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60 cursor-pointer'>
                        <h2 className='text-zinc-200 font-semibold'>Full Stack</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>Scalable full-stack applications along with high-throughput asynchronous servers and robust API gateways.</p>
                        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">React</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">React Native</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">TypeScript</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">FastAPI</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Node.js</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Express</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">WebSockets</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Tailwind CSS</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Docker</span>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60 cursor-pointer'>
                        <h2 className='text-zinc-200 font-semibold'>Machine Learning &amp; AI</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>End-to-end computer vision pipelines, machine learning models, RAG retrieval architectures, and intelligent document processing systems.</p>
                        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Python</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Scikit-Learn</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">TensorFlow</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">RAG</span>
                            {/* <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">LangChain</span> */}
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">YOLO</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">OpenCV</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">LLMs</span>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60 cursor-pointer'>
                        <h2 className='text-zinc-200 font-semibold'>Data Science</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>Predictive modeling, statistical analysis, and feature engineering to uncover meaningful insights from complex datasets.</p>
                        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Pandas</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">NumPy</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">SQL</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">EDA</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Feature Engineering</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Matplotlib</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">PowerBI</span>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60 cursor-pointer'>
                        <h2 className='text-zinc-200 font-semibold'>Databases &amp; Storage</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>Relational PostgreSQL schemas, flexible MongoDB stores, Redis caching, and vector indexes built for reliable, low-latency queries.</p>
                        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">PostgreSQL</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">pgvector</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">MongoDB</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Redis</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Supabase</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">SQLAlchemy</span>
                            <span className="px-2.5 py-1 bg-amber-800/80 text-zinc-200 rounded-md text-xs">Vector Stores</span>
                        </div>
                    </div>
                </div>
            </section>
            <section id="projects" className='flex flex-col gap-4 px-6 py-16 scroll-mt-20'>
                <div className='flex gap-3 items-center'>
                    <Layers2 className='text-amber-600'/>
                    <span className='text-lg md:text-xl font-semibold text-white'>Featured Projects</span>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-2'>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60'>
                        <h2 className='text-zinc-200 font-semibold'>Enterprise RAG Application</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>End-to-end intelligent document processing system built with FastAPI, PostgreSQL pgvector for similarity search, and Groq streaming chat completion for grounded Q&A.</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Python</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">FastAPI</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">LLM</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">PostgreSql</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">PGvector</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">React</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Docker</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Tailwindcss</span>
                        </div>
                        <div className='flex text-zinc-200 gap-2  items-center mt-auto'>
                            <a className='p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg border border-zinc-700 transition-colors' target='_blank' href="https://github.com/PremKumarMishra/Intelligent-Document-Processing-System">
                                <svg className='w-8 h-8' fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z"/></svg>
                            </a>
                            <a className='flex gap-2 items-center px-4 py-2 bg-amber-800 rounded-md border border-amber-600  hover:bg-amber-700' target='_blank' href="https://my-portfolio-gilt-chi-tivhfqsftc.vercel.app/">
                                <Play/>Live Demo
                            </a>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60'>
                        <h2 className='text-zinc-200 font-semibold'>Crowdshield</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>Next-Generation Crowd Safety Platform combining edge computer vision, fluid mechanics turbulence modeling, sensor-fusion indoor positioning, multi-lingual audio AI, and instant tactile emergency alerting.</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Python</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">FastAPI</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">OpenCV</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">YOLO</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Computer Vision</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">React</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Tailwindcss</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">React Native</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Websockets</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Sarvam AI</span>
                        </div>
                        <div className='flex text-zinc-200 gap-2  items-center mt-auto'>
                            <a className='p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg border border-zinc-700 transition-colors' target='_blank' href="https://github.com/PremKumarMishra/CrowdShield">
                                <svg className='w-8 h-8' fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z"/></svg>
                            </a>
                            <a className='flex gap-2 items-center px-4 py-2 bg-amber-800 rounded-md border border-amber-600  hover:bg-amber-700' href="">
                                <Play/>Live Demo
                            </a>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60'>
                        <h2 className='text-zinc-200 font-semibold'>NYC Fare Engine</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>An end-to-end NYC taxi fare prediction application. Users select pickup and dropoff locations on an interactive map, and a FastAPI backend returns an estimated fare using a trained Gradient Boosting Regressor.</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Python</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">FastAPI</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Pydantic</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Pandas</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Scikit-Learn</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Matplotlib</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">React</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Typescript</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Tailwindcss</span>
                        </div>
                        <div className='flex text-zinc-200 gap-2  items-center mt-auto'>
                            <a className='p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg border border-zinc-700 transition-colors' target='_blank' href="https://github.com/PremKumarMishra/nyc-fare-engine">
                                <svg className='w-8 h-8' fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z"/></svg>
                            </a>
                            <a className='flex gap-2 items-center px-4 py-2 bg-amber-800 rounded-md border border-amber-600  hover:bg-amber-700' target='_blank' href="https://nyc-fare-engine.vercel.app/">
                                <Play/>Live Demo
                            </a>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3 bg-zinc-900 p-6 rounded-md border border-zinc-800 hover:border-amber-600/60'>
                        <h2 className='text-zinc-200 font-semibold'>ProxiSpeak</h2>
                        <p className='text-zinc-500 text-sm md:text-xs'>A real-time virtual office platform on an interactive 2D floor plan with WebRTC spatial audio and cosine cross-fading. Built with Socket.io, Redis, and a MongoDB 2dsphere geospatial engine for low-latency proximity voice and collaboration.</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">React</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Node JS</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Express</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">WebRTC</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Socket.io</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Web Audio API</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">Redis</span>
                            <span className="px-2.5 py-1 bg-zinc-800 text-slate-300 rounded-md text-xs">MongoDB</span>
                        </div>
                        <div className='flex text-zinc-200 gap-2  items-center mt-auto'>
                            <a className='p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg border border-zinc-700 transition-colors' target='_blank' href="https://github.com/PremKumarMishra/ProxiSpeak">
                                <svg className='w-8 h-8' fill='white' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z"/></svg>
                            </a>
                            <a className='flex gap-2 items-center px-4 py-2 bg-amber-800 rounded-md border border-amber-600  hover:bg-amber-700' href="">
                                <Play/>Live Demo
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            <section id="certificates" className='flex flex-col gap-4 scroll-mt-20 px-6 py-16'>
                <div className='flex gap-3 items-center'>
                    <Medal className='text-amber-600'/>
                    <span className='text-lg md:text-xl font-semibold text-white'>Certifications &amp; Achievements</span>
                </div>
                <CertificatesSection></CertificatesSection>
            </section>
            <section id="contact" className='scroll-mt-20 px-6 py-16'>
                <div className='flex flex-col gap-6 p-6 justify-center items-center bg-zinc-900 rounded-md border border-zinc-800 hover:border-amber-600/60'>
                    <span className='text-white text-xl md:text-4xl font-semibold'>Let's Build Something Amazing</span>
                    <p className='text-zinc-500 text-center max-w-xl'>Looking for an AI/ML developer or full-stack engineer for your next project or internship? Let's connect.</p>
                    <div className='flex mt-3 text-zinc-200 gap-2 flex-wrap justify-center'>
                        <a className='flex px-4 items-center py-2 gap-2 bg-amber-800 rounded-md border border-amber-600 hover:bg-amber-700' target='_blank' href="https://mail.google.com/mail/?view=cm&fs=1&to=prem23375@gmail.com">
                            <Mail/>Email
                        </a>
                        <a className='flex gap-2 items-center px-4 py-2 bg-zinc-800 rounded-md border border-zinc-600 hover:bg-zinc-700' target='_blank' href="https://linkedin.com/in/prem-kumar-mishra-72a246417/">
                            <Library/>LinkedIn
                        </a>
                        <a className='flex gap-2 items-center px-4 py-2 bg-zinc-800 rounded-md border border-zinc-600  hover:bg-zinc-700' target='_blank' href="https://github.com/PremKumarMishra">
                            <GitBranch/>GitHub
                        </a>
                    </div>
                </div>
            </section>
            <footer className='flex px-6 justify-center items-center mt-auto border-t border-zinc-800 py-4'>
                <span className='text-xs md:text-sm text-zinc-500'>© 2026 Prem Kumar Mishra - Career Portfolio. All rights reserved.</span>
            </footer>
        </div>
    )
}

export default App
