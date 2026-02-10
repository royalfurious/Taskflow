import { Link } from "react-router-dom";
import tasksImg from "../assets/tasks.jpeg";

const Landing = () => {
    return (
        <div className="min-h-screen bg-grid">
            <div className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                      <div className="space-y-6 fade-up">
                        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                            TaskFlow: A focused workspace for shipping secure, scalable product ideas.
                        </h1>
                        <p className="text-lg text-slate-600">
                            TaskFlow gives you authentication, a personal dashboard, and a
                            clean task engine to prove your full-stack chops in one place.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/register"
                                className="px-5 py-3 rounded-full bg-ink text-white hover:bg-slate-900 transition"
                            >
                                Create account
                            </Link>
                            <Link
                                to="/login"
                                className="px-5 py-3 rounded-full border border-slate-300 text-slate-700 hover:border-slate-400 transition"
                            >
                                Sign in
                            </Link>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center fade-up">
                        <img
                            src={tasksImg}
                            alt="Task board illustration"
                            className="max-w-xs md:max-w-sm lg:max-w-md w-full h-auto rounded-2xl shadow-glow border border-white/60 bg-white/80"
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
