import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Server, Database, Code, Layout, Blocks, Zap } from "lucide-react";

const skills = [
  {
    icon: Server,
    title: "Node.js & Express",
    description: "Building scalable RESTful APIs and microservices with robust authentication and middleware",
    color: "from-green-400 to-emerald-600",
    level: 95,
  },
  {
    icon: Database,
    title: "MongoDB",
    description: "Expert in NoSQL database design, aggregation pipelines, and performance optimization",
    color: "from-green-500 to-lime-600",
    level: 90,
  },
  {
    icon: Code,
    title: "React",
    description: "Creating modern, responsive UIs with hooks, context, and state management solutions",
    color: "from-cyan-400 to-blue-600",
    level: 88,
  },
  {
    icon: Layout,
    title: "WordPress",
    description: "Custom theme development, plugin creation, and WooCommerce solutions",
    color: "from-blue-500 to-indigo-600",
    level: 92,
  },
  {
    icon: Blocks,
    title: "API Integration",
    description: "Third-party API integration, webhooks, and real-time data synchronization",
    color: "from-purple-400 to-pink-600",
    level: 87,
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Code optimization, caching strategies, and scalable architecture design",
    color: "from-orange-400 to-red-600",
    level: 85,
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 text-white">
            Technical <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Specialized in backend development with a full-stack mindset
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl from-cyan-500/50 to-purple-500/50" />
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-slate-600 transition-colors h-full">
                <motion.div
                  className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <skill.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl mb-3 text-white">{skill.title}</h3>
                <p className="text-gray-400 mb-6">{skill.description}</p>

                {/* Skill level bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Proficiency</span>
                    <span className="text-cyan-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color}`}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
