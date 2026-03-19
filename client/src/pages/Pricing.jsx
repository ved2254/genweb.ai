import { ArrowLeft, Check, Coins } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react"
const plans = [
    {
        name: "Free",
        price: "₹0",
        credits: "100 Credits",
        features: [
            "Basic AI Generation",
            "Limited Templates",
            "Community Support",
        ],
        button: "Get Started",
        highlight: false,
    },
    {
        name: "Pro",
        price: "₹499",
        credits: "500 Credits",
        features: [
            "Advanced AI Generation",
            "All Templates Access",
            "Priority Support",
            "Faster Processing",
        ],
        button: "Upgrade Now",
        highlight: true,
    },
    {
        name: "Enterprise",
        price: "₹999",
        credits: "1000 Credits",
        features: [
            "Unlimited AI Possibilities",
            "Custom Templates",
            "24/7 Dedicated Support",
            "Team Collaboration",
        ],
        button: "Contact Us",
        highlight: false,
    },
];
const Pricing = () => {
    const navigate = useNavigate()

    return (
        <div className="relative min-h-screen  overflow-hidden bg-[#050505] text-white pt-16 px-6 pb-24">

            <button className='relative z-10 mb-8 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition' onClick={() => navigate("/")}>
                <ArrowLeft size={16} />
                Back
            </button>

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 max-w-4xl mx-auto text-center mb-14"
            >
                <h1 className='text-4xl md:text-5xl font-bold mb-4'>
                    Simple, transparent pricing
                </h1>

                <p className='text-zinc-400 text-lg'>
                    Buy credits once. Build anytime.
                </p>
            </motion.div>



            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {plans.map((plan, index) => (
                    <motion.div

                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.12 }}
                        whileHover={{ y: -14, scale: 1.03 }}
                        className={`relative rounded-3xl p-8  border backdrop-blur-xl transition-all ${plan.highlight
                                ? "border-indigo-500 bg-gradient-to-r from-indigo-500/20 to-transparent shadow-indigo-500/30 "
                                : "border-white/10 bg-white/5 hover:border-indigo-400 hover:bg-white/10"
                            }`}
                    >
                        {plan.highlight && (
                            <span className="absolute top-5 right-5 px-3 py-1 text-xs rounded-full bg-indigo-500">Most Popular</span>
                        )}
                        <h1 className="text-xl font-semibold mb-2">{plan.name}</h1>
                        <p className="text-zinc-400 font-bold text-4xl mb-6">{plan.price}</p>
                        <div className="flex items-center gap-2 mb-8">
                            <Coins size={18} className="text-yellow-400" />
                            <span className="font-semibold text-gray-300">{plan.credits}</span>
                        </div>

                        <ul className="mb-6 space-y-2">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-zinc-300"> <Check size={16} className="text-green-400" /> {feature}</li>
                            ))}
                        </ul>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className={`w-full py-2 rounded-lg font-semibold transition-all duration-300 ${plan.highlight
                                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 hover:shadow-indigo-500/50"
                                    : "bg-white/10  hover:bg-gray-200/20"
                                }`}
                        >
                            {plan.button}
                        </motion.button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Pricing;