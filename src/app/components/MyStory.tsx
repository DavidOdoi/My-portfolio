import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  Rocket,
  Code,
  Trophy,
  Lightbulb,
  GraduationCap,
  Target,
  Heart,
  Zap,
  BookOpen,
  Award,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "Discovered my passion for backend development while building my first Node.js application. The thrill of creating APIs that power applications sparked a journey of continuous learning.",
    icon: Rocket,
    color: "from-cyan-400 to-blue-500",
  },
  {
    year: "2019",
    title: "First Major Project",
    description:
      "Launched my first production-ready e-commerce platform serving thousands of users. This experience taught me the importance of scalable architecture and clean code.",
    icon: Code,
    color: "from-purple-400 to-pink-500",
  },
  {
    year: "2020",
    title: "Freelance Success",
    description:
      "Transitioned to freelancing, working with clients worldwide. Delivered 20+ projects ranging from REST APIs to complete WordPress solutions, earning 5-star ratings.",
    icon: Trophy,
    color: "from-green-400 to-emerald-500",
  },
  {
    year: "2021",
    title: "Mastering the Stack",
    description:
      "Deep-dived into advanced MongoDB aggregations, microservices architecture, and React state management. Achieved expertise in building full-stack applications.",
    icon: Lightbulb,
    color: "from-orange-400 to-red-500",
  },
  {
    year: "2022",
    title: "Industry Recognition",
    description:
      "Won multiple awards for technical excellence. Featured in developer communities for sharing knowledge and contributing to open-source projects.",
    icon: Award,
    color: "from-indigo-400 to-purple-500",
  },
  {
    year: "2023-Present",
    title: "Building the Future",
    description:
      "Currently working on cutting-edge projects, mentoring junior developers, and pushing the boundaries of what's possible with modern web technologies.",
    icon: Zap,
    color: "from-pink-400 to-rose-500",
  },
];

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "Committed to delivering high-quality code that exceeds expectations",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Genuinely love what I do and it shows in every line of code",
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description: "Always staying updated with the latest technologies and best practices",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: GraduationCap,
    title: "Knowledge Sharing",
    description: "Believe in giving back to the community through mentoring and teaching",
    color: "from-orange-400 to-red-500",
  },
];

export function MyStory() {
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const valuesRef = useRef(null);
  const philosophyRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.3 });
  const philosophyInView = useInView(philosophyRef, { once: true, amount: 0.3 });

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20"
      >
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
              My <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Journey</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              From curious beginner to seasoned backend developer - a story of
              passion, persistence, and continuous growth
            </p>
          </motion.div>

          <motion.div
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl opacity-20 blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770235621894-1427d528e9a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBzdWNjZXNzJTIwam91cm5leXxlbnwxfHx8fDE3NzI3MjA2MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Journey"
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 text-white">
              The <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Timeline</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Key milestones that shaped my career
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 hidden lg:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  } flex-col lg:gap-12`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Content */}
                  <div className="flex-1 lg:w-1/2">
                    <div
                      className={`relative group ${
                        index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl from-cyan-500/30 to-purple-500/30" />
                      <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-slate-600 transition-colors">
                        <div
                          className={`flex items-center gap-3 mb-4 ${
                            index % 2 === 0 ? "lg:justify-end" : "lg:justify-start"
                          } justify-start`}
                        >
                          <motion.div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                          >
                            <item.icon className="w-6 h-6 text-white" />
                          </motion.div>
                          <span className="text-2xl bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="text-2xl mb-3 text-white">{item.title}</h3>
                        <p className="text-gray-400">{item.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 ring-4 ring-slate-900" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section ref={philosophyRef} className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={philosophyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl mb-6 text-white">
                My <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Philosophy</span>
              </h2>
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  I believe that great code is more than just functionality - it's about
                  creating solutions that are elegant, maintainable, and scalable. Every
                  project is an opportunity to learn something new and push the boundaries
                  of what's possible.
                </p>
                <p>
                  My approach combines technical excellence with a deep understanding of
                  business needs. I don't just write code; I solve problems and create
                  value for users and businesses alike.
                </p>
                <p>
                  Collaboration, communication, and continuous improvement are at the core
                  of everything I do. I believe the best solutions come from understanding
                  the problem deeply and iterating towards excellence.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={philosophyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl opacity-20 blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1542725752-e9f7259b3881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFybmluZyUyMGVkdWNhdGlvbiUyMGJvb2tzfGVufDF8fHx8MTc3MjY3Mjk0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Learning"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 text-white">
              Core <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The principles that guide my work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl from-cyan-500/50 to-purple-500/50" />
                <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 hover:border-slate-600 transition-colors h-full text-center">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <value.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
