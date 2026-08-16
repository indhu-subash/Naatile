import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake, Leaf, MapPin, Sparkles, Truck } from 'lucide-react';
import { makers } from '@/data/makers';
import MakerCard from '@/components/MakerCard';
import SectionHeading from '@/components/SectionHeading';

export default function OurStory() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-700 py-24 text-cream">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow text-gold-200"
          >
            Our story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-cream sm:text-5xl text-balance"
          >
            Kerala has thousands of incredible homegrown flavours. Most never leave their hometown.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-xl text-cream/70"
          >
            Naatile connects local Kerala makers with people across India — so the snacks, sweets
            and pickles that taste like home can travel wherever home has moved to.
          </motion.p>
        </div>
      </section>

      {/* stats / values */}
      <section className="container-x py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: Leaf, stat: '40+', label: 'Local Kerala makers partnered' },
            { icon: MapPin, stat: '14', label: 'Districts sourced from' },
            { icon: Truck, stat: '24h', label: 'Average dispatch time' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl bg-white p-6 text-center shadow-card"
            >
              <s.icon className="mx-auto h-7 w-7 text-gold-600" />
              <p className="mt-3 font-serif text-3xl text-forest">{s.stat}</p>
              <p className="mt-1 text-sm text-charcoal/60">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* narrative */}
      <section className="container-x py-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="eyebrow">Why Naatile exists</p>
            <h2 className="mt-2 font-serif text-3xl text-forest">
              The taste of Kerala doesn’t need a passport — just a bridge.
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-charcoal/70">
              <p>
                In every Kerala town there’s an amma frying banana chips in coconut oil, a kitchen
                curing mango pickle on a sunlit terrace, a halwa shop that hasn’t changed its recipe
                in a hundred years. These flavours are extraordinary — and almost impossible to find
                once you leave home.
              </p>
              <p>
                Naatile was born to change that. We partner directly with small producers and home
                businesses across Kerala, pay them fairly, and carry their craft to families across
                India — without diluting a single recipe.
              </p>
              <p>
                Every order supports a local maker and keeps a regional flavour alive.
              </p>
            </div>
            <Link to="/shop" className="btn-primary mt-6">
              Shop the makers <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            <img
              src="https://images.pexels.com/photos/29988973/pexels-photo-29988973.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Kerala backwaters"
              className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover shadow-card"
            />
            <img
              src="https://images.pexels.com/photos/37330104/pexels-photo-37330104.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Maker in kitchen"
              className="aspect-square w-full rounded-2xl object-cover shadow-card"
            />
            <img
              src="https://images.pexels.com/photos/31280796/pexels-photo-31280796.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Kerala spices"
              className="aspect-square w-full rounded-2xl object-cover shadow-card"
            />
          </motion.div>
        </div>
      </section>

      {/* values */}
      <section className="bg-beige/40 py-16">
        <div className="container-x">
          <SectionHeading eyebrow="What we stand for" title={<>Small things, done with care.</>} />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: HeartHandshake, title: 'Fair to makers', body: 'We pay our producers directly and fairly — no middlemen, no margin squeezing.' },
              { icon: Leaf, title: 'Real recipes', body: 'Coconut oil, small batches, family methods. No shortcuts, no preservative-laden imitations.' },
              { icon: Sparkles, title: 'Made to order', body: 'Snacks are packed fresh and dispatched within 24 hours, so they arrive tasting like home.' },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-3xl bg-white p-6 shadow-card"
              >
                <v.icon className="h-7 w-7 text-gold-600" />
                <h3 className="mt-3 font-serif text-xl text-forest">{v.title}</h3>
                <p className="mt-2 text-sm text-charcoal/70">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* makers */}
      <section id="makers" className="container-x py-16">
        <SectionHeading eyebrow="Our makers" title={<>The people behind the taste</>} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {makers.map((m, i) => (
            <MakerCard key={m.id} maker={m} index={i} />
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="rounded-4xl bg-forest p-10 text-center text-cream">
          <h2 className="font-serif text-3xl">Taste home, wherever you are.</h2>
          <Link to="/shop" className="btn-gold mt-6">
            Start shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
