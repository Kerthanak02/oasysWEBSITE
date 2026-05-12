import { motion } from 'motion/react';
import { Building2, Users, Briefcase, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  {
    title: 'About Our Vision',
    desc: 'Oasys Pay is built to bridge the gap between traditional banking and the 500 million unserved Indians.',
    icon: Building2,
    link: '/about',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Life at Oasys Pay',
    desc: 'Join a mission-driven team working on technology that genuinely changes lives across India.',
    icon: Users,
    link: '/careers',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'Career Opportunities',
    desc: 'Explore open positions and grow with the fastest growing fintech ecosystem in the country.',
    icon: Briefcase,
    link: '/careers',
    color: 'bg-green-50 text-green-600'
  },
  {
    title: 'Knowledge Base',
    desc: 'Get answers to common technical queries, operational guidelines, and service details.',
    icon: HelpCircle,
    link: '/faqs',
    color: 'bg-orange-50 text-orange-600'
  }
];

export default function Company() {
  return (
    <div className="bg-white pt-32 min-h-screen">
      <div className="container mx-auto px-6 pb-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#7000FF]">Corporate Headquarters</span>
          <h1 className="mt-4 text-5xl font-black text-gray-900 md:text-7xl lowercase">
            The <span className="gradient-text">Company.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            A next-generation B2B fintech platform built on trust, innovation, and the mission of financial inclusion.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((cat, i) => (
            <Link to={cat.link} key={i}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-gray-50 p-10 transition-all hover:bg-white hover:shadow-2xl"
              >
                <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${cat.color}`}>
                  <cat.icon className="h-8 w-8" />
                </div>
                
                <h3 className="mb-4 text-3xl font-black tracking-tight text-gray-900 group-hover:text-accent transition-colors">
                  {cat.title}
                </h3>
                <p className="text-gray-600 font-medium leading-relaxed mb-8">
                  {cat.desc}
                </p>

                <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-accent">
                  Explore Section <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
